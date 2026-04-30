import numpy as np
from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler


class CabalDetector:
    def __init__(self):
        # eps=0.8: agrupa comportamentos "parecidos", não idênticos
        self.eps = 0.8
        # min_samples=3: exige mínimo 3 wallets para formar um cluster suspeito (cabal real)
        # Wallets isoladas mas com volume anômalo são tratadas como "Lone Whale" separadamente
        self.min_samples = 3

    def analyze_traders(self, traders_data):
        """
        Recebe os dados brutos da Birdeye e retorna a estrutura de Grafo 3D.
        Categorias de saída:
          - is_cabal=True       → Cluster coordenado (Cabal)
          - is_lone_whale=True  → Volume anômalo, age sozinha (top 10% de volume, isolada)
          - Ruído puro          → Varejo sem padrão suspeito
        """
        if not traders_data or len(traders_data) < self.min_samples:
            print("⚠️ DEBUG HEURISTICS: Dados insuficientes para rodar o ML.")
            return {"cabal_score": 0, "nodes": [], "edges": [], "status": "Dados insuficientes"}

        # Extração de Features (Comportamento)
        raw_features = []
        addresses = []

        for trader in traders_data:
            addresses.append(trader.get("owner", "Desconhecido"))
            vol = float(trader.get("volume", 0))
            trades = float(trader.get("tradeCount", 0))
            raw_features.append([vol, trades])

        # StandardScaler nivela o peso do Volume e dos Trades
        scaler = StandardScaler()
        X = scaler.fit_transform(raw_features)

        # Roda o motor de Machine Learning
        db = DBSCAN(eps=self.eps, min_samples=self.min_samples).fit(X)
        labels = db.labels_

        # Threshold de volume para detectar "Lone Whales" (top 10% do dataset)
        volumes = [f[0] for f in raw_features]
        volume_threshold = np.percentile(volumes, 90)

        # --- LOGS DE ENGENHARIA DE DADOS ---
        unique_labels = len(set(labels)) - (1 if -1 in labels else 0)
        retail_count = list(labels).count(-1)
        print(f"🧠 DEBUG HEURISTICS: {len(addresses)} carteiras analisadas.")
        print(f"🧠 DEBUG HEURISTICS: {unique_labels} clusters (Cabais) detectados pelo ML.")
        print(f"🧠 DEBUG HEURISTICS: {retail_count} carteiras fora de clusters (ruído + lone whales).")
        print(f"🧠 DEBUG HEURISTICS: Volume threshold para Lone Whale: {volume_threshold:.2f}")
        # ------------------------------------

        nodes = []
        edges = []
        cabal_wallets_count = 0

        # Monta os Nós com três categorias distintas
        for i, address in enumerate(addresses):
            cluster_id = int(labels[i])
            is_noise = cluster_id == -1
            raw_vol = raw_features[i][0]

            # Wallet isolada MAS com volume anômalo = "Lone Whale"
            is_lone_whale = is_noise and raw_vol >= volume_threshold
            # Cluster real com min_samples=3 = coordenação suspeita
            is_cabal = not is_noise

            if is_cabal:
                cabal_wallets_count += 1

            nodes.append({
                "id": address,
                "cluster": cluster_id,
                "is_cabal": is_cabal,
                "is_lone_whale": is_lone_whale,
                "volume": raw_vol,
                "trades": raw_features[i][1]
            })

        # Monta as Arestas (só conecta wallets do MESMO cluster de cabal)
        for i in range(len(nodes)):
            for j in range(i + 1, len(nodes)):
                if (
                    nodes[i]["cluster"] == nodes[j]["cluster"]
                    and nodes[i]["is_cabal"]
                    and nodes[i]["cluster"] != -1
                ):
                    edges.append({
                        "source": nodes[i]["id"],
                        "target": nodes[j]["id"]
                    })

        # Score de Risco (0 a 100) — baseado apenas em cabais reais, não lone whales
        cabal_score = (cabal_wallets_count / len(addresses)) * 100 if addresses else 0

        return {
            "cabal_score": round(cabal_score, 2),
            "total_wallets_analyzed": len(addresses),
            "cabal_wallets_detected": cabal_wallets_count,
            "nodes": nodes,
            "edges": edges
        }
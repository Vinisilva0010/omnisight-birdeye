import numpy as np
from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler

class CabalDetector:
    def __init__(self):
        # eps: Relaxamos a distância de 0.5 para 0.8 pra ele agrupar comportamentos "parecidos", não idênticos
        self.eps = 0.8 
        # min_samples: Relaxamos de 2 pra 1. Se UMA carteira tiver volume absurdo, ela vira um nó visível
        self.min_samples = 1 

    def analyze_traders(self, traders_data):
        """
        Recebe os dados brutos da Birdeye e retorna a estrutura de Grafo 3D.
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

        # A Mágica Matemática: StandardScaler nivela o peso do Volume e dos Trades
        scaler = StandardScaler()
        X = scaler.fit_transform(raw_features)

        # Roda o motor de Machine Learning
        db = DBSCAN(eps=self.eps, min_samples=self.min_samples).fit(X)
        labels = db.labels_

        # --- LOGS DE ENGENHARIA DE DADOS (Pra você ver a matemática fritando) ---
        unique_labels = len(set(labels)) - (1 if -1 in labels else 0)
        retail_count = list(labels).count(-1)
        print(f"🧠 DEBUG HEURISTICS: {len(addresses)} carteiras analisadas.")
        print(f"🧠 DEBUG HEURISTICS: {unique_labels} clusters (Cabais) detectados pelo ML.")
        print(f"🧠 DEBUG HEURISTICS: {retail_count} carteiras de varejo (ruído).")
        # ----------------------------------------------------------------------

        nodes = []
        edges = []
        cabal_wallets_count = 0

        # Monta os Nós 
        for i, address in enumerate(addresses):
            cluster_id = int(labels[i])
            is_cabal = cluster_id != -1 # -1 no DBSCAN significa "Ruído" 
            
            if is_cabal:
                cabal_wallets_count += 1

            nodes.append({
                "id": address,
                "cluster": cluster_id,
                "is_cabal": is_cabal,
                "volume": raw_features[i][0],
                "trades": raw_features[i][1]
            })

        # Monta as Arestas (Só conecta se forem do MESMO cluster de Cabal)
        # Se min_samples é 1, ele vira um nó visível mas sem linhas, a menos que outros entrem no cluster.
        for i in range(len(nodes)):
            for j in range(i + 1, len(nodes)):
                if nodes[i]["cluster"] == nodes[j]["cluster"] and nodes[i]["is_cabal"] and nodes[i]["cluster"] != -1:
                    edges.append({
                        "source": nodes[i]["id"],
                        "target": nodes[j]["id"]
                    })

        # Score de Risco (De 0 a 100)
        cabal_score = (cabal_wallets_count / len(addresses)) * 100 if addresses else 0

        return {
            "cabal_score": round(cabal_score, 2),
            "total_wallets_analyzed": len(addresses),
            "cabal_wallets_detected": cabal_wallets_count,
            "nodes": nodes,
            "edges": edges
        }
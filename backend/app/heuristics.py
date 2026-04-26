import numpy as np
from sklearn.cluster import DBSCAN

class CabalDetector:
    def __init__(self):
        # eps: Distância máxima entre duas amostras para serem consideradas do mesmo cluster
        # min_samples: Número mínimo de carteiras com comportamento idêntico para formar um Cabal
        self.eps = 0.5 
        self.min_samples = 2 

    def analyze_traders(self, traders_data):
        """
        Recebe os dados brutos da Birdeye e retorna a estrutura de Grafo 3D.
        """
        if not traders_data or len(traders_data) < self.min_samples:
            return {"cabal_score": 0, "nodes": [], "edges": [], "status": "Dados insuficientes"}

        # Extração de Features (Comportamento)
        # Vamos agrupar carteiras que tenham volume e contagem de trades quase idênticos
        features = []
        addresses = []
        
        for trader in traders_data:
            addresses.append(trader.get("owner", "Desconhecido"))
            # Normalizamos os dados brutos para o algoritmo não enlouquecer com números gigantes
            vol = float(trader.get("volume", 0)) / 1000.0 
            trades = float(trader.get("tradeCount", 0))
            features.append([vol, trades])

        X = np.array(features)

        # Roda o motor de Machine Learning
        db = DBSCAN(eps=self.eps, min_samples=self.min_samples).fit(X)
        labels = db.labels_

        nodes = []
        edges = []
        cabal_wallets_count = 0

        # Monta os Nós (As carteiras que vão aparecer na tela 3D)
        for i, address in enumerate(addresses):
            cluster_id = int(labels[i])
            is_cabal = cluster_id != -1 # -1 no DBSCAN significa "Ruído" (Varejo comum)
            
            if is_cabal:
                cabal_wallets_count += 1

            nodes.append({
                "id": address,
                "cluster": cluster_id,
                "is_cabal": is_cabal,
                "volume": features[i][0] * 1000,
                "trades": features[i][1]
            })

        # Monta as Arestas (As linhas que conectam as carteiras do Cabal no 3D)
        # Se duas carteiras pertencem ao mesmo cluster (Cabal), criamos uma conexão vermelha entre elas.
        for i in range(len(nodes)):
            for j in range(i + 1, len(nodes)):
                if nodes[i]["cluster"] == nodes[j]["cluster"] and nodes[i]["is_cabal"]:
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
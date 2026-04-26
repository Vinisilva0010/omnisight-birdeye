from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.birdeye_client import BirdeyeClient
from app.heuristics import CabalDetector

app = FastAPI(title="OmniSight Backend Core")
birdeye = BirdeyeClient()
detector = CabalDetector()

# Liberando o CORS pro nosso frontend em Next.js conseguir puxar os dados
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # No MVP deixamos aberto, em prod travamos pro domínio
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "OmniSight Engine Online - Sistema Operante"}

@app.get("/api/v1/analyze-cabal")
async def analyze_cabal():
    """
    Rota Suprema: Puxa o último lançamento e roda a heurística de detecção.
    """
    # 1. Pega a moeda alvo
    listings = await birdeye.get_new_listings(limit=1)
    if not listings or not listings.get("success"):
        return {"error": "Falha na Birdeye API"}
        
    token = listings["data"]["items"][0]
    
    # 2. Pega as top 50 carteiras operando nela
    traders_response = await birdeye.get_top_traders(token["address"], limit=10)
    if not traders_response.get("success"):
        return {"error": "Falha ao buscar traders"}
        
    traders_data = traders_response["data"]["items"]

    # 3. Passa pelo Motor de Machine Learning
    analysis_result = detector.analyze_traders(traders_data)

    # 4. Retorna o JSON blindado pro Front-end 3D
    return {
        "token_target": token["symbol"],
        "token_address": token["address"],
        "analysis": analysis_result
    }
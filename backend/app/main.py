from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.birdeye_client import BirdeyeClient
from app.heuristics import CabalDetector

app = FastAPI(title="OmniSight Backend Core")
birdeye = BirdeyeClient()
detector = CabalDetector()

# Allowing CORS for our Next.js frontend to fetch data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Open for MVP, lock to domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "OmniSight Engine Online - System Operational"}

@app.get("/api/v1/analyze-cabal")
async def analyze_cabal():
    """
    Core Route: Teste de Estresse do Motor Heurístico.
    """
    # Alvo Fixo para garantir volume de dados no ML (Dogwifhat - WIF)
    test_token_address = "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"
    test_token_symbol = "WIF"

    traders_response = await birdeye.get_top_traders(test_token_address, limit=50)
    
    if not traders_response or not traders_response.get("success"):
        raise HTTPException(status_code=502, detail="Failed to fetch top traders data")
        
    traders_data = traders_response["data"]["items"]

    # Agora o DBSCAN vai receber 50 carteiras ativas e obesas de volume
    analysis_result = detector.analyze_traders(traders_data)

    return {
        "token_target": test_token_symbol,
        "token_address": test_token_address,
        "analysis": analysis_result
    }
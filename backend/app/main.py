from fastapi import FastAPI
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
    Core Route: Fetches the latest listing and runs the heuristic detection.
    """
    # 1. Fetch target token
    listings = await birdeye.get_new_listings(limit=1)
    if not listings or not listings.get("success"):
        return {"error": "Birdeye API failure"}
        
    token = listings["data"]["items"][0]
    
    # 2. Fetch top 50 wallets trading it
    traders_response = await birdeye.get_top_traders(token["address"], limit=10)
    if not traders_response.get("success"):
        return {"error": "Failed to fetch traders"}
        
    traders_data = traders_response["data"]["items"]

    # 3. Pass through Machine Learning Engine
    analysis_result = detector.analyze_traders(traders_data)

    # 4. Return the shielded JSON to the 3D Frontend
    return {
        "token_target": token["symbol"],
        "token_address": token["address"],
        "analysis": analysis_result
    }
# OmniSight - Real-Time On-Chain Cabal Detector

**Built for the Birdeye Data Hackathon - Sprint 1**

OmniSight is an early-warning terminal that detects coordinated on-chain manipulation and bot networks. Instead of relying on basic volume filters, I built a machine learning pipeline that consumes Birdeye API data and applies spatial clustering (DBSCAN) to separate retail noise from organized, malicious swarms.

##  Architecture

I designed the system using a Backend-for-Frontend (BFF) architecture to isolate heavy mathematical computation from the client.

*   **Frontend:** Next.js, TailwindCSS, Framer Motion, and Three.js for rendering the 3D environment and network grid.
*   **Backend Engine:** FastAPI (Python), utilizing `scikit-learn` and `numpy` for machine learning tasks.
*   **Data Ingestion:** Birdeye Data API (`/defi/v2/tokens/top_traders`).

##  The Engine (How it works)

1.  **Asynchronous Pooling:** The Python engine bypasses standard 10-item pagination limits by running asynchronous HTTP request loops against the Birdeye API. I implemented a strict 1.1s rate-limiter to maximize data extraction without hitting 429 bans.
2.  **Feature Normalization:** Using `StandardScaler`, the engine normalizes the weight between financial volume and transaction count.
3.  **DBSCAN Clustering:** The algorithm groups wallets exhibiting similar behavioral vectors (`eps=0.8`, `min_samples=1`). Wallets flagged as `-1` are retail noise. Wallets grouped in specific clusters are flagged as "Cabal Members".
4.  **Topological Rendering:** The frontend receives a processed matrix of nodes and edges, instantly rendering the hidden network.

##  Running Locally (For Judges)

If you want to test the mathematical engine on your local machine, follow these steps:

### 1. Start the Python Engine
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r requirements.txt
Create a .env file in the backend folder and add your API key:
BIRDEYE_API_KEY=your_key_here

Run the server:

Bash
uvicorn app.main:app --reload
2. Start the Frontend
Open a new terminal window:

Bash
cd front-end
npm install
npm run dev
Access http://localhost:3000 to interact with the terminal.

 Hackathon Metrics Addressed
Product Utility: Direct risk management tool to prevent users from becoming exit liquidity.

Technical Depth: Implementation of machine learning (DBSCAN) over raw JSON data, rate-limit management, and BFF architecture.

Birdeye API Usage: High-frequency, paginated calls to the top_traders endpoint to feed the ML engine.
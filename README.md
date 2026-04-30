# OmniSight – Real-Time On-Chain Cabal Detector

OmniSight is a real-time on-chain intelligence terminal that detects coordinated wallet clusters and bot swarms using Birdeye Data and unsupervised machine learning.  
Built for the **Birdeye Data 4-Week BIP Competition – Sprint 2**.

---

## Overview

Most tools only flag basic volume spikes. OmniSight goes deeper: it ingests top trader data from Birdeye, normalizes behavioral features, and applies **DBSCAN clustering** to separate:

- Coordinated clusters (Cabal)
- Isolated but abnormally large actors (Lone Whales)
- Background retail noise

The result is a visual, Neo-Brutalist terminal that shows **risk scores, cluster structure, and wallet-level stats** in real time.

---

## Live Demo

- **Web App:** `https://omnisight-delta.vercel.app/`
- **Backend Engine (FastAPI):** `https://omnisight-xdxe.onrender.com/api/v1/analyze-cabal`

(Adjust the URLs above if you change deployment targets.)

---

## Competition Context

This project is built specifically for the **Birdeye Data BIP Competition – Sprint 2**:

- Uses **Birdeye Data API** as the primary data source
- Consumes `/defi/v2/tokens/top_traders` with pagination to reach up to 50 wallets per analysis run
- Respects Birdeye rate limits via an explicit delay between calls
- Designed as a **risk management and intelligence layer** for traders who do not want to be exit liquidity for coordinated cabals

---

## Core Features

### Real-Time Cabal Detection

- Fetches the top traders for a target Solana token using Birdeye’s `/defi/v2/tokens/top_traders` endpoint.
- Normalizes **volume** and **tradeCount** with `StandardScaler`.
- Runs **DBSCAN (eps = 0.8, min_samples = 3)** to identify dense behavioral clusters.

### Three Behavioral Classes

The backend explicitly classifies wallets into three categories:

- **Cabal**: wallets that belong to DBSCAN clusters (cluster id ≥ 0)  
- **Lone Whale**: wallets marked as noise by DBSCAN but in the **top 10% of volume** across the sample  
- **Retail Noise**: wallets that are neither Cabal nor Lone Whale

These classes are sent to the frontend and rendered with distinct visual treatments.

### Neo-Brutalist Terminal UI

- Large, high-contrast panels built with **Next.js + TailwindCSS + Framer Motion**
- Dedicated **Radar Terminal** section with:
  - Target token
  - Global cabal risk score (0–100)
  - Total nodes analyzed
  - Count breakdown of Cabal / Lone Whale / Retail
- **WalletGrid** listing each wallet, cluster tag, volume, and trade count, with color-coded cards per category.

---

## Architecture

The system follows a **Backend-for-Frontend (BFF)** architecture to isolate heavy computation and keep the UI responsive.

### High-Level Diagram

- **Frontend (Next.js / Vercel)**
  - Fetches analysis from the FastAPI engine
  - Renders Radar Terminal and WalletGrid
  - Uses Three.js-based background and Framer Motion for motion design

- **Backend Engine (FastAPI / Render or local)**
  - Exposes `/api/v1/analyze-cabal`
  - Orchestrates Birdeye API calls
  - Runs feature normalization + DBSCAN + heuristic classification

- **Data Source (Birdeye Data)**
  - `/defi/v2/tokens/top_traders`
  - Optional: `/defi/v2/tokens/new_listing` and `/wallet/v2/pnl/details` for future phases

---

## Data Flow

1. Frontend calls:
   - `GET https://omnisight-xdxe.onrender.com/api/v1/analyze-cabal`

2. Backend (FastAPI):
   - Uses `BirdeyeClient.get_top_traders()` to fetch up to 50 top traders for a fixed target token (e.g. WIF).
   - Paginates with `offset` steps of 10 to bypass the 10-item limit per request.
   - Applies `CabalDetector.analyze_traders(traders_data)` to classify wallets and build graph nodes/edges.

3. Response payload (simplified):

```json
{
  "token_target": "WIF",
  "token_address": "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
  "analysis": {
    "cabal_score": 72.5,
    "total_wallets_analyzed": 50,
    "cabal_wallets_detected": 18,
    "nodes": [
      {
        "id": "wallet_address",
        "cluster": 0,
        "is_cabal": true,
        "is_lone_whale": false,
        "volume": 12345.67,
        "trades": 32
      }
    ],
    "edges": [
      { "source": "wallet_a", "target": "wallet_b" }
    ]
  }
}
```

4. Frontend:
   - Radar terminal reads `analysis.cabal_score`, counts nodes by category, and maps risk to status bands.
   - WalletGrid receives `analysis.nodes` and renders one card per wallet.

---

## Machine Learning Engine

The ML engine is implemented in `CabalDetector`:

- Uses `StandardScaler` to ensure volume and trade count are on comparable scales.
- Uses **DBSCAN** configured as:
  - `eps = 0.8`
  - `min_samples = 3`

Classification logic:

- `is_cabal = (cluster_id != -1)`
- `is_lone_whale = (cluster_id == -1 and volume >= 90th percentile)`
- Retail noise = wallets that are neither cabal nor lone whale

A global **cabal_score** is computed as:

\[
\text{cabal\_score} = \frac{\text{cabal\_wallets\_detected}}{\text{total\_wallets\_analyzed}} \times 100
\]

This score is what the UI displays and uses to set SECURE / ALERT / COMPROMISED states.

---

## Frontend Behavior

### Radar Terminal

- Displays:
  - Target token symbol
  - Cabal risk score (0–100)
  - Total nodes analyzed
  - Breakdown: Cabal / Lone Whale / Retail
- Maps risk score to three bands:
  - 0–34: `SECURE`
  - 35–69: `ALERT — LONE WHALES DETECTED`
  - 70–100: `COMPROMISED — CABAL ACTIVE`

### WalletGrid

- Renders one card per wallet, using:
  - Background and shadow color based on category
  - Header badge:
    - `Cluster N` for cabal members
    - `Anomaly` for lone whales
    - `Noise` for retail wallets
  - Volume and trade count formatted for readability

---

## Birdeye API Usage

Current endpoints used:

- `GET /defi/v2/tokens/top_traders`
  - Parameters:
    - `address` (token address)
    - `time_frame=24h`
    - `sort_type=desc`
    - `sort_by=volume`
    - `offset` (0, 10, 20, 30, 40)
    - `limit=10`
  - Aggregated to up to 50 traders per analysis run.

Prepared for future phases:

- `GET /defi/v2/tokens/new_listing`
- `GET /wallet/v2/pnl/details`

A safety delay of **1.1 seconds** is enforced between requests to stay under Birdeye’s rate limits.

---

## Getting Started (Local Setup)

### Prerequisites

- Node.js (LTS)
- Python 3.10+
- `pip` and `venv`
- A valid **Birdeye Data API Key** from `https://bds.birdeye.so/`

### 1. Backend (FastAPI Engine)

```bash
cd backend
python -m venv venv
source venv/bin/activate      # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside `backend`:

```env
BIRDEYE_API_KEY=your_key_here
```

Run the engine:

```bash
uvicorn app.main:app --reload
```

The engine will be available at:

```text
http://localhost:8000/api/v1/analyze-cabal
```

### 2. Frontend (Next.js App)

```bash
cd front-end
npm install
npm run dev
```

By default, the frontend expects the engine at the deployed Render URL.  
For local development, point `fetchEngineData()` to your local FastAPI instance, for example:

```ts
const response = await fetch("http://localhost:8000/api/v1/analyze-cabal", {
  cache: "no-store",
});
```

Then open:

```text
http://localhost:3000
```

---

## Tech Stack

### Frontend

- Next.js
- React
- TailwindCSS
- Framer Motion
- Three.js (3D background and visual environment)

### Backend

- Python
- FastAPI
- httpx (async HTTP client)
- scikit-learn (DBSCAN, StandardScaler)
- numpy
- uvicorn

### Infrastructure

- Vercel (frontend)
- Render (backend)
- Birdeye Data API (on-chain market data)

---

## Roadmap

Short term:

- Expose token selection in the UI instead of a fixed WIF target.
- Add historical runs and time-series view of cabal_score.
- Integrate wallet PnL via `/wallet/v2/pnl/details` for additional heuristics.

Medium term:

- Multi-token monitoring dashboard.
- Alerting to Discord/Telegram when cabal_score crosses a threshold.
- Persisted storage of cluster structures for forensic analysis.

---

## Notes for Judges

- The project is structured as a minimal but production-ready **BFF architecture** purposely optimized for Birdeye Data.
- All clustering and risk scoring logic runs on the backend to keep the client light and deterministic.
- The UI is intentionally opinionated (Neo-Brutalist) to make cabal vs retail visually obvious at a glance.

---

## License

Specify your license here (for example):

MIT License  
Copyright (c) 2026

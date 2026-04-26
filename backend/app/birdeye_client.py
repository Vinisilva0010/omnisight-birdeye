import os
import httpx
import asyncio
from dotenv import load_dotenv

# Carrega as variáveis do arquivo .env
load_dotenv()

class BirdeyeClient:
    def __init__(self):
        self.api_key = os.getenv("BIRDEYE_API_KEY")
        self.base_url = "https://public-api.birdeye.so"
        self.headers = {
            "X-API-KEY": self.api_key,
            "x-chain": "solana",
            "accept": "application/json"
        }
        # Trava de segurança: 1.1 seg de intervalo garante max ~54 req/min (Abaixo dos 60 RPM)
        self.rate_limit_delay = 1.1

    async def get_new_listings(self, limit=10):
        """Busca os tokens recém criados na Solana"""
        async with httpx.AsyncClient() as client:
            url = f"{self.base_url}/defi/v2/tokens/new_listing?limit={limit}"
            response = await client.get(url, headers=self.headers)
            await asyncio.sleep(self.rate_limit_delay)
            return response.json()

    async def get_top_traders(self, token_address, limit=15):
        """Busca as carteiras com maior volume em um token específico"""
        async with httpx.AsyncClient() as client:
            url = f"{self.base_url}/defi/v2/tokens/top_traders?address={token_address}&time_frame=24h&sort_type=desc&sort_by=volume&offset=0&limit={limit}"
            print(f"🔍 DEBUG: Consultando traders para {token_address}...")
            
            response = await client.get(url, headers=self.headers)
            
            # Se der erro, vamos ver o que é antes de quebrar
            if response.status_code != 200:
                print(f"❌ ERRO BIRDEYE: Status {response.status_code} - {response.text}")
            
            await asyncio.sleep(self.rate_limit_delay)
            return response.json()
            
    async def get_wallet_pnl(self, wallet_address):
        """(Preparação para a Fase 2) Extrai o histórico de lucro da carteira"""
        async with httpx.AsyncClient() as client:
            url = f"{self.base_url}/wallet/v2/pnl/details?wallet={wallet_address}"
            response = await client.get(url, headers=self.headers)
            await asyncio.sleep(self.rate_limit_delay)
            return response.json()
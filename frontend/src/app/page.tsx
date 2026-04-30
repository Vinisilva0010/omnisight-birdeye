import { CubeBackground } from "@/components/CubeBackground";
import Radar  from "@/components/Radar";
import WalletGrid from "@/components/WalletGrid";

// BUSCA REAL DOS DADOS DO PYTHON (SEM MOCK)
async function fetchEngineData() {
  try {
    // Apontando para o FastAPI rodando localmente.
    // O { cache: "no-store" } força o Next.js a ignorar o cache e SEMPRE disparar
    // a requisição pro Python processar as carteiras da Birdeye em tempo real.
    const response = await fetch('https://omnisight-xdxe.onrender.com/api/v1/analyze-cabal', {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Engine offline ou erro na API. Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Falha ao conectar com o OmniSight Engine (Python):", error);
    // Retorna nulo para o UI saber que falhou em vez de quebrar a tela inteira
    return null;
  }
}

export default async function Home() {
  // O Next.js vai segurar o render aqui até o Python terminar os 5.5s da Birdeye
  const data = await fetchEngineData();

  return (
    <main className="relative min-h-screen bg-black">
      {/* Cenário de Fundo Fixo */}
      <CubeBackground />

      {/* Camada Interativa do Site */}
      <div className="relative z-10 w-full overflow-hidden">
        
        {/* Título - Hero */}
        <section className="h-screen flex items-center justify-center p-6 pointer-events-none">
          <div className="bg-[#CCFF00] p-6 border-[8px] border-black shadow-[20px_20px_0px_0px_#000] rotate-2">
            <h1 className="text-[6rem] md:text-[10rem] font-black text-black uppercase tracking-tighter leading-[0.85]">
              OMNI<br/><span className="text-[#FF00FF] drop-shadow-[4px_4px_0px_#000]">SIGHT</span>
            </h1>
          </div>
        </section>

        {/* Verifica se o Python devolveu os dados. Se sim, injeta na UI */}
        {data ? (
          <>
            <Radar data={data} />
            <WalletGrid nodes={data.analysis.nodes} />
          </>
        ) : (
          /* Mensagem de Erro Crua (Neo-Brutalista) caso o backend de Python esteja desligado */
          <div className="h-screen flex items-center justify-center p-6">
            <div className="bg-[#FF00FF] p-10 border-[8px] border-black shadow-[20px_20px_0px_0px_#CCFF00] text-center">
              <h2 className="text-6xl font-black text-white uppercase tracking-tighter">Erro de Conexão</h2>
              <p className="font-mono text-2xl font-bold mt-4 text-black bg-white inline-block px-4 py-2 border-[4px] border-black">
                Motor Python (FastAPI) Offline ou Timeout na Birdeye.
              </p>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
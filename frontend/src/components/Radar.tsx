"use client";

import { motion } from "framer-motion";

export default function RadarTerminal({ data }: { data: any }) {
  // Extração de dados mantida exatamente como você definiu
  const targetToken = data?.token_target || "WASSIE";
  const threatLevel = data?.analysis?.cabal_score ?? "0";
  const nodesCount = data?.analysis?.nodes?.length ?? 0;
  const isDanger = data?.analysis?.cabal_score > 80;

  return (
    // Fundo totalmente transparente para que o CubeBackground domine a visão
    <section className="relative min-h-screen w-full z-10 flex items-center justify-center p-4 md:p-10 bg-transparent">
      
      <motion.div 
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        // Estrutura Neo-Brutalista: Sem bordas arredondadas suaves, contraste extremo
        className="w-full max-w-6xl bg-[#f4f4f0] border-[8px] border-black p-8 md:p-14 flex flex-col justify-around min-h-[500px] shadow-[20px_20px_0px_0px_#000]"
      >
        {/* Header do Painel */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b-[8px] border-black pb-6 mb-10 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-black uppercase leading-none">
              Status da Rede
            </h2>
            <p className="font-mono text-black mt-4 tracking-widest uppercase font-bold text-sm md:text-lg bg-[#CCFF00] inline-block px-3 py-1 border-[4px] border-black">
              Data Interception
            </p>
          </div>
          {/* Quebra de padrão visual na rotação do badge */}
          <div className="px-6 py-2 bg-[#FF00FF] text-white border-[4px] border-black font-black font-mono text-xl md:text-2xl uppercase shadow-[8px_8px_0px_0px_#000] -rotate-2">
            Live Stream
          </div>
        </div>

        {/* Grid de Dados */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full text-center items-center justify-items-center">
          
          {/* Target */}
          <div className="flex flex-col items-center w-full">
            <span className="font-mono text-sm md:text-xl text-black uppercase tracking-widest mb-4 bg-white px-4 py-1 border-[4px] border-black font-black shadow-[6px_6px_0px_0px_#000]">
              Target Tracked
            </span>
            <span className="text-[5rem] md:text-[7rem] text-black tracking-tighter leading-none font-black truncate max-w-full uppercase">
              ${targetToken}
            </span>
          </div>

          {/* Risk */}
          <div className="flex flex-col items-center w-full">
            <span className="font-mono text-sm md:text-xl text-black uppercase tracking-widest mb-4 bg-white px-4 py-1 border-[4px] border-black font-black shadow-[6px_6px_0px_0px_#000]">
              Detected Risk
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-[6rem] md:text-[8rem] tracking-tighter leading-none font-black ${isDanger ? 'text-[#FF00FF] drop-shadow-[4px_4px_0_#000]' : 'text-[#39FF14] drop-shadow-[4px_4px_0_#000]'}`}>
                {threatLevel}
              </span>
              <span className="text-4xl md:text-6xl text-black font-black">%</span>
            </div>
          </div>

          {/* Nodes */}
          <div className="flex flex-col items-center w-full">
            <span className="font-mono text-sm md:text-xl text-black uppercase tracking-widest mb-4 bg-white px-4 py-1 border-[4px] border-black font-black shadow-[6px_6px_0px_0px_#000]">
              Network Nodes
            </span>
            <span className="text-[5rem] md:text-[7rem] text-black tracking-tighter leading-none font-black">
              {nodesCount}
            </span>
          </div>

        </div>

        {/* Footer do Painel */}
        <div className="border-t-[8px] border-black pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-base md:text-xl uppercase mt-12 gap-4 text-center md:text-left font-black">
          <span className="text-black tracking-widest bg-white px-4 py-2 border-[4px] border-black">
            Engine: OmniSight V1
          </span>
          <span className={`px-6 py-2 border-[4px] border-black shadow-[6px_6px_0px_0px_#000] ${isDanger ? 'bg-[#FF00FF] text-white' : 'bg-[#39FF14] text-black'}`}>
            STATUS: {isDanger ? 'COMPROMISED' : 'SECURE'}
          </span>
        </div>

      </motion.div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RadarTerminal() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/analyze-cabal")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching engine data:", err));
  }, []);

  const targetToken = data?.token_target || "WASSIE";
  const threatLevel = data?.analysis?.cabal_score ?? "0";
  const nodesCount = data?.analysis?.nodes?.length ?? 0;
  const isDanger = data?.analysis?.cabal_score > 80;

  return (
    <section className="relative min-h-screen w-full bg-black z-40 flex items-center justify-center p-4 md:p-10 overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <img 
          src="/radar-bg.jpg" 
          alt="Desaturated Void" 
          className="w-[115%] h-[115%] -mt-[.5%] -ml-[.5%] object-cover opacity-60" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl bg-black border-[10px] border-[#E0E0E0] p-6 md:p-14 flex flex-col justify-around min-h-[600px] shadow-[16px_16px_0px_0px_#FF00FF]"
      >
        
        <div className="flex flex-col md:flex-row justify-between items-center border-b-[4px] border-[#E0E0E0] pb-6 mb-10 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-black font-anton tracking-widest text-white uppercase">
                 SIGNAL
            </h2>
            <p className="font-mono text-cyan-300 mt-2 tracking-[0.4em] uppercase font-bold text-sm md:text-lg">
              Data Interception
            </p>
          </div>
          <div className="px-8 py-3 bg-[#E0E0E0] text-black font-black font-mono text-xl md:text-2xl uppercase">
            Live Stream
          </div>
        </div>

        {/* CORREÇÃO MESTRE: CSS Grid divide a tela em 3 colunas exatas, blindando o layout contra esmagamento */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 w-full text-center items-center justify-items-center">
          
          <div className="flex flex-col items-center w-full overflow-hidden">
            <span className="font-mono text-sm md:text-xl text-white uppercase tracking-[0.3em] mb-4 bg-black px-4 py-1 border-2 border-white font-black whitespace-nowrap">
              TARGET TRACKED
            </span>
            <span className="font-anton text-[4rem] md:text-[6rem] lg:text-[7rem] xl:text-[8rem] text-white tracking-widest leading-none font-black truncate max-w-full">
              ${targetToken}
            </span>
          </div>

          <div className="flex flex-col items-center w-full overflow-hidden">
            <span className="font-mono text-sm md:text-xl text-white uppercase tracking-[0.3em] mb-4 bg-black px-4 py-1 border-2 border-white font-black whitespace-nowrap">
              DETECTED RISK
            </span>
            <div className="flex items-baseline gap-2">
              <span className={`font-anton text-[4rem] md:text-[6rem] lg:text-[7rem] xl:text-[8rem] tracking-widest leading-none font-black ${isDanger ? 'text-[#FF00FF]' : 'text-[#00FFFF]'}`}>
                {threatLevel}
              </span>
              <span className="text-4xl md:text-6xl text-white font-anton font-black">%</span>
            </div>
          </div>

          <div className="flex flex-col items-center w-full overflow-hidden">
            <span className="font-mono text-sm md:text-xl text-white uppercase tracking-[0.3em] mb-4 bg-black px-4 py-1 border-2 border-white font-black whitespace-nowrap">
              NETWORK NODES
            </span>
            <span className="font-anton text-[4rem] md:text-[6rem] lg:text-[7rem] xl:text-[8rem] text-white tracking-widest leading-none font-black">
              {nodesCount}
            </span>
          </div>

        </div>

        <div className="border-t-[4px] border-[#E0E0E0] pt-6 flex flex-col md:flex-row justify-between items-center font-mono text-base md:text-xl uppercase mt-10 gap-4 text-center md:text-left">
          <span className="text-white font-black tracking-widest">
            Engine: OmniSight V1
          </span>
          <span className={`font-black ${isDanger ? 'text-[#FF00FF]' : 'text-[#00FFFF]'}`}>
            STATUS: {isDanger ? 'COMPROMISED' : 'SECURE'}
          </span>
        </div>

      </motion.div>
    </section>
  );
}
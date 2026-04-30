"use client";

import { motion } from "framer-motion";

export default function WalletGrid({ nodes }: { nodes: any[] }) {
  if (!nodes || nodes.length === 0) return null;

  return (
    <section className="relative z-10 w-full min-h-screen p-6 md:p-14 bg-transparent mt-20">
      <h2 className="text-6xl md:text-8xl font-black uppercase text-white mb-16 tracking-tighter text-center bg-black inline-block p-4 border-[6px] border-white -rotate-1 shadow-[12px_12px_0px_0px_#FF00FF]">
        Nodes Isolados
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {nodes.map((node, index) => {
          // Três categorias — espelha exatamente o heuristics.py corrigido
          const isCabal     = node.is_cabal;
          const isLoneWhale = !isCabal && node.is_lone_whale;
          const isRetail    = !isCabal && !isLoneWhale;

          // Paleta por categoria
          const cardBg      = isCabal ? "bg-[#FF00FF]" : isLoneWhale ? "bg-[#CCFF00]" : "bg-[#39FF14]";
          const textColor   = isCabal ? "text-white"   : "text-black";
          const shadowColor = isCabal ? "#CCFF00"      : isLoneWhale ? "#FF00FF" : "#000000";
          const title       = isCabal ? "CABAL MEMBER" : isLoneWhale ? "LONE WHALE" : "RETAIL NOISE";

          // Badge de cluster: cabais mostram ID do cluster, lone whales e retail mostram "–"
          const clusterLabel = isCabal ? `Cluster ${node.cluster}` : isLoneWhale ? "Anomaly" : "Noise";

          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              style={{ boxShadow: `10px 10px 0px 0px ${shadowColor}` }}
              className={`${cardBg} ${textColor} border-[6px] border-black p-6 hover:-translate-y-2 hover:-translate-x-2 transition-all flex flex-col justify-between min-h-[250px]`}
            >
              <div className="flex justify-between items-start border-b-[4px] border-black pb-4 mb-4">
                <span className="font-black font-mono text-xl uppercase tracking-widest bg-black text-white px-3 py-1">
                  {clusterLabel}
                </span>
                <span className="font-black text-2xl uppercase underline decoration-[4px] underline-offset-4">
                  {title}
                </span>
              </div>

              <div className="flex-grow flex flex-col justify-center space-y-4">
                <div>
                  <span className="block font-mono text-sm uppercase font-bold mb-1">Endereço (ID)</span>
                  <span className="block font-mono text-lg font-black truncate bg-white text-black px-2 py-1 border-[3px] border-black">
                    {node.id}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border-[3px] border-black p-2 bg-white text-black text-center shadow-[4px_4px_0px_0px_#000]">
                    <span className="block font-mono text-xs font-bold uppercase">Volume</span>
                    <span className="block font-black text-2xl tracking-tighter">
                      ${node.volume.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="border-[3px] border-black p-2 bg-white text-black text-center shadow-[4px_4px_0px_0px_#000]">
                    <span className="block font-mono text-xs font-bold uppercase">Trades</span>
                    <span className="block font-black text-2xl tracking-tighter">
                      {node.trades.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
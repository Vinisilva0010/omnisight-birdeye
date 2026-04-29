"use client";

import { useState, useEffect } from "react";

export default function SignalBridge() {
  const [hash, setHash] = useState("0x000000000000");

  useEffect(() => {
    const interval = setInterval(() => {
      setHash("0x" + Math.random().toString(16).substring(2, 14).toUpperCase());
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-black border-t-[8px] border-b-[8px] border-t-[#FF00FF] border-b-[#00FFFF] py-8 px-4 md:px-12 z-50 relative flex flex-col md:flex-row justify-between items-center gap-6 shadow-[0_0_60px_rgba(0,0,0,1)]">
      
      <div className="font-mono text-[#FF00FF] text-2xl md:text-4xl font-black uppercase tracking-[0.3em] drop-shadow-[2px_2px_0px_#000]">
        Airlock
      </div>

      <div className="flex-1 w-full max-w-3xl bg-black border-[4px] border-[#E0E0E0] p-3 md:p-4 mx-0 md:mx-8 relative overflow-hidden flex items-center justify-between">
         <span className="text-white font-mono text-sm md:text-xl font-black whitespace-nowrap uppercase tracking-widest">
           [|||||||||||||..........]
         </span>
         <span className="text-[#E0E0E0] font-mono text-sm md:text-xl font-black animate-pulse">
           BYPASSING
         </span>
      </div>

      <div className="font-mono text-[#00FFFF] text-xl md:text-3xl font-black tracking-[0.2em] w-48 text-right drop-shadow-[2px_2px_0px_#000]">
        {hash}
      </div>

    </section>
  );
}
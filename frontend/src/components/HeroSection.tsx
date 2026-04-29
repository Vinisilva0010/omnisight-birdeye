"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // ==========================================
  // FÍSICA DO SCROLL
  // ==========================================
  
  // Background com Parallax bem leve
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // O Olho começa gigante (3.5x) e encolhe até o tamanho normal (1x)
  const eyeScale = useTransform(scrollYProgress, [0, 0.6], [3.5, 1]);

  // Logo nasce 100% visível e some só no final do scroll
  const logoOpacity = useTransform(scrollYProgress, [0.7, 0.9], [1, 0]);
  const logoScale = useTransform(scrollYProgress, [0.8, 1], [1, 1.2]); 

  return (
    // CONTAINER MASTER: Pista de rolagem de 200vh
    <section ref={containerRef} className="relative h-screen w-full z-30 bg-black overflow-hidden">
      
      {/* O PALCO: Trava na tela (Sticky) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* ========================================== */}
        {/* CAMADA 0: BACKGROUND (Z-0)                 */}
        {/* ========================================== */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 z-0">
          <img 
            src="/acid-bg.png" 
            alt="Acid Deep Void" 
            className="w-[115%] h-[115%] -mt-[.5%] -ml-[0.4%] object-cover"  
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </motion.div>

        
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none gap-6 md:gap-10">
          
          {/* 1. TOPO: O LOGO (Z-20 para ficar sempre imune ao olho gigante) */}
          <motion.div 
            style={{ opacity: logoOpacity, scale: logoScale }} 
            className="relative z-20 flex flex-col items-center w-full -mt-24 md:-mt-60"
          >
            <motion.img
              animate={{ x: [-4, 4, -2, 2, 0], y: [-2, 2, -2, 2, 0] }}
              transition={{ duration: 0.08, repeat: Infinity, ease: "linear" }}
              src="/omnisight-logo.png"
              alt="OMNISIGHT"
              className="w-[90vw] max-w-[700px] object-contain drop-shadow-[15px_15px_0px_#000]"
            />
          </motion.div>

          {/* 2. MEIO: O OLHO (Z-10 para crescer no fundo) */}
          {/* Fica perfeitamente no meio, embaixo do logo e acima do botão */}
          <motion.div 
            style={{ scale: eyeScale }} 
            className="relative z-10 flex justify-center w-full mt-10 md:mt-50"
          >
            <motion.img
              animate={{ x: [-2, 2, -1, 1, 0], y: [-1, 1, -2, 2, 0] }}
              transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
              src="/3d-eye.png"
              alt="All-Seeing Eye"
              className="w-[70vw] max-w-[400px] object-contain drop-shadow-[0_0_60px_rgba(255,0,255,0.6)]"
            />
          </motion.div>

          {/* 3. BASE: O SISTEMA (Z-20) */}
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            className="relative z-20 border-[6px] border-black px-6 md:px-10 py-2 md:py-4 bg-[#FF00FF] shadow-[8px_8px_0px_0px_#000]"
          >
            <p className="font-mono text-xl md:text-3xl text-black uppercase tracking-[0.3em] font-bold">
              System Awake
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
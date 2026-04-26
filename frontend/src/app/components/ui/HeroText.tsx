"use client";

import { motion } from "framer-motion";

export default function HeroText() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.2, z: -500 }}
        animate={{ opacity: 1, scale: 1, z: 0 }}
        transition={{ 
          duration: 1.5, 
          ease: [0.16, 1, 0.3, 1], // Curva de aceleração estilo Apple
          delay: 0.5 // Espera o Olho aparecer
        }}
        className="flex flex-col items-center"
      >
        <motion.h1 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="font-anton text-8xl md:text-[12rem] uppercase tracking-tighter text-pure-white leading-none drop-shadow-[0_10px_20px_rgba(0,0,0,1)]"
        >
          OMNISIGHT
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-6 border-4 border-pure-white px-6 py-2 bg-pure-black"
        >
          <h2 className="font-mono text-xl md:text-3xl uppercase tracking-[0.3em] text-pure-white">
            Absolute Vision
          </h2>
        </motion.div>
      </motion.div>
    </div>
  );
}
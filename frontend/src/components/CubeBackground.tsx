"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function CubeBackground() {
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Rotação atrelada ao scroll para criar tensão durante a descida da página
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -15]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1.5]);

  const smoothX = useSpring(rotateX, { damping: 20, stiffness: 100 });
  const smoothY = useSpring(rotateY, { damping: 20, stiffness: 100 });

  return (
    <div 
      className="fixed inset-0 w-full h-screen overflow-hidden bg-black z-0" 
      style={{ perspective: isMobile ? "850px" : "1000px" }}
    >
      <motion.div
        style={{
          rotateX: smoothX,
          rotateY: smoothY,
          scale,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="relative w-full h-full origin-center"
      >
        {/* FUNDO */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vh] bg-black"
          style={{ transform: "translateZ(-100vw)" }}
        >
          <Image
            src="/olhos/fundo.png"
            alt="Parede Fundo"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* CHÃO */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-black origin-center"
          style={{ transform: "translateY(100vh) rotateX(90deg)" }}
        >
          <Image
            src="/olhos/chao.png"
            alt="Chão"
            fill
            className="object-cover"
          />
        </div>

        {/* TETO */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-black origin-center"
          style={{ transform: "translateY(-100vh) rotateX(-90deg)" }}
        >
          <Image
            src="/olhos/teto.png"
            alt="Teto"
            fill
            className="object-cover"
          />
        </div>

        {/* PAREDE ESQUERDA */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vh] bg-black origin-center"
          style={{ transform: "translateX(-100vw) rotateY(90deg)" }}
        >
          <Image
            src="/olhos/esquerda.png"
            alt="Parede Esquerda"
            fill
            className="object-cover"
          />
        </div>

        {/* PAREDE DIREITA */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vh] bg-black origin-center"
          style={{ transform: "translateX(100vw) rotateY(-90deg)" }}
        >
          <Image
            src="/olhos/direita.png"
            alt="Parede Direita"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}
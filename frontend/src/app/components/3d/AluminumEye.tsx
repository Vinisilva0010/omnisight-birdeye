"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function EyeBall() {
  const eyeRef = useRef<THREE.Group>(null);
  const pupilRef = useRef<THREE.Mesh>(null);

  // Faz o olho seguir o mouse
  useFrame((state) => {
    if (eyeRef.current) {
      const x = (state.pointer.x * state.viewport.width) / 4;
      const y = (state.pointer.y * state.viewport.height) / 4;
      eyeRef.current.lookAt(x, y, 5);
    }
  });

  return (
    <group ref={eyeRef}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Esfera Principal - Alumínio Metálico Brilhante */}
        <mesh>
          <sphereGeometry args={[2.5, 64, 64]} />
          <meshStandardMaterial 
            color="#FFFFFF"
            metalness={1} 
            roughness={0.1} 
            envMapIntensity={2}
          />
        </mesh>
        
        {/* Pupila - Preto Absoluto para dar profundidade */}
        <mesh ref={pupilRef} position={[0, 0, 2.4]}>
          <circleGeometry args={[0.8, 64]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
      </Float>
    </group>
  );
}

export default function AluminumEye() {
  return (
    <div className="absolute inset-0 z-0 bg-pure-black">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* Iluminação dramática para estourar o brilho do alumínio */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#FFFFFF" />
        
        {/* O Environment cria os reflexos reais no metal */}
        <Environment preset="studio" />
        <EyeBall />
      </Canvas>
    </div>
  );
}
import AluminumEye from "@/app/components/3d/AluminumEye";
import HeroText from "@/app/components/ui/HeroText";
// import ComputerTerminal from "@/components/3d/ComputerTerminal"; (Em breve)

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-pure-black">
      {/* Camada 0: O Fundo 3D Metálico e Dinâmico */}
      <AluminumEye />

      {/* Camada 1: O Texto que emerge do fundo */}
      <HeroText />

      {/* Camada 2: O Computador 3D com os dados do Cabal (Próxima etapa) */}
      {/* <ComputerTerminal /> */}
    </main>
  );
}
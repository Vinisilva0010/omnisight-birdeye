import HeroSection from '@/components/HeroSection'
import RadarTerminal from '@/components/RadarTerminal'
import SignalBridge from '@/components/SignalBridge'

export default function Home() {
  return (
    <main className="bg-black text-white w-full overflow-x-hidden">
      <HeroSection />
      <SignalBridge />
      <RadarTerminal />
    </main>
  )
}
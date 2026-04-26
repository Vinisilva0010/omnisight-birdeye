import type { Metadata } from "next";
import { Anton, Space_Mono, Inter } from "next/font/google";
import "./globals.css";

// Títulos Gigantes e Agressivos
const anton = Anton({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-anton"
});

// Dados Técnicos e Logs
const spaceMono = Space_Mono({ 
  weight: ["400", "700"], 
  subsets: ["latin"],
  variable: "--font-mono"
});

// Leitura Base
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "OmniSight | Cabal Intelligence",
  description: "Advanced on-chain heuristic analysis for Solana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${spaceMono.variable} ${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
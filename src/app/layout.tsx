import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARQV Enhanced v3.0 - Análise de Mercado Ultra-Detalhada",
  description: "Sistema avançado de análise de mercado e comportamento com 100% dados reais e IA com busca ativa. Transforme dados em insights estratégicos acionáveis.",
  keywords: ["ARQV", "análise de mercado", "inteligência artificial", "dados reais", "marketing digital", "comportamento do consumidor", "tendências de mercado"],
  authors: [{ name: "ARQV Enhanced Team" }],
  openGraph: {
    title: "ARQV Enhanced v3.0 - Análise de Mercado Ultra-Detalhada",
    description: "Sistema avançado de análise de mercado com 100% dados reais e IA com busca ativa",
    url: "https://arqv-enhanced.com",
    siteName: "ARQV Enhanced",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARQV Enhanced v3.0",
    description: "Análise de mercado ultra-detalhada com IA e dados reais",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

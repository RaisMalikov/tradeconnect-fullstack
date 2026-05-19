import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TradieConnects | NZ's Trade Marketplace",
  description: "Connecting local Kiwi tradies with homeowners.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#020617] text-slate-100 antialiased min-h-screen flex flex-col`}>
        {/* The Header is now fixed at the top for all pages */}
        <Header />
        
        {/* flex-grow ensures the footer stays at the bottom even on short pages */}
        <main className="flex-grow w-full">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
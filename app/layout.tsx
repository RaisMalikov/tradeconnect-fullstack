import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
// Import your original AuthProvider here if you have one (e.g., Supabase, NextAuth)

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TradieConnects | NZ's Trade Marketplace",
  description: "Connecting local Kiwi tradies with homeowners.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#020617] text-slate-50 antialiased min-h-screen flex flex-col`}>
        {/* If you had something like <AuthProvider> or <SessionProvider>, place it here */}
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
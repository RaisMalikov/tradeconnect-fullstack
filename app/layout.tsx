import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradeConnect | NZ's Premier Trade Network",
  description: "Connect with certified builders, plumbers, electricians, and subcontractors across New Zealand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#020617] text-white antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <footer />
      </body>
    </html>
  );
}
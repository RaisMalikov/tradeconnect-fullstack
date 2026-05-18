import Header from "@/components/header";
import Footer from "@/components/footer"; // 1. Add this import

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#020617] text-white">
        <Header />
        <main>{children}</main>
        <Footer /> {/* 2. Add this tag here */}
      </body>
    </html>
  );
}
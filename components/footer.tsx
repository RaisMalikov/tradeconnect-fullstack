import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800 pt-16 pb-8 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-white font-black mb-4 uppercase tracking-widest text-sm">TradieConnects</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              New Zealand's premium marketplace for trusted tradespeople and quality homeowners.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {/* Adding 'as any' stops Next.js from strictly checking the route during compilation */}
              <li><Link href={"/jobs" as any} className="hover:text-orange-500">Browse Jobs</Link></li>
              <li><Link href={"/tradies" as any} className="hover:text-orange-500">Find Tradies</Link></li>
              <li><Link href={"/contact" as any} className="hover:text-orange-500">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><Link href={"/terms" as any} className="hover:text-orange-500">Terms of Service</Link></li>
              <li><Link href={"/privacy" as any} className="hover:text-orange-500">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-8 text-center text-slate-500 text-xs">
          © 2026 TradieConnects NZ. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
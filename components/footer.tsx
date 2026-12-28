import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#020617] border-t border-slate-800/80 py-12 px-6 mt-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="text-white font-black uppercase tracking-wider text-xl">
            Trade<span className="text-orange-500">Connect</span>
          </Link>
          <p className="text-slate-400 text-sm mt-4 max-w-sm">
            New Zealand's dedicated network connecting builders, homeowners, and certified subcontractors across Auckland, Wellington, and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Platform</h3>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            <li><Link href="/jobs" className="hover:text-orange-500 transition-colors">Browse Jobs</Link></li>
            <li><Link href="/directory" className="hover:text-orange-500 transition-colors">Tradie Directory</Link></li>
            <li><Link href="/login" className="hover:text-orange-500 transition-colors">Post a Tender</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Support</h3>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            <li><Link href="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
            <li><Link href="/terms" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800/80 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p className="text-slate-500 text-xs">
          &copy; {currentYear} TradeConnect NZ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
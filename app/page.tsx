import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      
      {/* 1. HERO SECTION */}
      <section className="flex flex-col items-center justify-center min-h-[75vh] px-6 text-center bg-gradient-to-b from-slate-900/50 to-[#020617] border-b border-slate-800/80">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full mb-6">
            New Zealand's #1 Trade Network
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-tight">
            Find the right <span className="text-orange-500">Subby.</span> <br />
            Win the right <span className="text-orange-500">Contract.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The central hub for Kiwi construction professionals. Post tenders, find verified subcontractors, and fill your project pipeline instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/post-job" className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-10 rounded-lg transition-all uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(234,88,12,0.3)]">
              Post a Tender
            </Link>
            <Link href="/jobs" className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-10 rounded-lg transition-all uppercase tracking-wider text-sm">
              Browse Live Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS / FEATURES */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">Built for the Trade</h2>
            <p className="text-slate-400">Streamlining how contractors and clients connect.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-2xl">
              <div className="h-12 w-12 bg-orange-500/20 text-orange-500 flex items-center justify-center rounded-xl mb-6 text-2xl">
                📍
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Local Network</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Filter jobs and professionals by region. Whether you're in Auckland or down south, find the work closest to you.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-2xl">
              <div className="h-12 w-12 bg-orange-500/20 text-orange-500 flex items-center justify-center rounded-xl mb-6 text-2xl">
                ✅
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Verified Profiles</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Upload your LBP or trade certificates to your profile to stand out and win trust on high-value tenders.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-2xl">
              <div className="h-12 w-12 bg-orange-500/20 text-orange-500 flex items-center justify-center rounded-xl mb-6 text-2xl">
                ⚡
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Direct Quoting</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                No middleman fees. Connect directly with the poster, submit your quote, and secure the contract on your terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA */}
      <section className="py-20 px-6 bg-slate-900/80 border-t border-slate-800/80 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-6">Ready to secure your next job?</h2>
          <p className="text-slate-400 mb-8">Join hundreds of tradespeople already using TradeConnect.</p>
          <Link href="/post-job" className="inline-block bg-white text-slate-900 hover:bg-slate-200 font-black py-4 px-10 rounded-lg transition-all uppercase tracking-wider text-sm">
            Create Free Account
          </Link>
        </div>
      </section>

    </div>
  );
}
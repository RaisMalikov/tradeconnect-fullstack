"use client";

import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#020617] py-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        
        <Link href="/jobs" className="text-slate-400 hover:text-orange-500 transition-colors text-sm font-bold uppercase tracking-wider mb-8 inline-block">
          &larr; Back to Job Board
        </Link>

        <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-8">
          Terms & <span className="text-orange-500">Conditions</span>
        </h1>

        <div className="bg-slate-900/60 border border-slate-800 p-8 md:p-12 rounded-2xl shadow-xl prose prose-invert max-w-none text-slate-300">
          
          <p className="lead text-lg text-slate-400 mb-8 font-medium border-l-4 border-orange-500 pl-4">
            Welcome to TradeConnect. Please read these terms carefully before using our platform.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">1. Role of TradeConnect</h2>
          <p className="mb-6 leading-relaxed">
            By accessing or using the platform, you explicitly acknowledge that TradeConnect does not supply labor, manage building projects, or execute construction tasks. Any contractual relationship, scope of work, or engagement for building services is formed strictly and directly between the Client and the Tradie. TradeConnect acts solely as a digital venue to connect users.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">2. User Accounts</h2>
          <p className="mb-6 leading-relaxed">
            You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. We reserve the right to suspend or terminate accounts that violate our policies.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">3. Posting Tenders and Quoting</h2>
          <ul className="list-disc pl-6 mb-6 space-y-3 marker:text-orange-500">
            <li><strong className="text-white">Clients:</strong> Tenders posted must be accurate, legal, and clearly define the scope of work. Avoid posting misleading or fraudulent job descriptions.</li>
            <li><strong className="text-white">Tradies:</strong> Quotes submitted must be genuine estimates based on the provided details. You must possess the necessary licenses, insurance, and qualifications for the trades you are quoting on.</li>
          </ul>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">4. Liability and Disputes</h2>
          <p className="mb-6 leading-relaxed">
            TradeConnect is not responsible for the quality, safety, or legality of the services provided by tradespeople. We do not guarantee payment from clients. Any disputes regarding work quality, payments, property damage, or timelines must be resolved directly between the Client and the Tradie outside of this platform.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">5. Changes to Terms</h2>
          <p className="mb-6 leading-relaxed">
            We reserve the right to modify these terms at any time. Continued use of the platform after any modifications constitutes your formal acceptance of the revised terms.
          </p>
          
          <div className="mt-12 pt-8 border-t border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-500">
            Last updated: July 2026
          </div>
        </div>

      </div>
    </div>
  );
}
"use client";

import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#020617] py-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <Link
          href="/jobs"
          className="text-slate-400 hover:text-orange-500 transition-colors text-sm font-bold uppercase tracking-wider mb-8 inline-block"
        >
          &larr; Back to Job Board
        </Link>

        <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-8">
          Terms &amp; <span className="text-orange-500">Conditions</span>
        </h1>

        <div className="bg-slate-900/60 border border-slate-800 p-8 md:p-12 rounded-2xl shadow-xl prose prose-invert max-w-none text-slate-300">
          <p className="lead text-lg text-slate-400 mb-8 font-medium border-l-4 border-orange-500 pl-4">
            Welcome to TradeConnect (www.tradieconnects.co.nz). By creating an account or using our platform, you agree to be legally bound by these Terms &amp; Conditions.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            1. Role of TradeConnect (Marketplace Only)
          </h2>
          <p className="mb-6 leading-relaxed">
            TradeConnect operates strictly as an online introductory platform connecting Clients with independent tradespeople (&ldquo;Tradies&rdquo;). TradeConnect does not supply labour, supervise building projects, perform construction work, or act as an agent, employer, or subcontractor for any user. Any contract, scope of work, pricing, warranty, or payment arrangement is formed exclusively and directly between the Client and the Tradie.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            2. No Verification or Endorsement
          </h2>
          <p className="mb-6 leading-relaxed">
            Unless explicitly stated otherwise, TradeConnect does not independently verify the identity, qualifications, insurance coverage, financial standing, or statutory licences (including LBP, EWRB, or PGDB registrations) of any Tradie or Client. Clients are solely responsible for conducting their own due diligence, checking references, verifying licences, and confirming insurance before engaging any Tradie.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            3. User Accounts &amp; Conduct
          </h2>
          <p className="mb-6 leading-relaxed">
            You must be at least 18 years old and provide accurate, complete information when registering. You are responsible for safeguarding your login credentials and for all activity under your account. We reserve the right to suspend, restrict, or terminate any account without notice if we suspect fraud, abuse, or breach of these Terms.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            4. Posting Jobs &amp; Submitting Quotes
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-3 marker:text-orange-500">
            <li>
              <strong className="text-white">Clients:</strong> Job listings must be genuine, lawful, and accurately describe the work required. Misleading, spam, or fraudulent listings are strictly prohibited.
            </li>
            <li>
              <strong className="text-white">Tradies:</strong> Quotes must be genuine estimates. You warrant that you hold all licences, permits, health and safety compliance, and public liability insurance legally required in New Zealand for the work you quote on.
            </li>
          </ul>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            5. Limitation of Liability &amp; Disputes
          </h2>
          <p className="mb-4 leading-relaxed">
            To the maximum extent permitted by New Zealand law, TradeConnect provides the platform on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. TradeConnect is not liable for any direct, indirect, incidental, consequential, or special damages, including property damage, personal injury, defective workmanship, project delays, or unpaid invoices arising from interactions between users.
          </p>
          <p className="mb-6 leading-relaxed">
            Where you use TradeConnect for business purposes, you agree that the Consumer Guarantees Act 1993 does not apply to the supply of platform services. Any dispute regarding work quality, timelines, or payments must be resolved directly between the Client and the Tradie.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            6. Indemnity
          </h2>
          <p className="mb-6 leading-relaxed">
            You agree to indemnify and hold harmless TradeConnect, its operators, and affiliates from any claims, losses, liabilities, damages, or legal costs arising out of your use of the platform, your breach of these Terms, or any dispute with another user.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            7. Governing Law &amp; Changes
          </h2>
          <p className="mb-6 leading-relaxed">
            These Terms are governed by the laws of New Zealand, and you submit to the exclusive jurisdiction of the New Zealand courts. We may update these Terms at any time; continued use of the platform after changes are posted constitutes acceptance of the updated Terms.
          </p>

          <h2 className="text-xl font-black text-white uppercase tracking-wider mb-4 mt-8">
            8. Contact
          </h2>
          <p className="mb-6 leading-relaxed">
            If you have questions about these Terms, please contact us at{" "}
            <a href="mailto:info@tradieconnects.co.nz" className="text-orange-500 hover:underline">
              info@tradieconnects.co.nz
            </a>
            .
          </p>

          <div className="mt-12 pt-8 border-t border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-500">
            Last updated: December 2026
          </div>
        </div>
      </div>
    </div>
  );
}

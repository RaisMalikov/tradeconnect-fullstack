export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white p-6 md:p-12 max-w-4xl mx-auto">
      <div className="mb-10 border-b border-slate-800 pb-8 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight">Privacy Policy</h1>
        <p className="text-slate-400 text-sm mt-2">
          Last updated: December 2026 • TradeConnect New Zealand
        </p>
      </div>

      <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
        <p>
          TradeConnect (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting the privacy of our users across Aotearoa New Zealand. This Privacy Policy explains how we collect, use, store, and disclose your personal information in accordance with the <strong>New Zealand Privacy Act 2020</strong>.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">1.</span> Information We Collect
          </h2>
          <p>To operate our two-sided trade platform, we collect the following categories of information:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li><strong>Account Information:</strong> Names, email addresses, phone numbers, and regional locations provided during registration and profile setup.</li>
            <li><strong>Professional Credentials (Tradies):</strong> Trade classifications, company details, and statutory registration numbers (such as LBP, EWRB, or PGDB licences).</li>
            <li><strong>Project Data (Clients):</strong> Job descriptions, timelines, suburbs, site details, and scopes of work posted to the platform.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">2.</span> How Your Data is Shared
          </h2>
          <p>
            TradeConnect connects Clients and Tradies. Your information is shared only as needed to deliver the platform&apos;s core functionality:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li><strong>Live Job Listings:</strong> Job titles, descriptions, timelines, and general suburbs are visible on the platform. Detailed street addresses and private contact details should only be shared directly once you choose to connect.</li>
            <li><strong>Quote Submissions:</strong> When a Tradie submits a quote, their profile details, pricing estimate, message, and contact information are shared directly with the Client who posted the job.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">3.</span> Data Security &amp; Overseas Storage
          </h2>
          <p>
            Your account credentials and application data are stored using trusted cloud infrastructure providers (including Supabase and Vercel) with industry-standard encryption and Row Level Security (RLS). Some of these cloud servers may be located outside New Zealand (for example, in Australia or the United States). By using TradeConnect, you acknowledge that your information may be stored and processed securely overseas in accordance with Information Privacy Principle 12 of the Privacy Act 2020.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">4.</span> Your Rights under the Privacy Act 2020
          </h2>
          <p>Under New Zealand law, you have the right to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li>Request access to a copy of the personal information we hold about you.</li>
            <li>Request correction of any inaccurate, outdated, or incomplete information.</li>
            <li>Request deletion of your account and associated personal data.</li>
          </ul>
          <p>
            To exercise any of these rights or ask a privacy question, please contact us at{" "}
            <a href="mailto:info@tradieconnects.co.nz" className="text-orange-500 hover:underline font-semibold">
              info@tradieconnects.co.nz
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}

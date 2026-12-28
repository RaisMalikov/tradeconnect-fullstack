export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white p-6 md:p-12 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="mb-10 border-b border-slate-800 pb-8 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight">Privacy Policy</h1>
        <p className="text-slate-400 text-sm mt-2">Effective Date: May 2026 • TradeConnect New Zealand</p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
        
        <p>
          TradeConnect (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting the privacy of our users across Aotearoa New Zealand. This Privacy Policy details how we collect, use, disclose, and safeguard your personal information in accordance with the <strong>New Zealand Privacy Act 2020</strong>.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">1.</span> Information We Collect
          </h2>
          <p>To run our two-sided trade network efficiently, we collect two primary classes of information:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li><strong>Account Information:</strong> Names, email addresses, phone numbers, and regional locations provided during authentication.</li>
            <li><strong>Professional Credentials (Tradies):</strong> Trade classifications, company details, and statutory registration numbers (such as LBP, EWRB, or PGDB licenses).</li>
            <li><strong>Project Data (Clients):</strong> Site addresses, tender descriptions, scopes of work, and project parameters posted to the live feed.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">2.</span> How Your Data is Shared
          </h2>
          <p>
            TradeConnect is built to bridge connections. Your information is only exposed via deliberate platform mechanics:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li><strong>Live Tenders:</strong> Project titles, descriptions, timelines, and general suburbs are visible publicly on the live feed. Detailed project addresses or contact numbers are withheld until a professional connection is made.</li>
            <li><strong>Quote Submissions:</strong> When a Tradie submits an official quote to a job posting, their profile details, pricing estimate, message, and contact information are disclosed directly to that specific Client.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">3.</span> Data Security & Storage
          </h2>
          <p>
            Your account credentials and application records are securely managed utilizing cloud database architecture hosted by Supabase, incorporating industry-standard Row Level Security (RLS) to ensure users can only interact with data they are authorized to access.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span className="text-orange-500">4.</span> Your Rights under the Privacy Act 2020
          </h2>
          <p>
            You possess absolute rights over your personal data under New Zealand law. At any stage, you may:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li>Request a copy of all personal information we hold about you.</li>
            <li>Request corrections to any inaccurate, outdated, or incomplete profile data.</li>
            <li>Request the complete deletion of your profile and historical records from our platform.</li>
          </ul>
          <p>
            To exercise any of these statutory rights, please reach out directly to our designated team via our official channels.
          </p>
        </section>

      </div>
    </main>
  );
}
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import Link from "next/link";

export default function SubmitQuotePage() {
  const router = useRouter();
  const params = useParams(); 
  const jobId = params.id as string;

  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    price: "",
    message: "",
  });

  // 1. Check Authentication on Load
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
      } else {
        setUser(session.user);
      }
      setIsAuthLoading(false);
    };
    checkAuth();
  }, [router]);

  // 2. Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const { error: insertError } = await supabase
      .from("quotes")
      .insert([
        {
          job_id: jobId,
          user_id: user?.id,
          price: formData.price,
          message: formData.message,
        }
      ]);

    if (insertError) {
      setError(insertError.message);
      setIsSubmitting(false);
    } else {
      try {
        await fetch("/api/notify-quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jobId,
            price: formData.price,
            message: formData.message,
          }),
        });
      } catch (err) {
        console.error("Notification error:", err);
      }
      alert("Quote submitted successfully!");
      router.push(`/jobs/${jobId}`);
      router.refresh();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isAuthLoading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">Verifying access...</div>;
  }

  if (!user) return null;

  return (
    <div className="flex flex-col items-center py-16 px-6 min-h-screen bg-[#020617]">
      <div className="w-full max-w-2xl">
        
        <Link href={`/jobs/${jobId}`} className="text-slate-400 hover:text-orange-500 transition-colors text-sm font-bold uppercase tracking-wider mb-8 inline-block">
          &larr; Back to Job Details
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-2">
            Submit Your <span className="text-orange-500">Quote</span>
          </h1>
          <p className="text-slate-400 text-sm">
            Send your estimated rate and a direct message to the job poster.
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl shadow-xl">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Price / Rate */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Estimate / Rate</label>
              <input 
                type="text" 
                name="price"
                required
                placeholder="e.g. $45/hr or $1,200 total project cost"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors" 
              />
            </div>

            {/* Message / Cover Letter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Message to Poster</label>
              <textarea 
                name="message"
                required
                rows={6}
                placeholder="Introduce yourself, mention your relevant experience, and clarify what your quote includes..."
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none" 
              />
            </div>

            <hr className="border-slate-800 my-2" />

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-lg transition-all uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(234,88,12,0.2)]"
            >
              {isSubmitting ? "Sending Quote..." : "Submit Quote securely"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
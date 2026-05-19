"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Application = {
  id: string;
  message: string | null;
  created_at: string;
  jobs?: {
    title: string;
    location: string | null;
    trade_required: string | null;
  }[];
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setMessage("Please log in first."); setLoading(false); return; }

    const { data, error } = await supabase
      .from("applications")
      .select(`id, message, created_at, jobs (title, location, trade_required)`)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) { setMessage(error.message); setLoading(false); return; }
    setApplications((data as unknown as Application[]) || []);
    setLoading(false);
  }

  return (
    <main className="mx-auto max-w-4xl p-8 min-h-screen">
      <h1 className="text-4xl font-black text-white mb-12">My Applications</h1>

      {message && <div className="mb-8 p-4 bg-red-900/20 border border-red-900/50 rounded-xl text-red-400">{message}</div>}

      {loading ? <p className="text-slate-400">Loading your applications...</p> : applications.length === 0 ? (
        <div className="bg-[#0f172a] p-12 rounded-3xl border border-slate-800 text-center text-slate-400">No applications yet.</div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => {
            const job = app.jobs?.[0];
            return (
              <div key={app.id} className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 hover:border-orange-500/50 transition-all">
                <h2 className="text-2xl font-bold text-white mb-2">{job?.title || "Job no longer available"}</h2>
                <div className="flex gap-4 text-sm text-slate-400 mb-4">
                  <span className="bg-slate-900 px-3 py-1 rounded-lg">{job?.trade_required || "N/A"}</span>
                  <span className="bg-slate-900 px-3 py-1 rounded-lg">{job?.location || "No location"}</span>
                </div>
                <p className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 text-slate-300 mb-4">{app.message || "No message provided."}</p>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Applied: {new Date(app.created_at).toLocaleDateString()}</p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
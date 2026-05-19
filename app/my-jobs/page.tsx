"use client";

import { sendEmail } from "@/lib/send-email";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

type Application = {
  id: string;
  message: string | null;
  status: string | null;
  created_at: string;
  profiles?: {
    full_name: string | null;
    trade: string | null;
    location: string | null;
    phone: string | null;
    email: string | null;
  }[];
};

type Job = {
  id: string;
  title: string;
  description: string | null;
  trade_required: string | null;
  location: string | null;
  budget: number | null;
  created_at: string;
  applications: Application[];
};

export default function MyJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  useEffect(() => {
    loadMyJobs();
  }, []);

  async function loadMyJobs() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setMessage("Please log in first.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("jobs")
      .select(`
        id, title, description, trade_required, location, budget, created_at,
        applications (id, message, status, created_at, profiles (full_name, trade, location, phone, email))
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }
    setJobs((data as unknown as Job[]) || []);
    setLoading(false);
  }

  async function deleteJob(jobId: string) {
    if (!confirm("Delete this job?")) return;
    const { error } = await supabase.from("jobs").delete().eq("id", jobId);
    if (error) { setMessage(error.message); return; }
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    setMessage("Job deleted.");
  }

  async function updateJob(job: Job) {
    const { error } = await supabase.from("jobs").update({
      title: job.title, description: job.description, trade_required: job.trade_required,
      location: job.location, budget: job.budget,
    }).eq("id", job.id);
    if (error) { setMessage(error.message); return; }
    setEditingJobId(null);
    setMessage("Job updated.");
  }

  async function updateApplicationStatus(applicationId: string, newStatus: "accepted" | "declined") {
    const { error } = await supabase.from("applications").update({ status: newStatus }).eq("id", applicationId);
    if (error) { setMessage(error.message); return; }
    setJobs((prev) => prev.map((job) => ({
      ...job,
      applications: job.applications.map((app) => app.id === applicationId ? { ...app, status: newStatus } : app),
    })));
    setMessage("Application updated.");
  }

  return (
    <main className="mx-auto max-w-6xl p-8 min-h-screen">
      <div className="mb-12 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <h1 className="text-4xl font-black text-white">My Jobs</h1>
        <Link href="/post-job" className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition-all text-center">
          Post New Job
        </Link>
      </div>

      {message && <div className="mb-6 p-4 bg-slate-900 border border-slate-700 rounded-xl text-slate-300">{message}</div>}

      {loading ? <p className="text-slate-400">Loading your jobs...</p> : (
        <div className="space-y-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 transition-all hover:border-orange-500/50">
              {editingJobId === job.id ? (
                <div className="space-y-4">
                  <input className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white" value={job.title} onChange={(e) => setJobs((prev) => prev.map((j) => j.id === job.id ? { ...j, title: e.target.value } : j))} />
                  <textarea className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white" rows={3} value={job.description || ""} onChange={(e) => setJobs((prev) => prev.map((j) => j.id === job.id ? { ...j, description: e.target.value } : j))} />
                  <div className="flex gap-3">
                    <button onClick={() => updateJob(job)} className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-500">Save</button>
                    <button onClick={() => setEditingJobId(null)} className="bg-slate-700 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-600">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-2">{job.title}</h2>
                  <p className="text-slate-400 mb-6">{job.description}</p>
                  <div className="flex gap-3">
                    <button onClick={() => setEditingJobId(job.id)} className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700">Edit</button>
                    <button onClick={() => deleteJob(job.id)} className="bg-red-900/30 text-red-400 border border-red-900/50 px-4 py-2 rounded-lg text-sm hover:bg-red-900/50">Delete</button>
                  </div>
                </>
              )}
              <div className="mt-8 pt-8 border-t border-slate-800">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Received Applications</h4>
                {job.applications.map((app) => (
                  <div key={app.id} className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex justify-between items-center mb-2">
                    <div>
                      <p className="font-bold text-white">{app.profiles?.[0]?.full_name || 'Anonymous'}</p>
                      <p className="text-xs text-slate-500">Status: {app.status || 'Pending'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => updateApplicationStatus(app.id, "accepted")} className="bg-green-600/20 text-green-400 px-3 py-1 rounded-lg text-xs font-bold hover:bg-green-600/40">Accept</button>
                      <button onClick={() => updateApplicationStatus(app.id, "declined")} className="bg-red-600/20 text-red-400 px-3 py-1 rounded-lg text-xs font-bold hover:bg-red-600/40">Decline</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
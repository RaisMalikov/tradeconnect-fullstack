"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Invitation = {
  id: string;
  message: string | null;
  status: string | null;
  created_at: string;
  jobs?: {
    title: string;
    description: string | null;
    location: string | null;
    trade_required: string | null;
    budget: number | null;
  }[];
};

export default function MyInvitationsPage() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvitations();
  }, []);

  async function loadInvitations() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setMessage("Please log in first.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("invitations")
      .select(`id, message, status, created_at, jobs (title, description, location, trade_required, budget)`)
      .eq("tradie_id", user.id)
      .order("created_at", { ascending: false });

    if (error) { setMessage(error.message); setLoading(false); return; }
    setInvitations((data as unknown as Invitation[]) || []);
    setLoading(false);
  }

  async function updateStatus(invitationId: string, newStatus: string) {
    const { error } = await supabase.from("invitations").update({ status: newStatus }).eq("id", invitationId);
    if (error) { setMessage(error.message); return; }
    setInvitations((prev) => prev.map((inv) => inv.id === invitationId ? { ...inv, status: newStatus } : inv));
    setMessage(`Invitation ${newStatus}.`);
  }

  return (
    <main className="mx-auto max-w-5xl p-8 min-h-screen">
      <h1 className="text-4xl font-black text-white mb-12">Job Invitations</h1>

      {message && <div className="mb-8 p-4 bg-slate-900 border border-slate-700 rounded-xl text-slate-300">{message}</div>}

      {loading ? <p className="text-slate-400">Loading invitations...</p> : invitations.length === 0 ? (
        <div className="bg-[#0f172a] p-12 rounded-3xl border border-slate-800 text-center text-slate-400">No invitations yet.</div>
      ) : (
        <div className="space-y-6">
          {invitations.map((invitation) => {
            const job = invitation.jobs?.[0];
            return (
              <article key={invitation.id} className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 hover:border-orange-500/50 transition-all">
                <h2 className="text-2xl font-bold text-white mb-2">{job?.title || "Unknown job"}</h2>
                <p className="text-slate-400 mb-6">{job?.description || "No description"}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">Trade</p>
                    <p className="text-white font-medium">{job?.trade_required || "N/A"}</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">Location</p>
                    <p className="text-white font-medium">{job?.location || "N/A"}</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">Budget</p>
                    <p className="text-white font-medium">${job?.budget ?? "N/A"}</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">Status</p>
                    <p className="text-orange-500 font-bold uppercase">{invitation.status || "pending"}</p>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 mb-6">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-1">Client message</p>
                  <p className="text-slate-300">{invitation.message || "No message"}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => updateStatus(invitation.id, "accepted")}
                    disabled={invitation.status === "accepted"}
                    className="bg-green-600/20 text-green-400 border border-green-600/20 px-6 py-2 rounded-xl font-bold hover:bg-green-600/40 disabled:opacity-50"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(invitation.id, "declined")}
                    disabled={invitation.status === "declined"}
                    className="bg-red-600/20 text-red-400 border border-red-600/20 px-6 py-2 rounded-xl font-bold hover:bg-red-600/40 disabled:opacity-50"
                  >
                    Decline
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
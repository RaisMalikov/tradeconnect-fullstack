"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DirectoryPage() {
  const [tradies, setTradies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    async function fetchTradies() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const loggedIn = !!session;
        setIsAuthenticated(loggedIn);

        // Guests read from public_profiles (no phone/email); signed-in users read from profiles
        const { data, error } = await supabase
          .from(loggedIn ? "profiles" : "public_profiles")
          .select("*")
          .eq("role", "tradie");

        if (error) throw error;
        setTradies(data || []);
      } catch (err: any) {
        console.error("Error fetching tradies:", err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTradies();
  }, []);

  return (
    <main className="min-h-screen bg-[#020617] text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 border-b border-slate-800 pb-8">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">Tradie Directory</h1>
          <p className="text-slate-400 text-sm mt-2">Browse registered subcontractors and building professionals across Aotearoa.</p>
        </div>

        {/* Directory Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-slate-800 border-t-orange-500 rounded-full animate-spin"></div>
          </div>
        ) : tradies.length === 0 ? (
          <div className="text-center bg-[#0f172a] p-12 rounded-2xl border border-slate-800/80">
            <h3 className="text-xl font-bold mb-2">No professionals listed yet.</h3>
            <p className="text-slate-400 text-sm">Tradie profiles will appear here once they register.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tradies.map((tradie) => (
              <div key={tradie.id} className="bg-[#0f172a] border border-slate-800 p-6 rounded-2xl shadow-md flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        {tradie.company_name || tradie.full_name || "Unnamed Professional"}
                      </h2>
                      {tradie.company_name && tradie.full_name && (
                        <p className="text-xs text-slate-400 mt-1">{tradie.full_name}</p>
                      )}
                    </div>
                    {tradie.is_verified && (
                      <span title="Verified License" className="text-blue-400 bg-blue-500/10 p-1.5 rounded-full border border-blue-500/20 text-xs">
                        🛡️
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] bg-slate-950 text-orange-400 border border-slate-800 font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {tradie.trade_categories || "General Trade"}
                    </span>
                  </div>

                  <div className="text-sm text-slate-300 space-y-1">
                    <p>📍 {tradie.nz_region || "New Zealand"}</p>
                    {(tradie.lbp_number || tradie.ewrb_number) && (
                      <p className="text-xs text-slate-500 font-mono mt-2 pt-2 border-t border-slate-800/60">
                        License: {tradie.lbp_number || tradie.ewrb_number}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  {!isAuthenticated ? (
                    <a
                      href="/login"
                      className="block w-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-orange-400 text-center font-black text-xs uppercase tracking-wider py-3 rounded-xl transition-all"
                    >
                      Sign in to view phone
                    </a>
                  ) : tradie.phone ? (
                    <a 
                      href={`tel:${tradie.phone}`} 
                      className="block w-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-center font-black text-xs uppercase tracking-wider py-3 rounded-xl transition-all"
                    >
                      Call {tradie.phone}
                    </a>
                  ) : (
                    <button disabled className="block w-full bg-slate-900/50 border border-slate-800/50 text-slate-500 text-center font-black text-xs uppercase tracking-wider py-3 rounded-xl cursor-not-allowed">
                      No Phone Listed
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

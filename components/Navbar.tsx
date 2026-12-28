"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="w-full h-16 bg-[#020617] border-b border-slate-800/80 sticky top-0 z-50 px-6 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-white font-black uppercase tracking-wider text-base">
          Trade<span className="text-orange-500">Connect</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-5 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Link href="/jobs" className="hover:text-white transition-colors">Browse Tenders</Link>
          <Link href="/directory" className="hover:text-white transition-colors">Directory</Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {loading ? (
          <div className="h-8 w-20 bg-slate-800 animate-pulse rounded-lg" />
        ) : user ? (
          <div className="flex items-center gap-3">
            <Link href="/post-job" className="text-xs font-black uppercase tracking-wider bg-orange-600 hover:bg-orange-500 text-white py-2 px-4 rounded-lg transition-all shadow-[0_0_10px_rgba(234,88,12,0.2)]">
              + Post Tender
            </Link>
            <Link href="/dashboard" className="text-xs font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 text-white py-2 px-4 rounded-lg hover:bg-slate-800 transition-all">
              Dashboard
            </Link>
            <Link href="/profile" className="text-xs font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 text-white py-2 px-4 rounded-lg hover:bg-slate-800 transition-all">
              Profile
            </Link>
            <button 
              onClick={handleSignOut}
              className="text-xs font-bold uppercase tracking-wider text-red-400 hover:text-red-500 transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <Link href="/login" className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/login" className="text-xs font-black uppercase tracking-wider bg-orange-600 hover:bg-orange-500 text-white py-2 px-4 rounded-lg transition-all">
              Join Network
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

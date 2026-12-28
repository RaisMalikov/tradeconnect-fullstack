"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  
  // State for data
  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [myQuotes, setMyQuotes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      // 1. Verify Authentication
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // Redirect to login if not authenticated
        router.push("/login");
        return;
      }
      
      setUser(session.user);

      // 2. Fetch Jobs posted by this specific user
      const { data: jobsData } = await supabase
        .from("jobs")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      // 3. Fetch Quotes submitted by this user (including the linked job title)
      const { data: quotesData } = await supabase
        .from("quotes")
        .select("*, jobs(title)")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (jobsData) setMyJobs(jobsData);
      if (quotesData) setMyQuotes(quotesData);
      
      setIsLoading(false);
    };

    fetchDashboardData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">
        Loading your dashboard...
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#020617] py-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-2">
            My <span className="text-orange-500">Dashboard</span>
          </h1>
          <p className="text-slate-400 text-sm">
            Manage your active tenders and track your submitted quotes.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Column 1: My Posted Jobs */}
          <div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
              <h2 className="text-lg font-bold uppercase tracking-wider text-slate-300">
                My Posted Jobs
              </h2>
              <Link href="/post-job" className="text-xs font-bold text-orange-500 hover:text-orange-400 transition-colors uppercase tracking-wider bg-orange-500/10 px-3 py-1.5 rounded">
                + New Job
              </Link>
            </div>
            
            {myJobs.length === 0 ? (
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-8 text-center text-slate-500 text-sm">
                You haven't posted any jobs yet.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {myJobs.map((job) => (
                  <div key={job.id} className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-slate-700 transition-colors group relative">
                    <Link href={`/jobs/${job.id}`} className="absolute inset-0 z-10"></Link>
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">{job.title}</h3>
                        <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <span className="bg-slate-800 px-2.5 py-1 rounded-md">{job.trade_type}</span>
                          <span>{new Date(job.created_at).toLocaleDateString("en-NZ")}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider block mb-1">Budget</span>
                        <span className="text-white font-black">{job.budget}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: My Submitted Quotes */}
          <div>
            <div className="border-b border-slate-800/80 pb-4 mb-6">
              <h2 className="text-lg font-bold uppercase tracking-wider text-slate-300">
                My Submitted Quotes
              </h2>
            </div>
            
            {myQuotes.length === 0 ? (
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-8 text-center text-slate-500 text-sm">
                You haven't submitted any quotes yet.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {myQuotes.map((quote) => (
                  <div key={quote.id} className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-slate-700 transition-colors group relative">
                    <Link href={`/jobs/${quote.job_id}`} className="absolute inset-0 z-10"></Link>
                    
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Tender Reference</span>
                        <h3 className="text-sm font-bold text-slate-200 line-clamp-1 group-hover:text-orange-500 transition-colors">
                          {quote.jobs?.title || "Unknown Job"}
                        </h3>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Your Bid</span>
                        <span className="text-orange-500 font-black">{quote.price}</span>
                      </div>
                    </div>
                    
                    <p className="text-slate-400 text-sm line-clamp-2 mb-4 leading-relaxed bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
                      {quote.message}
                    </p>
                    
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-slate-500">
                        Sent: {new Date(quote.created_at).toLocaleDateString("en-NZ")}
                      </span>
                      <span className="bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-md">
                        Status: {quote.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
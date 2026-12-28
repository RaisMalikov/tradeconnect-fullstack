"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function JobBoardPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching jobs:", error);
      } else if (data) {
        setJobs(data);
      }
      setIsLoading(false);
    };

    fetchJobs();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">Loading active tenders...</div>;
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#020617] py-16 px-6">
      <div className="max-w-5xl mx-auto w-full">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-2">
              Browse <span className="text-orange-500">Tenders</span>
            </h1>
            <p className="text-slate-400 text-sm">Find and quote on local building and trade projects.</p>
          </div>
          <Link 
            href="/post-job" 
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-lg transition-all uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(234,88,12,0.2)] text-center"
          >
            + Post a Tender
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 p-12 rounded-2xl text-center shadow-xl">
            <h3 className="text-xl font-bold text-slate-300 mb-2">No tenders available right now.</h3>
            <p className="text-slate-500 text-sm">Check back later or post a new job to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <Link 
                href={`/jobs/${job.id}`} 
                key={job.id}
                className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(234,88,12,0.1)] transition-all group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-orange-500/10 text-orange-500 text-[10px] font-black uppercase tracking-widest py-1 px-2.5 rounded-md">
                    {job.trade_type}
                  </span>
                  <span className="text-slate-500 text-xs font-bold tracking-wider">
                    {new Date(job.created_at).toLocaleDateString("en-NZ")}
                  </span>
                </div>
                
                <h2 className="text-xl font-black text-white mb-2 group-hover:text-orange-500 transition-colors line-clamp-1">
                  {job.title}
                </h2>
                
                <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">
                  {job.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 mt-auto">
                  <span className="text-slate-300 text-xs font-black uppercase tracking-widest">
                    📍 {job.location}
                  </span>
                  <span className="text-orange-500 font-black">
                    {job.budget}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
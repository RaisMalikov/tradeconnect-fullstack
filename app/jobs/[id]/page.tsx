"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import Link from "next/link";

export default function JobDetailsPage() {
  const params = useParams();
  const jobId = params.id as string;

  const [job, setJob] = useState<any>(null);
  const [quotes, setQuotes] = useState<any[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);

      const { data: jobData } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", jobId)
        .single();

      const { data: quotesData } = await supabase
        .from("quotes")
        .select("*")
        .eq("job_id", jobId)
        .order("created_at", { ascending: false });

      if (jobData) setJob(jobData);
      if (quotesData) setQuotes(quotesData);
      setIsLoading(false);
    };

    if (jobId) fetchDetails();
  }, [jobId]);

  const handleStatusUpdate = async (quoteId: string, newStatus: string) => {
    const { error } = await supabase
      .from("quotes")
      .update({ status: newStatus })
      .eq("id", quoteId);

    if (error) {
      alert("Error updating quote: " + error.message);
    } else {
      setQuotes(quotes.map(q => q.id === quoteId ? { ...q, status: newStatus } : q));
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this tender? This action cannot be undone.")) return;

    const { error } = await supabase
      .from("jobs")
      .delete()
      .eq("id", jobId);

    if (error) {
      alert("Error deleting tender: " + error.message);
    } else {
      window.location.href = "/jobs";
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">Loading tender details...</div>;
  }

  if (!job) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">Tender not found.</div>;
  }

  const isJobOwner = user?.id === job.user_id;

  const postedDate = new Date(job.created_at).toLocaleDateString("en-NZ", {
    day: "numeric", month: "long", year: "numeric"
  });

  let rawAttachments: any[] = [];
  if (job.attachments) {
    try {
      if (Array.isArray(job.attachments)) rawAttachments = job.attachments;
      else if (typeof job.attachments === "string") rawAttachments = JSON.parse(job.attachments);
    } catch (e) {
      console.error("Failed to parse attachments", e);
    }
  }

  if (!Array.isArray(rawAttachments)) rawAttachments = [];
  
  const isImage = (file: any) => {
    if (!file) return false;
    if (file.type && String(file.type).toLowerCase().includes('image')) return true;
    const nameToCheck = file.name || file.url || '';
    return /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(nameToCheck);
  };

  const imageFiles = rawAttachments.filter((file: any) => isImage(file));
  const documentFiles = rawAttachments.filter((file: any) => !isImage(file));

  if (job.image_url && imageFiles.length === 0) {
    imageFiles.push({ url: job.image_url, name: 'Attached Site Photo' });
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#020617] py-12 px-6">
      <div className="max-w-4xl mx-auto w-full">
        
        <Link href="/jobs" className="text-slate-400 hover:text-orange-500 transition-colors text-sm font-bold uppercase tracking-wider mb-8 inline-block">
          &larr; Back to Job Board
        </Link>

        <div className="bg-slate-900/60 border border-slate-800/80 p-8 md:p-10 rounded-2xl shadow-xl mb-12">
          
          <div className="border-b border-slate-800/80 pb-8 mb-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-orange-500/10 text-orange-500 text-xs font-black uppercase tracking-widest py-1.5 px-3 rounded-md">
                  {job.trade_type}
                </span>
                <span className="bg-slate-800 text-slate-300 text-xs font-black uppercase tracking-widest py-1.5 px-3 rounded-md">
                  📍 {job.location}
                </span>
                <span className="text-slate-500 text-xs font-bold tracking-wider">
                  Posted: {postedDate}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {job.title}
              </h1>
            </div>
            
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 min-w-[200px] text-center">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Budget / Rate</p>
              <p className="text-xl font-black text-orange-500">{job.budget}</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <h3 className="text-lg font-bold uppercase tracking-wider text-slate-300 mb-4">Scope of Work</h3>
            <p className="text-slate-400 leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          </div>

          {imageFiles.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4 border-b border-slate-800 pb-2">Site Photos</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {imageFiles.map((img: any, idx: number) => (
                  <a key={idx} href={img.url} target="_blank" rel="noopener noreferrer" className="block border border-slate-800 rounded-lg overflow-hidden hover:border-orange-500 transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.url} alt={`Site reference ${idx + 1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {documentFiles.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4 border-b border-slate-800 pb-2">Attached Documents & Plans</h3>
              <div className="flex flex-col gap-3">
                {documentFiles.map((doc: any, idx: number) => (
                  <a key={idx} href={doc.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-slate-950 border border-slate-800 p-4 rounded-lg hover:border-orange-500 transition-colors text-slate-300 hover:text-white group">
                    <svg className="w-6 h-6 text-orange-500 shrink-0 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    <span className="truncate text-sm font-bold">{doc.name || `Document ${idx + 1}`}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {!isJobOwner ? (
            <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <p className="text-slate-400 text-sm">
                Ready to take on this project? Submit your formal tender response.
              </p>
              <Link 
                href={`/jobs/${jobId}/quote`} 
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-10 rounded-lg transition-all uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(234,88,12,0.2)] text-center"
              >
                Submit Quote
              </Link>
            </div>
          ) : (
            <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <p className="text-orange-500/80 font-bold uppercase tracking-wider text-sm">
                You posted this tender. Review your quotes below.
              </p>
              <button 
                onClick={handleDelete}
                className="bg-red-900/30 hover:bg-red-600 text-red-500 hover:text-white font-bold py-2 px-6 rounded-lg transition-all uppercase tracking-wider text-xs border border-red-900/50"
              >
                Delete Tender
              </button>
            </div>
          )}
        </div>

        <div className="w-full">
          <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-6">
            Submitted <span className="text-orange-500">Quotes</span> ({quotes.length})
          </h2>

          {quotes.length === 0 ? (
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-8 text-center text-slate-500 text-sm">
              No quotes have been submitted for this tender yet.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {quotes.map((quote) => (
                <div 
                  key={quote.id} 
                  className={`p-6 rounded-xl flex flex-col md:flex-row justify-between items-start gap-4 transition-all duration-300 border ${
                    quote.status === 'accepted' ? 'bg-green-950/20 border-green-900/50 shadow-[0_0_20px_rgba(22,163,74,0.1)]' :
                    quote.status === 'rejected' ? 'bg-red-950/10 border-red-900/30 opacity-60' :
                    'bg-slate-900/40 border-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-slate-400">
                        Received: {new Date(quote.created_at).toLocaleDateString("en-NZ")}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        quote.status === 'accepted' ? 'bg-green-900 text-green-300' :
                        quote.status === 'rejected' ? 'bg-red-900/50 text-red-300' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {quote.status}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                      {quote.message}
                    </p>

                    {isJobOwner && quote.status === 'pending' && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button 
                          onClick={() => handleStatusUpdate(quote.id, 'accepted')}
                          className="bg-green-600/90 hover:bg-green-500 text-white text-xs font-bold py-2 px-5 rounded transition-colors uppercase tracking-wider"
                        >
                          Accept Quote
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(quote.id, 'rejected')}
                          className="bg-slate-800 hover:bg-red-900/80 text-slate-300 hover:text-white text-xs font-bold py-2 px-5 rounded transition-colors uppercase tracking-wider"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="bg-slate-950/80 border border-slate-800/80 px-4 py-3 rounded-lg text-right min-w-[140px] w-full md:w-auto">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Bid Estimate</span>
                    <span className="text-base font-black text-white">{quote.price}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
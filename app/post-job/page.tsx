"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

export default function PostJobPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    trade_type: "Builder",
    location: "",
    budget: "",
    description: "",
  });
  
  // New state for handling multiple files incrementally
  const [files, setFiles] = useState<File[]>([]);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // UPDATED: Append new files to the existing array instead of replacing them
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles((prevFiles) => [...prevFiles, ...newFiles]);
      // Reset input value so the same file can be selected again if removed
      e.target.value = ""; 
    }
  };

  // NEW: Function to remove a single file from the list before uploading
  const removeFile = (indexToRemove: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const uploadedAttachments = [];

    // 1. Upload all selected files to Supabase Storage
    if (files.length > 0) {
      for (const file of files) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `job-attachments/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('attachments')
          .upload(filePath, file);

        if (uploadError) {
          setError(`Failed to upload ${file.name}: ${uploadError.message}`);
          setIsSubmitting(false);
          return;
        }

        // Get public URL and store file metadata
        const { data: { publicUrl } } = supabase.storage
          .from('attachments')
          .getPublicUrl(filePath);
          
        uploadedAttachments.push({
          name: file.name,
          url: publicUrl,
          type: file.type,
        });
      }
    }

    // 2. Insert the Job into the database, including the attachments array
    const { data, error: insertError } = await supabase
      .from("jobs")
      .insert([
        {
          title: formData.title,
          trade_type: formData.trade_type,
          location: formData.location,
          budget: formData.budget,
          description: formData.description,
          user_id: user?.id,
          attachments: uploadedAttachments, 
        }
      ])
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setIsSubmitting(false);
    } else {
      router.push(`/jobs/${data.id}`);
    }
  };

  if (isAuthLoading) return <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#020617]">Verifying access...</div>;
  if (!user) return null;

  return (
    <div className="flex flex-col items-center py-16 px-6 min-h-screen bg-[#020617]">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-2">
            Post a <span className="text-orange-500">New Tender</span>
          </h1>
          <p className="text-slate-400 text-sm">Fill out the details below to attract the best local tradespeople.</p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl shadow-xl">
          {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg text-sm mb-6">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Job Title</label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="e.g. Urgent Roof Repair" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Trade Type</label>
                <select name="trade_type" value={formData.trade_type} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors">
                  <option value="Builder">Builder</option>
                  <option value="Bricklaying / Blocklaying">Bricklaying / Blocklaying</option>
                  <option value="Carpentry">Carpentry</option>
                  <option value="Concreting">Concreting</option>
                  <option value="Drainlaying">Drainlaying</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Fencing">Fencing</option>
                  <option value="Flooring">Flooring</option>
                  <option value="Glazing">Glazing</option>
                  <option value="HVAC / Air Conditioning">HVAC / Air Conditioning</option>
                  <option value="Landscaping">Landscaping</option>
                  <option value="Painting & Decorating">Painting & Decorating</option>
                  <option value="Plasterboard Fixing">Plasterboard Fixing</option>
                  <option value="Plasterboard Stopping">Plasterboard Stopping</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Roofing">Roofing</option>
                  <option value="Scaffolding">Scaffolding</option>
                  <option value="Tiling">Tiling</option>
                  <option value="Waterproofing">Waterproofing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Location</label>
                <input type="text" name="location" required value={formData.location} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="e.g. Auckland CBD" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Budget Estimate</label>
              <input type="text" name="budget" required value={formData.budget} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="e.g. $500 - $1000 or Hourly Rate" />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Scope of Work</label>
              <textarea name="description" required rows={5} value={formData.description} onChange={handleChange} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none" placeholder="Describe the job in detail..."></textarea>
            </div>
            
            {/* Multiple File Upload Section */}
            <div className="border border-dashed border-slate-700 bg-slate-950/50 p-6 rounded-lg text-center hover:border-orange-500/50 transition-colors">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 cursor-pointer">
                Attach Photos & Plans (Optional)
              </label>
              
              {/* File Input */}
              <input 
                type="file" 
                multiple
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleFileChange}
                className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-wider file:bg-orange-500/10 file:text-orange-500 hover:file:bg-orange-500/20 transition-colors cursor-pointer"
              />
              
              {/* List of Selected Files */}
              {files.length > 0 && (
                <div className="mt-4 text-left bg-slate-900/50 p-4 rounded-lg inline-block w-full">
                  <p className="text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider border-b border-slate-800 pb-2">Selected Files ({files.length}):</p>
                  <ul className="space-y-2">
                    {files.map((f, i) => (
                      <li key={i} className="flex items-center justify-between bg-slate-950 border border-slate-800 p-2 rounded">
                        <span className="text-xs text-slate-400 truncate max-w-[80%]">{f.name}</span>
                        <button 
                          type="button" 
                          onClick={() => removeFile(i)}
                          className="text-red-500 hover:text-red-400 text-xs font-bold px-2 py-1 bg-red-500/10 rounded"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <hr className="border-slate-800 my-2" />

            <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-lg transition-all uppercase tracking-wider text-sm disabled:opacity-50 shadow-[0_0_15px_rgba(234,88,12,0.2)]">
              {isSubmitting ? "Uploading Files & Publishing..." : "Post Tender"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
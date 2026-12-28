"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  
  // Application Synchronization States
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("company");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // New Zealand Optimized Construction & Trade Meta State
  const [companyInfo, setCompanyInfo] = useState({
    business_name: "",
    logo_url: "",
    phone: "",
    trade_type: "Carpentry (LBP)",
    nz_region: "Auckland",
    service_radius: "25",
    is_verified: false,
    license_number: "", // For LBP, PGDB, or EWRB Registration numbers
    has_site_safe: false // Critical NZ Construction site requirement
  });

  // Structural Job Board Arrays
  const [jobs, setJobs] = useState<any[]>([]);
  const [jobFilter, setJobFilter] = useState<"active" | "progress" | "completed">("active");

  useEffect(() => {
    async function loadDashboardData() {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (!user || authError) {
        router.push("/login");
        return;
      }
      setUser(user);

      try {
        const { data: profileData } = await supabase
          .from("profiles") 
          .select("*")
          .eq("id", user.id)
          .single();
        
        if (profileData) {
          // Map database keys safely to local Kiwi optimized template state
          setCompanyInfo({
            business_name: profileData.business_name || profileData.company_name || profileData.name || "",
            logo_url: profileData.logo_url || profileData.avatar_url || profileData.logo || "",
            phone: profileData.phone || "",
            trade_type: profileData.trade_type || "Carpentry (LBP)",
            nz_region: profileData.nz_region || "Auckland",
            service_radius: profileData.service_radius?.toString() || "25",
            is_verified: profileData.is_verified || false,
            license_number: profileData.license_number || profileData.lbp_number || "",
            has_site_safe: profileData.has_site_safe || false
          });
        }

        const { data: userJobs } = await supabase
          .from("jobs")
          .select("*")
          .eq("user_id", user.id);

        if (userJobs) setJobs(userJobs);

      } catch (err) {
        console.error("Error matching database profiles mapping:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, [router]);

  function showToast(message: string, type: "success" | "error") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setUploading(true);
      const file = e.target.files?.[0];
      if (!file) return;

      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('profile-files') 
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('profile-files')
        .getPublicUrl(filePath);

      setCompanyInfo(prev => ({ ...prev, logo_url: publicUrl }));
      showToast("Logo queued. Commit changes below to save permanently.", "success");
      
    } catch (error: any) {
      showToast(error.message, "error");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveProfile() {
    try {
      const { data: columnCheck } = await supabase.from("profiles").select("*").limit(1);
      const existingColumns = columnCheck && columnCheck[0] ? Object.keys(columnCheck[0]) : [];
      
      const payload: Record<string, any> = { id: user.id };

      // Dynamic binding mapping strategies for complete backwards database compatibility
      if (existingColumns.includes("business_name")) payload.business_name = companyInfo.business_name;
      else if (existingColumns.includes("company_name")) payload.company_name = companyInfo.business_name;

      if (existingColumns.includes("logo_url")) payload.logo_url = companyInfo.logo_url;
      else if (existingColumns.includes("avatar_url")) payload.avatar_url = companyInfo.logo_url;

      if (existingColumns.includes("phone")) payload.phone = companyInfo.phone;
      if (existingColumns.includes("role")) payload.role = "tradie";
      if (existingColumns.includes("trade_categories")) payload.trade_categories = companyInfo.trade_type;
      if (existingColumns.includes("trade_type")) payload.trade_type = companyInfo.trade_type;
      if (existingColumns.includes("nz_region")) payload.nz_region = companyInfo.nz_region;
      if (existingColumns.includes("service_radius")) payload.service_radius = parseInt(companyInfo.service_radius) || 25;
      
      if (existingColumns.includes("license_number")) payload.license_number = companyInfo.license_number;
      else if (existingColumns.includes("lbp_number")) payload.lbp_number = companyInfo.license_number;
      
      if (existingColumns.includes("has_site_safe")) payload.has_site_safe = companyInfo.has_site_safe;

      const { error } = await supabase.from("profiles").upsert(payload);
      if (error) throw error;
      
      showToast("NZ Construction Profile records synchronized!", "success");
    } catch (error: any) {
      showToast(`Database Rejected Entry: ${error.message}`, "error");
    }
  }

  const filteredJobs = jobs.filter(job => {
    const status = job.status?.toLowerCase() || "active";
    if (jobFilter === "progress") return status === "in_progress" || status === "progress";
    return status === jobFilter;
  });

  if (loading) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-[#020617]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-slate-800 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold tracking-wide animate-pulse">Syncing Kiwi Tradie Network Profiles...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-6 md:p-12 min-h-screen relative text-white">
      
      {toast && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full font-bold shadow-2xl z-50 transition-all ${
          toast.type === "success" ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
        }`}>
          {toast.message}
        </div>
      )}

      {/* Portal Header Block */}
      <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-slate-800 pb-8">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-4xl font-black tracking-tight">Tradie Connect HQ</h1>
            <span className={`text-xs uppercase px-2.5 py-1 rounded-full font-black tracking-wider border ${
              companyInfo.is_verified ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"
            }`}>
              {companyInfo.is_verified ? "✓ Verified NZ Contractor" : "⚠️ Licensing Review Pending"}
            </span>
            {companyInfo.has_site_safe && (
              <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs uppercase px-2.5 py-1 rounded-full font-black tracking-wider">
                👷 Site Safe Current
              </span>
            )}
          </div>
          <p className="text-slate-400 text-sm">NZ Construction Field Operations & Regional Marketplace Pipeline Control.</p>
        </div>
        <button
          onClick={async () => { await supabase.auth.signOut(); router.push("/login"); }}
          className="bg-slate-900 hover:bg-red-950/40 text-slate-400 hover:text-red-400 font-bold py-2.5 px-6 rounded-xl transition-all border border-slate-800 hover:border-red-900/50 text-sm whitespace-nowrap"
        >
          Disconnect Terminal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <aside className="md:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab("company")}
            className={`w-full text-left px-5 py-4 rounded-xl font-bold transition-all flex items-center justify-between ${
              activeTab === "company" ? "bg-orange-600 text-white shadow-lg shadow-orange-500/20" : "bg-slate-900/60 text-slate-400 hover:bg-slate-800/60 hover:text-white border border-slate-800/80"
            }`}
          >
            <span>Kiwi Identity Blueprint</span>
            <span>🏗️</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("routing")}
            className={`w-full text-left px-5 py-4 rounded-xl font-bold transition-all flex items-center justify-between ${
              activeTab === "routing" ? "bg-orange-600 text-white shadow-lg shadow-orange-500/20" : "bg-slate-900/60 text-slate-400 hover:bg-slate-800/60 hover:text-white border border-slate-800/80"
            }`}
          >
            <span>NZ Catchment Controls</span>
            <span>🇳🇿</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("jobs")}
            className={`w-full text-left px-5 py-4 rounded-xl font-bold transition-all flex items-center justify-between ${
              activeTab === "jobs" ? "bg-orange-600 text-white shadow-lg shadow-orange-500/20" : "bg-slate-900/60 text-slate-400 hover:bg-slate-800/60 hover:text-white border border-slate-800/80"
            }`}
          >
            <span>Tenders & Site Calls</span>
            <span className="bg-slate-950/60 text-xs px-2 py-0.5 rounded-md text-slate-300">{jobs.length}</span>
          </button>
        </aside>

        {/* Core Control Panel Workspace */}
        <div className="md:col-span-3">
          <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800/80 shadow-2xl">
            
            {/* Section 1: Corporate/Entity Blueprint */}
            {activeTab === "company" && (
              <div className="space-y-6">
                <h2 className="text-xl font-extrabold tracking-tight border-b border-slate-800 pb-3 text-slate-200">Entity Profiling</h2>
                
                {/* File Upload Framework */}
                <div className="relative p-6 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center bg-slate-950/40 hover:bg-slate-900/40 transition-colors cursor-pointer group mb-6 overflow-hidden">
                  <input type="file" accept="image/*" onChange={handleLogoUpload} disabled={uploading} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  {companyInfo.logo_url ? (
                    <img src={companyInfo.logo_url} alt="Brand Target" className="w-24 h-24 object-contain mb-3 rounded-xl bg-slate-900 p-2 border border-slate-800" />
                  ) : (
                    <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform text-xl">
                      {uploading ? "⏳" : "📸"}
                    </div>
                  )}
                  <p className="text-sm font-bold text-slate-300">{uploading ? "Uploading Assets..." : "Attach Corporate Brand Stamp / Logo"}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-black text-slate-500 mb-2">Registered Trading Entity Name (NZBN Matched)</label>
                    <input 
                      value={companyInfo.business_name} 
                      onChange={e => setCompanyInfo({...companyInfo, business_name: e.target.value})}
                      placeholder="e.g. Queenstown Structural Carpentry Ltd"
                      className="w-full bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl text-white focus:border-orange-500 outline-none transition-all text-sm placeholder-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-black text-slate-500 mb-2">On-Site Direct Phone Connection</label>
                    <input 
                      placeholder="e.g. +64 27 123 4567"
                      value={companyInfo.phone} 
                      onChange={e => setCompanyInfo({...companyInfo, phone: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800/80 p-3.5 rounded-xl text-white focus:border-orange-500 outline-none transition-all text-sm placeholder-slate-800"
                    />
                  </div>
                </div>

                {/* Site Safe Compliance Toggle */}
                <div className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl flex items-center justify-between mt-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">Current NZ Site Safe Passport Holder?</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Required for tier-one sites and construction industry standard compliance.</p>
                  </div>
                  <input 
                    type="checkbox"
                    checked={companyInfo.has_site_safe}
                    onChange={e => setCompanyInfo({...companyInfo, has_site_safe: e.target.checked})}
                    className="w-5 h-5 accent-orange-600 rounded cursor-pointer"
                  />
                </div>

                <div className="pt-4">
                  <button onClick={handleSaveProfile} className="bg-orange-600 hover:bg-orange-500 font-bold text-sm py-3 px-6 rounded-xl transition-all shadow-lg shadow-orange-600/10">
                    Commit Changes
                  </button>
                </div>
              </div>
            )}

            {/* Section 2: Regional Territory and Licensing Allocation */}
            {activeTab === "routing" && (
              <div className="space-y-6">
                <h2 className="text-xl font-extrabold tracking-tight border-b border-slate-800 pb-3 text-slate-200">NZ Jurisdiction & Trade Specifics</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-black text-slate-500 mb-2">Primary Field Discipline</label>
                    <select 
                      value={companyInfo.trade_type} 
                      onChange={e => setCompanyInfo({...companyInfo, trade_type: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-white focus:border-orange-500 outline-none text-sm font-bold appearance-none cursor-pointer"
                    >
                      <option value="Carpentry (LBP)">Carpentry (LBP Approved)</option>
                      <option value="Electrical (EWRB)">Electrical Engineering (EWRB Certified)</option>
                      <option value="Plumbing & Gas (PGDB)">Plumbing, Gasfitting & Drainlaying (PGDB)</option>
                      <option value="Bricklaying (LBP)">Bricklaying & Blocklaying (LBP)</option>
                      <option value="Roofing (LBP)">Roofing Specialists (LBP)</option>
                      <option value="Scaffolding">Scaffolding & Access Rigging</option>
                      <option value="General Labour">General On-Site Demolition & Labour</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-black text-slate-500 mb-2">Primary NZ Regional Base</label>
                    <select 
                      value={companyInfo.nz_region} 
                      onChange={e => setCompanyInfo({...companyInfo, nz_region: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-white focus:border-orange-500 outline-none text-sm font-bold appearance-none cursor-pointer"
                    >
                      <option value="Auckland">Auckland (Tāmaki Makaurau)</option>
                      <option value="Waikato">Waikato (Hamilton/Tauranga sectors)</option>
                      <option value="Wellington">Wellington (Te Whanganui-a-Tara)</option>
                      <option value="Canterbury">Canterbury (Ōtautahi)</option>
                      <option value="Otago">Otago (Dunedin/Queenstown)</option>
                      <option value="Bay of Plenty">Bay of Plenty</option>
                      <option value="Hawkes Bay">Hawke's Bay</option>
                      <option value="Taranaki">Taranaki</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-black text-slate-500 mb-2">NZ Practitioner / Board Registration Index Number (e.g., LBP, EWRB, PGDB Number)</label>
                    <input 
                      placeholder="e.g. BP 123456"
                      value={companyInfo.license_number} 
                      onChange={e => setCompanyInfo({...companyInfo, license_number: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-white focus:border-orange-500 outline-none transition-all text-sm placeholder-slate-800"
                    />
                    <p className="text-[11px] text-slate-500 mt-1.5">This ID is cross-referenced with MBIE registries to verify professional status badges on open consumer feeds.</p>
                  </div>
                </div>

                <div className="pt-4">
                  <button onClick={handleSaveProfile} className="bg-orange-600 hover:bg-orange-500 font-bold text-sm py-3 px-6 rounded-xl transition-all shadow-lg shadow-orange-600/10">
                    Commit Regional Parameters
                  </button>
                </div>
              </div>
            )}

            {/* Section 3: Site Pipeline Allocation Tracker */}
            {activeTab === "jobs" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-200">Active Worksites & Tenders</h2>
                  <Link href="/post-job" className="bg-orange-600 hover:bg-orange-500 text-xs font-black py-2.5 px-4 rounded-xl tracking-wider transition-all uppercase whitespace-nowrap">
                    + Launch New Work Site Callout
                  </Link>
                </div>

                {/* Status Lifecycles */}
                <div className="flex border-b border-slate-800 gap-2">
                  {(["active", "progress", "completed"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setJobFilter(tab)}
                      className={`pb-2.5 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                        jobFilter === tab ? "border-orange-500 text-orange-400" : "border-transparent text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {tab === "progress" ? "In Progress" : tab}
                    </button>
                  ))}
                </div>
                
                {filteredJobs.length === 0 ? (
                  <div className="text-center py-12 bg-slate-950/40 rounded-2xl border border-slate-800/60">
                    <p className="text-slate-500 text-sm font-medium">No site projects mapped to this status stage.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredJobs.map((job) => (
                      <div key={job.id} className="p-5 bg-slate-950/60 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <h3 className="text-base font-bold text-white">{job.title || "Unmapped Project Index Entry"}</h3>
                          <p className="text-slate-400 text-xs mt-1 line-clamp-2 max-w-xl">{job.description || "No descriptions appended."}</p>
                        </div>
                        <button 
                          onClick={async () => {
                            if (!window.confirm("Purge job contract entirely from network ledger?")) return;
                            const { error } = await supabase.from("jobs").delete().eq("id", job.id);
                            if (error) showToast(error.message, "error");
                            else { setJobs(jobs.filter(j => j.id !== job.id)); showToast("Contract removed.", "success"); }
                          }}
                          className="bg-slate-900 hover:bg-red-950/60 text-slate-400 hover:text-red-400 p-2 rounded-lg text-xs font-bold transition-all border border-slate-800 hover:border-red-900/40 self-end sm:self-auto"
                        >
                          Purge Contract
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
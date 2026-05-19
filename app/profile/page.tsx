"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// ... (Keep your existing types and functions here: Profile, FileItem, loadProfile, saveProfile, uploadAvatar, etc.)

export default function ProfilePage() {
  // ... (Your existing state and functions remain exactly the same)

  if (loading) {
    return <main className="p-8 min-h-screen text-white">Loading...</main>;
  }

  if (!profile) {
    return <main className="p-8 min-h-screen text-white">{message}</main>;
  }

  return (
    <main className="mx-auto max-w-6xl p-8 min-h-screen">
      {/* Header Section */}
      <div className="mb-12 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white">My Account</h1>
          <p className="text-slate-400 mt-2">Manage your profile, jobs, applications and settings.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={logout} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-700 transition-all">Logout</button>
          <button onClick={deleteAccount} className="bg-red-900/30 text-red-400 border border-red-900/50 px-6 py-3 rounded-xl font-bold hover:bg-red-900/50 transition-all">Delete Account</button>
        </div>
      </div>

      {/* Navigation Grid */}
      <section className="mb-12 grid gap-6 md:grid-cols-4">
        {[
          { title: "Post a Job", href: "/post-job", desc: "Create a new job listing." },
          { title: "My Jobs", href: "/my-jobs", desc: "Manage jobs you posted." },
          { title: "Applications", href: "/my-applications", desc: "Jobs you applied for." },
          { title: "Invitations", href: "/my-invitations", desc: "Invites from clients." },
        ].map((item) => (
          <Link key={item.title} href={item.href} className="bg-[#0f172a] p-6 rounded-3xl border border-slate-800 hover:border-orange-500/50 transition-all">
            <h2 className="font-bold text-white mb-1">{item.title}</h2>
            <p className="text-sm text-slate-400">{item.desc}</p>
          </Link>
        ))}
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Profile Photo Section */}
        <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800">
          <h2 className="text-xl font-bold text-white mb-6">Profile Photo</h2>
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt="Profile" className="mb-6 h-32 w-32 rounded-full border-2 border-slate-700 object-cover" />
          ) : (
            <div className="mb-6 h-32 w-32 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-500">No photo</div>
          )}
          <input type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] || null)} className="w-full bg-slate-900 rounded-xl p-3 border border-slate-700 text-slate-300 mb-4" />
          <button onClick={uploadAvatar} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-700 transition-all">Update Photo</button>
        </div>

        {/* Profile Details Section */}
        <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800">
          <h2 className="text-xl font-bold text-white mb-6">Profile Details</h2>
          <div className="space-y-4">
            <input className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 text-white" value={profile.full_name ?? ""} onChange={(e) => setProfile({...profile, full_name: e.target.value})} placeholder="Full name" />
            <input className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 text-white" value={profile.trade ?? ""} onChange={(e) => setProfile({...profile, trade: e.target.value})} placeholder="Trade" />
            <input className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 text-white" value={profile.location ?? ""} onChange={(e) => setProfile({...profile, location: e.target.value})} placeholder="Location" />
            <textarea className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 text-white" rows={4} value={profile.bio ?? ""} onChange={(e) => setProfile({...profile, bio: e.target.value})} placeholder="Short bio" />
            <button onClick={saveProfile} className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold hover:bg-orange-500 transition-all">Save Changes</button>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <section className="mt-8 bg-[#0f172a] p-8 rounded-3xl border border-slate-800">
        <h2 className="text-xl font-bold text-white mb-6">Portfolio & Documents</h2>
        <input type="file" multiple onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))} className="w-full bg-slate-900 rounded-xl p-4 border border-slate-700 text-slate-300 mb-4" />
        <button onClick={uploadPortfolioFiles} className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-700 transition-all">Upload Files</button>
        
        <div className="mt-8 flex flex-wrap gap-4">
          {files.map((file) => (
            file.file_type?.startsWith("image") ? (
              <img key={file.id} src={file.public_url} className="h-24 w-24 rounded-xl border border-slate-700 object-cover" />
            ) : (
              <a key={file.id} href={file.public_url} target="_blank" className="text-orange-500 underline text-sm">{file.file_name || "View file"}</a>
            )
          ))}
        </div>
      </section>

      {message && <div className="mt-6 p-4 bg-slate-900 border border-slate-700 rounded-xl text-slate-300">{message}</div>}
    </main>
  );
}
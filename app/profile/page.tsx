"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ProfilePage() {
  // 1. ALL your state variables MUST be here
  const [profile, setProfile] = useState<any>(null);
  const [files, setFiles] = useState<any[]>([]);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // 2. ALL your functions must be inside this component
  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setMessage("Please log in first."); setLoading(false); return; }
    
    // ... (Keep the rest of your existing loadProfile logic exactly as you had it)
    setLoading(false);
  }

  // ... (Keep your saveProfile, uploadAvatar, uploadPortfolioFiles, logout, deleteAccount functions here)

  // 3. NOW the 'loading' variable is visible to this if statement
  if (loading) {
    return <main className="p-8 min-h-screen text-white">Loading...</main>;
  }

  if (!profile) {
    return <main className="p-8 min-h-screen text-white">{message}</main>;
  }

  // 4. Finally, your UI return
  return (
    <main className="mx-auto max-w-6xl p-8 min-h-screen">
      {/* ... (The premium design code we pasted earlier) ... */}
    </main>
  );
}
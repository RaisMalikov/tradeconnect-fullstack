"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    }
    checkUser();
  }, []);

  return (
    <header className="w-full bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Logo" width={150} height={40} className="h-auto w-auto" />
        </Link>
        <nav className="flex items-center space-x-8">
          <Link href="/jobs" className="text-xs font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest">Jobs</Link>
          <Link href="/directory" className="text-xs font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest">Tradies</Link>
          {isLoggedIn ? (
            <Link href="/profile" className="text-xs font-bold text-white bg-orange-600 px-5 py-2.5 rounded-xl">My Account</Link>
          ) : (
            <div className="flex items-center space-x-6 border-l border-slate-800 pl-6 ml-2">
              <Link href="/login" className="text-xs font-bold text-slate-300 hover:text-white">Sign In</Link>
              <Link href="/login" className="text-xs font-bold text-orange-500 border border-orange-500/30 px-5 py-2.5 rounded-xl">Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
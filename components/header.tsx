"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase"; // Best practice: Use Supabase to verify session

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    // Better: Check the actual Supabase session instead of localStorage
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };
    checkSession();
  }, []);

  return (
    <header className="w-full bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="TradieConnects Logo" width={150} height={40} className="h-auto w-auto" />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-8">
          <Link href="/jobs" className="text-xs font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest transition-colors">Jobs</Link>
          <Link href="/tradies" className="text-xs font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest transition-colors">Tradies</Link>

          {/* Conditional Rendering */}
          {isLoggedIn ? (
            <Link 
              href="/profile" 
              className="text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 px-5 py-2.5 rounded-xl transition-all"
            >
              My Account
            </Link>
          ) : (
            <div className="flex items-center space-x-6 border-l border-slate-800 pl-6 ml-2">
              <Link href="/login" className="text-xs font-bold text-slate-300 hover:text-white transition-colors">Sign In</Link>
              <Link 
                href="/register" 
                className="text-xs font-bold text-orange-500 hover:text-white border border-orange-500/30 hover:border-orange-500 px-5 py-2.5 rounded-xl transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
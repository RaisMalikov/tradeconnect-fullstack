'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check for session token on load
  useEffect(() => {
    const token = localStorage.getItem('user')
    setIsLoggedIn(!!token)
  }, [])

  return (
    <header className="w-full bg-[#020617] border-b border-slate-800">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={150} height={40} />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-6">
          <Link href="/jobs" className="text-sm font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest">Jobs</Link>
          <Link href="/tradies" className="text-sm font-bold text-slate-300 hover:text-orange-500 uppercase tracking-widest">Tradies</Link>

          {/* Conditional Rendering: Show Account or Login/Register */}
          {isLoggedIn ? (
            <Link href="/profile" className="text-sm font-bold text-white bg-orange-600 px-4 py-2 rounded-lg">My Account</Link>
          ) : (
            <div className="flex items-center space-x-4 border-l border-slate-700 pl-6 ml-6">
              <Link href="/login" className="text-sm font-bold text-slate-300 hover:text-white">Sign In</Link>
              <Link href="/register" className="text-sm font-bold text-orange-500 hover:text-orange-400 border border-orange-500 px-4 py-2 rounded-lg">Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
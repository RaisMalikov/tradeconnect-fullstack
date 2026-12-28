"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      setInfoMsg("Password updated successfully! Redirecting to your profile...");
      setTimeout(() => {
        router.push("/profile");
      }, 1500);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-black text-white mb-2 text-center">
          Set New Password
        </h1>
        <p className="text-slate-400 text-sm text-center mb-6">
          Enter your new password below.
        </p>

        {errorMsg && (
          <p className="bg-red-500/10 text-red-500 p-3 rounded-lg mb-4 text-sm text-center font-bold">
            {errorMsg}
          </p>
        )}

        {infoMsg && (
          <p className="bg-emerald-500/10 text-emerald-400 p-3 rounded-lg mb-4 text-sm text-center font-bold">
            {infoMsg}
          </p>
        )}

        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-orange-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-orange-500 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-all mt-4"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </main>
  );
}

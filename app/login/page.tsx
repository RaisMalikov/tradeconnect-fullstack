"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setInfoMsg(
          "Password reset link sent! Please check your email and follow the instructions."
        );
      }
      setLoading(false);
      return;
    }

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
      } else {
        router.push("/profile");
      }
      return;
    }

    if (!acceptedTerms) {
      setErrorMsg("Please agree to the Terms & Conditions and Privacy Policy to continue.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/profile`,
        data: {
          full_name: fullName.trim(),
          terms_accepted_at: new Date().toISOString(),
        },
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else if (data.session) {
      router.push("/profile");
    } else {
      setInfoMsg("Account created! Please check your email to confirm your account, then sign in.");
      setLoading(false);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 shadow-2xl w-full max-w-md">
        <div className="grid grid-cols-2 gap-2 bg-slate-900 p-1 rounded-xl mb-6 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setErrorMsg("");
              setInfoMsg("");
            }}
            className={`py-2.5 rounded-lg text-sm font-bold transition-all ${
              mode === "signin" || mode === "forgot"
                ? "bg-orange-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setErrorMsg("");
              setInfoMsg("");
            }}
            className={`py-2.5 rounded-lg text-sm font-bold transition-all ${
              mode === "signup"
                ? "bg-orange-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="text-3xl font-black text-white mb-6 text-center">
          {mode === "signin"
            ? "Welcome Back"
            : mode === "signup"
              ? "Create Account"
              : "Reset Password"}
        </h1>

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

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-sm font-bold text-slate-400 mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Smith"
                className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-orange-500 transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-400 mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-orange-500 transition-all"
            />
          </div>

          {mode !== "forgot" && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-bold text-slate-400">
                  Password
                </label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setErrorMsg("");
                      setInfoMsg("");
                    }}
                    className="text-xs font-semibold text-orange-500 hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-orange-500 transition-all"
              />
            </div>
          )}

          {mode === "signup" && (
            <label className="flex items-start gap-3 text-sm text-slate-400 pt-1 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 h-4 w-4 accent-orange-500 rounded border-slate-700 bg-slate-900"
              />
              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="text-orange-500 hover:underline font-semibold"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-orange-500 hover:underline font-semibold"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-all mt-4"
          >
            {loading
              ? mode === "signin"
                ? "Signing in..."
                : mode === "signup"
                  ? "Creating account..."
                  : "Sending reset link..."
              : mode === "signin"
                ? "Sign In"
                : mode === "signup"
                  ? "Create Account"
                  : "Send Reset Link"}
          </button>

          {mode === "forgot" && (
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErrorMsg("");
                setInfoMsg("");
              }}
              className="w-full text-sm text-slate-400 hover:text-white font-semibold pt-2"
            >
              &larr; Back to Sign In
            </button>
          )}
        </form>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { Eye, EyeOff, Lock, AlertTriangle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      setError("Supabase environment variables are not set. Check Vercel settings.");
      setLoading(false);
      return;
    }

    try {
      // Use plain supabase-js directly — no SSR wrapper
      const supabase = createSupabaseClient(url, key);
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (data.session) {
        // Store session manually and redirect
        router.push("/admin/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      setError("Unexpected error: " + (err?.message ?? String(err)));
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] flex items-center justify-center px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#ecb221] opacity-[0.04] blur-[120px]" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-lg bg-[#ecb221] flex items-center justify-center">
              <span className="font-display font-semibold text-[#0c0c0c] text-base">V</span>
            </div>
            <span className="font-display text-2xl font-medium text-[#f0ece4]">VCF Pro</span>
          </div>
          <p className="text-[#444] text-sm">Admin Dashboard</p>
        </div>

        <div className="p-8 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[rgba(236,178,33,0.1)] flex items-center justify-center">
              <Lock size={14} className="text-[#ecb221]" />
            </div>
            <h1 className="font-display text-lg font-medium text-[#f0ece4]">Sign in</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs text-[#555] uppercase tracking-widest mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#333] text-sm focus:outline-none focus:border-[#ecb221] transition-all duration-300"
                placeholder="admin@vcfpro.in"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs text-[#555] uppercase tracking-widest mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#333] text-sm focus:outline-none focus:border-[#ecb221] transition-all duration-300"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#888] transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex gap-2 text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#ecb221] text-[#0c0c0c] font-medium text-sm hover:bg-[#f9cf53] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading
                ? <div className="w-4 h-4 border-2 border-[#0c0c0c] border-t-transparent rounded-full animate-spin" />
                : "Sign In"
              }
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#333] mt-4">
          <a href="/api/debug" target="_blank" className="hover:text-[#555]">Check env vars</a>
        </p>
      </div>
    </div>
  );
}

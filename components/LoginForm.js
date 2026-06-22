"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-client";

export default function LoginForm({ redirectPath }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message || "Sign in failed. Check your credentials.");
        setLoading(false);
        return;
      }
      window.location.href = redirectPath || "/admin";
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-4 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
            placeholder="you@nomichi.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-4 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
            placeholder="••••••••"
          />
        </div>
      </div>

      {error && (
        <div className="animate-fade-in rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-[1.75rem] bg-ink-950 px-5 py-3 text-sm font-semibold text-cream-100 transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign in"}
      </button>

      <div className="rounded-3xl border border-ink-100/40 bg-cream-50 p-4 text-center text-sm text-ink-500">
        Enter your Nomichi admin credentials to access the Trip Desk.
      </div>
    </form>
  );
}

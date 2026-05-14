"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

// ── helpers ───────────────────────────────────────────────
const sanitize = (str: string) => str.replace(/[<>"'`]/g, "").trim();
const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function ResetPasswordPage() {
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError]     = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent]       = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setEmailError("");

    // validate
    if (!validateEmail(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    setLoading(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      sanitize(email).toLowerCase(),
      { redirectTo: "https://maskanstudent.com/update-password" }
    );

    setLoading(false);

    if (resetError) {
      // Generic message — don't reveal if email exists or not
      setError("Something went wrong. Please try again.");
      return;
    }

    // Always show success — even if email doesn't exist (security best practice)
    setSent(true);
    setMessage("If this email is registered, you'll receive a reset link shortly.");
    setEmail("");
  };

  return (
    <main className="min-h-screen bg-[#f4f2ee] px-4 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[90vh] max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

          {/* ── Left panel ── */}
          <div
            className="hidden min-h-[520px] bg-cover bg-center md:block"
            style={{ backgroundImage: "url('/moroccan-campus-bg.png')" }}
          >
            <div className="flex h-full flex-col justify-between bg-gradient-to-b from-black/40 to-black/60 p-10 text-white">
              <a href="/">
                <img src="/logo.png" alt="Maskan Student" className="h-16 w-auto" />
              </a>
              <div>
                <h1 className="mb-3 text-5xl font-bold leading-tight">Reset your password</h1>
                <p className="text-lg text-white/85">
                  Receive a secure reset link directly in your email.
                </p>
              </div>
            </div>
          </div>

          {/* ── Right panel ── */}
          <div className="p-6 md:p-10">
            {/* mobile header */}
            <div className="mb-6 flex items-center justify-between md:hidden">
              <a href="/"><img src="/logo.png" alt="Maskan Student" className="h-12 w-auto" /></a>
              <a href="/" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold">Home</a>
            </div>

            {/* ── Success state ── */}
            {sent ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                  ✉️
                </div>
                <h2 className="mb-2 text-2xl font-bold text-slate-900">Check your email</h2>
                <p className="mb-6 text-sm text-gray-500 max-w-xs">
                  If this email is registered, you'll receive a reset link shortly. Check your spam folder too.
                </p>
                <a
                  href="/login"
                  className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Back to login
                </a>
              </div>
            ) : (
              <>
                <h1 className="mb-1 text-3xl font-bold text-slate-900">Reset password</h1>
                <p className="mb-6 text-sm text-gray-500">
                  Enter your email and we'll send you a reset link.
                </p>

                {/* error */}
                {error && (
                  <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    ⚠️ {error}
                  </div>
                )}

                <form onSubmit={handleReset} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-800">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className={`w-full rounded-xl border px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-gray-400
                        ${emailError ? "border-red-400 bg-red-50" : "border-gray-300 bg-white focus:border-slate-800"}`}
                    />
                    {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60"
                  >
                    {loading && (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    )}
                    {loading ? "Sending…" : "Send reset link"}
                  </button>
                </form>

                <p className="mt-5 text-center text-sm text-gray-500">
                  Remember your password?{" "}
                  <a href="/login" className="font-semibold text-slate-900 underline underline-offset-2">
                    Log in
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setErrorMessage("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "https://maskanstudent.com/update-password",
    });

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessage("Password reset email sent successfully.");
    setEmail("");
  };

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-4 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
          <div
            className="hidden min-h-[560px] bg-cover bg-center md:block"
            style={{
              backgroundImage: "url('/moroccan-campus-bg.png')",
            }}
          >
            <div className="flex h-full flex-col justify-between bg-black/35 p-10 text-white">
              <a href="/" className="inline-flex items-center">
                <img
                  src="/logo.png"
                  alt="Maskan Student Logo"
                  className="h-16 w-auto"
                />
              </a>

              <div>
                <h1 className="mb-4 text-5xl font-bold leading-tight">
                  Reset your password
                </h1>

                <p className="text-xl text-white/90">
                  Receive a secure reset link directly in your email.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <div className="mb-8 flex items-center justify-between md:hidden">
              <a href="/">
                <img
                  src="/logo.png"
                  alt="Maskan Student Logo"
                  className="h-14 w-auto"
                />
              </a>

              <a
                href="/"
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
              >
                Home
              </a>
            </div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-900">
                Reset password
              </h1>

              <p className="mt-2 text-gray-600">
                Enter your email to receive a password reset link.
              </p>
            </div>

            {message && (
              <div className="mb-5 rounded-xl bg-green-100 px-4 py-3 font-medium text-green-800">
                {message}
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 rounded-xl bg-red-100 px-4 py-3 font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleReset} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  Email address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-4 text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send reset link"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Remember your password?{" "}
              <a
                href="/login"
                className="font-semibold text-slate-900 underline"
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

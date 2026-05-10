"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-4 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
          <div
            className="hidden min-h-[560px] bg-cover bg-center md:block"
            style={{ backgroundImage: "url('/moroccan-campus-bg.png')" }}
          >
            <div className="flex h-full flex-col justify-between bg-black/35 p-10 text-white">
              <a href="/" className="inline-flex items-center">
                <img src="/logo.png" alt="Maskan Student Logo" className="h-16 w-auto" />
              </a>

              <div>
                <h1 className="mb-4 text-5xl font-bold leading-tight">Welcome back</h1>
                <p className="text-xl text-white/90">
                  Log in to manage your student housing experience.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <div className="mb-8 flex items-center justify-between md:hidden">
              <a href="/">
                <img src="/logo.png" alt="Maskan Student Logo" className="h-14 w-auto" />
              </a>

              <a
                href="/"
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
              >
                Home
              </a>
            </div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-900">Log in</h1>
              <p className="mt-2 text-gray-600">Access your account.</p>
            </div>

            {errorMessage && (
              <div className="mb-5 rounded-xl bg-red-100 px-4 py-3 font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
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

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-4 text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                  required
                />

                <div className="mt-2 text-end">
                  <a
                    href="/reset-password"
                    className="text-sm font-semibold text-slate-900 underline"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Don’t have an account?{" "}
              <a href="/signup" className="font-semibold text-slate-900 underline">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

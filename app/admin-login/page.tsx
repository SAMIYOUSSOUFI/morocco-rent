"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const checkExistingAdminSession = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (user && adminEmail && user.email === adminEmail) {
        router.push("/admin");
        return;
      }

      setCheckingSession(false);
    };

    checkExistingAdminSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (!adminEmail) {
      setErrorMessage("Admin email is not configured.");
      setLoading(false);
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (error) {
      setErrorMessage("Invalid email or password.");
      setLoading(false);
      return;
    }

    if (data.user?.email !== adminEmail) {
      await supabase.auth.signOut();
      setErrorMessage("You are not authorized to access the admin dashboard.");
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/admin");
  };

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6f2] text-slate-900">
        <p className="text-xl font-semibold text-slate-900">
          Checking admin access...
        </p>
      </main>
    );
  }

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
            <div className="flex h-full flex-col justify-between bg-black/45 p-10 text-white">
              <a href="/" className="inline-flex items-center">
                <img
                  src="/logo.png"
                  alt="Maskan Student Logo"
                  className="h-16 w-auto"
                />
              </a>

              <div>
                <h1 className="mb-4 text-5xl font-bold leading-tight">
                  Admin access
                </h1>

                <p className="text-xl text-white/90">
                  Secure dashboard access for managing Maskan Student.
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
                Admin Login
              </h1>

              <p className="mt-2 text-gray-600">
                Sign in with the authorized admin account only.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-5 rounded-xl bg-red-100 px-4 py-3 font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  Admin email
                </label>

                <input
                  type="email"
                  placeholder="admin@example.com"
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
                  placeholder="Admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-4 text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Login to dashboard"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Not an admin?{" "}
              <a href="/" className="font-semibold text-slate-900 underline">
                Go back home
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function UpdatePasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const setupResetSession = async () => {
      setErrorMessage("");

      const hash = window.location.hash;

      if (hash) {
        const params = new URLSearchParams(hash.substring(1));

        const access_token = params.get("access_token");
        const refresh_token = params.get("refresh_token");

        if (access_token && refresh_token) {
          const { error } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          });

          if (error) {
            setErrorMessage(error.message);
          }
        }
      }

      setCheckingSession(false);
    };

    setupResetSession();
  }, []);

  const handleUpdatePassword = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setErrorMessage("");

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessage("Password updated successfully. Redirecting to login...");

    setTimeout(async () => {
      await supabase.auth.signOut();
      router.push("/login");
    }, 1500);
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
                  Create a new password
                </h1>

                <p className="text-xl text-white/90">
                  Your new password will secure your account.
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
                Update password
              </h1>

              <p className="mt-2 text-gray-600">
                Enter your new password below.
              </p>
            </div>

            {checkingSession && (
              <div className="mb-5 rounded-xl bg-blue-100 px-4 py-3 font-medium text-blue-800">
                Checking reset session...
              </div>
            )}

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

            <form onSubmit={handleUpdatePassword} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  New password
                </label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-4 text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                  required
                  minLength={6}
                />
              </div>

              <button
                type="submit"
                disabled={loading || checkingSession}
                className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? "Updating..." : "Update password"}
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

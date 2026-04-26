"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (data.user?.email !== adminEmail) {
      await supabase.auth.signOut();
      setErrorMessage("You are not authorized to access admin dashboard.");
      return;
    }

    router.push("/admin");
  };

  return (
    <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
        <p className="text-gray-600 mb-6">Sign in to access the dashboard</p>

        {errorMessage && (
          <div className="mb-4 rounded-xl bg-red-100 text-red-700 px-4 py-3">
            {errorMessage}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none"
          />

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </div>
      </div>
    </main>
  );
}
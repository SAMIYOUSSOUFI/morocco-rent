"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

// ── helpers ──────────────────────────────────────────────
const sanitize = (str: string) => str.replace(/[<>"'`]/g, "").trim();

const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validatePassword = (pw: string) => {
  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(pw)) return "Password must contain an uppercase letter.";
  if (!/[0-9]/.test(pw)) return "Password must contain a number.";
  return null;
};

const validateName = (name: string) => {
  if (name.trim().length < 2) return "Must be at least 2 characters.";
  if (/[^a-zA-ZÀ-ÿ\s'-]/.test(name)) return "Invalid characters in name.";
  return null;
};

// ── password strength ─────────────────────────────────────
const getStrength = (pw: string) => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
};

const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e", "#16a34a"];

// ── component ─────────────────────────────────────────────
export default function SignupPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [showPw, setShowPw]       = useState(false);

  const [loading, setLoading]         = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [message, setMessage]         = useState("");
  const [error, setError]             = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const strength = getStrength(password);

  // ── field-level validation ────────────────────────────
  const validateAll = () => {
    const errors: Record<string, string> = {};

    const fnErr = validateName(firstName);
    if (fnErr) errors.firstName = fnErr;

    const lnErr = validateName(lastName);
    if (lnErr) errors.lastName = lnErr;

    if (!validateEmail(email)) errors.email = "Enter a valid email address.";

    const pwErr = validatePassword(password);
    if (pwErr) errors.password = pwErr;

    if (password !== confirm) errors.confirm = "Passwords do not match.";

    return errors;
  };

  // ── Google OAuth ──────────────────────────────────────
  const handleGoogle = async () => {
    setGoogleLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setError(error.message);
      setGoogleLoading(false);
    }
    // on success, Supabase redirects automatically
  };

  // ── email signup ──────────────────────────────────────
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const errors = validateAll();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    setLoading(true);

    const fullName = `${sanitize(firstName)} ${sanitize(lastName)}`;

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: sanitize(email).toLowerCase(),
      password,
      options: { data: { full_name: fullName } },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    const user = data.user;
    if (user) {
      await supabase.from("profiles").upsert({
        id: user.id,
        full_name: fullName,
        role: "user",
        host_status: "none",
        is_host: false,
      });
    }

    setLoading(false);
    setMessage("Account created! Redirecting to login…");
    setFirstName(""); setLastName(""); setEmail(""); setPassword(""); setConfirm("");

    setTimeout(() => router.push("/login"), 1400);
  };

  // ── UI helpers ────────────────────────────────────────
  const Field = ({
    label, id, type = "text", value, onChange, placeholder, error: err, minLength,
  }: {
    label: string; id: string; type?: string; value: string;
    onChange: (v: string) => void; placeholder: string;
    error?: string; minLength?: number;
  }) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        minLength={minLength}
        required
        autoComplete={id}
        className={`w-full rounded-xl border px-4 py-3.5 text-slate-900 outline-none transition
          placeholder:text-gray-400
          ${err ? "border-red-400 bg-red-50 focus:border-red-500" : "border-gray-300 bg-white focus:border-slate-800"}
        `}
      />
      {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f4f2ee] px-4 py-8 text-slate-900">
      <div className="mx-auto flex min-h-[90vh] max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

          {/* ── Left panel ── */}
          <div
            className="hidden min-h-[640px] bg-cover bg-center md:block"
            style={{ backgroundImage: "url('/moroccan-campus-bg.png')" }}
          >
            <div className="flex h-full flex-col justify-between bg-gradient-to-b from-black/40 to-black/60 p-10 text-white">
              <a href="/">
                <img src="/logo.png" alt="Maskan Student" className="h-16 w-auto" />
              </a>
              <div>
                <h1 className="mb-3 text-5xl font-bold leading-tight">Join Maskan Student</h1>
                <p className="text-lg text-white/85">
                  Find housing or become a host — Morocco's student platform.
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

            <h1 className="mb-1 text-3xl font-bold text-slate-900">Create account</h1>
            <p className="mb-6 text-sm text-gray-500">Sign up with email or continue with Google.</p>

            {/* messages */}
            {message && (
              <div className="mb-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-800 border border-green-200">
                ✅ {message}
              </div>
            )}
            {error && (
              <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 border border-red-200">
                ⚠️ {error}
              </div>
            )}

            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogle}
              disabled={googleLoading || loading}
              className="mb-5 flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-gray-50 disabled:opacity-60"
            >
              {googleLoading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-400 border-t-slate-800" />
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )}
              {googleLoading ? "Redirecting…" : "Continue with Google"}
            </button>

            {/* divider */}
            <div className="mb-5 flex items-center gap-3 text-xs text-gray-400">
              <div className="h-px flex-1 bg-gray-200" />
              OR
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* form */}
            <form onSubmit={handleSignup} className="space-y-4" noValidate>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="First name" id="firstName" value={firstName}
                  onChange={setFirstName} placeholder="First name"
                  error={fieldErrors.firstName} />
                <Field label="Last name" id="lastName" value={lastName}
                  onChange={setLastName} placeholder="Last name"
                  error={fieldErrors.lastName} />
              </div>

              <Field label="Email address" id="email" type="email" value={email}
                onChange={setEmail} placeholder="you@example.com"
                error={fieldErrors.email} />

              {/* password with toggle + strength */}
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 chars, 1 uppercase, 1 number"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className={`w-full rounded-xl border px-4 py-3.5 pr-12 text-slate-900 outline-none transition
                      placeholder:text-gray-400
                      ${fieldErrors.password ? "border-red-400 bg-red-50" : "border-gray-300 bg-white focus:border-slate-800"}
                    `}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-700"
                    tabIndex={-1}
                  >
                    {showPw ? "🙈" : "👁️"}
                  </button>
                </div>
                {/* strength bar */}
                {password && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((i) => (
                        <div key={i} className="h-1 flex-1 rounded-full transition-all"
                          style={{ background: i <= strength ? strengthColor[strength] : "#e5e7eb" }} />
                      ))}
                    </div>
                    <p className="mt-1 text-xs font-medium" style={{ color: strengthColor[strength] }}>
                      {strengthLabel[strength]}
                    </p>
                  </div>
                )}
                {fieldErrors.password && <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>}
              </div>

              <Field label="Confirm password" id="confirm" type="password" value={confirm}
                onChange={setConfirm} placeholder="Confirm your password"
                error={fieldErrors.confirm} minLength={8} />

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60"
              >
                {loading && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}
                {loading ? "Creating account…" : "Sign up"}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <a href="/login" className="font-semibold text-slate-900 underline underline-offset-2">
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

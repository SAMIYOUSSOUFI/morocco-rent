"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function BecomeHostPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<
    "success" | "error" | "info"
  >("info");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const checkHostStatus = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, phone, host_status, is_host, role")
        .eq("id", user.id)
        .single();

      if (profile?.full_name) setFullName(profile.full_name);
      if (profile?.phone) setPhone(profile.phone);

      if (
        profile?.host_status === "verified" ||
        profile?.is_host === true ||
        profile?.role === "host"
      ) {
        setMessageType("success");
        setMessage("Your host account is already verified.");

        setTimeout(() => {
          router.push("/host");
        }, 1500);
      }

      setLoading(false);
    };

    checkHostStatus();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName || !phone || !city || !address) {
      setMessageType("error");
      setMessage("Please fill all fields.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase.from("host_requests").insert({
  user_id: user.id,
  full_name: fullName,
  phone,
  city,
  address,
  document_type: "Not required",
  document_number: "Not required",
  document_url: "Not required",
  selfie_url: "Not required",
  status: "pending",
    });

    if (error) {
      setMessageType("error");
      setMessage(error.message);
      setSubmitting(false);
      return;
    }

    setMessageType("success");
    setMessage("Request submitted successfully.");

    setSubmitting(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Loading...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-12 text-slate-900">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">
            Become a Host
          </h1>

          <p className="text-gray-700 mt-3 text-lg">
            Submit your information to become a verified host on Maskan Student.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 space-y-6"
        >
          {message && (
            <div
              className={`rounded-xl px-4 py-3 font-medium ${
                messageType === "success"
                  ? "bg-green-100 text-green-800"
                  : messageType === "error"
                  ? "bg-red-100 text-red-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {message}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold mb-2 text-slate-900">
                Full name
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white text-slate-900 placeholder:text-gray-500 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2 text-slate-900">
                Phone number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06XXXXXXXX"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white text-slate-900 placeholder:text-gray-500 outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-slate-900">
              City
            </label>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white text-slate-900 outline-none focus:border-slate-900"
            >
              <option value="">Choose city</option>
              <option value="Tetouan">Tetouan</option>
              <option value="Tangier">Tangier</option>
              <option value="Martil">Martil</option>
              <option value="Mdiq">Mdiq</option>
              <option value="Fnideq">Fnideq</option>
              <option value="Rabat">Rabat</option>
              <option value="Casablanca">Casablanca</option>
              <option value="Marrakech">Marrakech</option>
              <option value="Fes">Fes</option>
              <option value="Agadir">Agadir</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-slate-900">
              Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, area, city..."
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white text-slate-900 placeholder:text-gray-500 outline-none resize-none focus:border-slate-900"
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="bg-slate-950 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit request"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="border border-gray-300 bg-white text-slate-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

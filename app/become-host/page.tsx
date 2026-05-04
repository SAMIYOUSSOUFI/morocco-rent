"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function BecomeHostPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info">(
    "info"
  );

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

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("full_name, phone, host_status, is_host, role")
        .eq("id", user.id)
        .single();

      if (error) {
        setLoading(false);
        return;
      }

      if (profile?.full_name) setFullName(profile.full_name);
      if (profile?.phone) setPhone(profile.phone);

      if (
        profile?.host_status === "verified" ||
        profile?.is_host === true ||
        profile?.role === "host"
      ) {
        setMessageType("success");
        setMessage("Your host account is already verified. Redirecting...");
        setLoading(false);

        setTimeout(() => {
          router.push("/host");
        }, 1500);

        return;
      }

      const { data: request } = await supabase
        .from("host_requests")
        .select("status")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (request?.status === "pending") {
        setMessageType("info");
        setMessage("Your request is pending. Please wait for admin approval.");
      }

      if (request?.status === "rejected") {
        setMessageType("error");
        setMessage("Your previous request was rejected. You can submit again.");
      }

      setLoading(false);
    };

    checkHostStatus();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName || !phone || !city || !address) {
      setMessageType("error");
      setMessage("Please fill all required fields.");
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
      document_number: null,
      document_url: null,
      selfie_url: null,
      status: "pending",
    });

    if (error) {
      setMessageType("error");
      setMessage(error.message);
      setSubmitting(false);
      return;
    }

    setMessageType("success");
    setMessage("Your request has been submitted. Wait for admin approval.");
    setSubmitting(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Become a Host</h1>
          <p className="text-gray-600 mt-3">
            Submit your information so we can review your request and activate
            your host account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow p-8 space-y-6"
        >
          {message && (
            <div
              className={`rounded-xl px-4 py-3 font-medium ${
                messageType === "success"
                  ? "bg-green-100 text-green-700"
                  : messageType === "error"
                  ? "bg-red-100 text-red-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {message}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold mb-2">Full name</label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Phone number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2">City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-slate-900"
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
            <label className="block font-semibold mb-2">Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, area, city..."
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-slate-900 resize-none"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="bg-slate-950 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit request"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

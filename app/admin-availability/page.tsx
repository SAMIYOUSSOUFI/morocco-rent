"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Property = {
  id: number;
  title: string;
  city: string;
};

type Availability = {
  id: number;
  property_id: number;
  blocked_date: string;
  created_at: string;
};

export default function AdminAvailabilityPage() {
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [blockedDates, setBlockedDates] = useState<Availability[]>([]);
  const [propertyId, setPropertyId] = useState("");
  const [blockedDate, setBlockedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadData = async () => {
    setLoading(true);
    setErrorMessage("");

    const [propertiesRes, availabilityRes] = await Promise.all([
      supabase.from("properties").select("id,title,city").order("created_at", { ascending: false }),
      supabase.from("availability").select("*").order("blocked_date", { ascending: true }),
    ]);

    if (propertiesRes.error) {
      setErrorMessage(propertiesRes.error.message);
      setLoading(false);
      return;
    }

    if (availabilityRes.error) {
      setErrorMessage(availabilityRes.error.message);
      setLoading(false);
      return;
    }

    setProperties(propertiesRes.data || []);
    setBlockedDates(availabilityRes.data || []);
    setLoading(false);
  };

  useEffect(() => {
    const checkAdmin = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (!user || user.email !== adminEmail) {
        router.push("/admin-login");
        return;
      }

      setCheckingAuth(false);
      loadData();
    };

    checkAdmin();
  }, [router]);

  const handleAddBlockedDate = async () => {
    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    if (!propertyId || !blockedDate) {
      setErrorMessage("Please choose a property and date.");
      setSaving(false);
      return;
    }

    const { error } = await supabase.from("availability").insert([
      {
        property_id: Number(propertyId),
        blocked_date: blockedDate,
      },
    ]);

    setSaving(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setSuccessMessage("Blocked date added successfully!");
    setBlockedDate("");
    loadData();
  };

  const handleDeleteBlockedDate = async (id: number) => {
    const confirmed = window.confirm("Delete this blocked date?");
    if (!confirmed) return;

    const { error } = await supabase.from("availability").delete().eq("id", id);

    if (error) {
      alert("Failed to delete blocked date.");
      return;
    }

    setBlockedDates((prev) => prev.filter((item) => item.id !== id));
  };

  const getPropertyName = (id: number) => {
    const property = properties.find((p) => p.id === id);
    return property ? `${property.title} (${property.city})` : `Property #${id}`;
  };

  if (checkingAuth || loading) {
    return (
      <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">Availability Manager</h1>
            <p className="text-gray-600 mt-2">Block unavailable dates for properties</p>
          </div>

          <a
            href="/admin"
            className="border border-gray-300 bg-white px-5 py-3 rounded-xl"
          >
            Back to Admin
          </a>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8 mb-8">
          {successMessage && (
            <div className="mb-4 rounded-xl bg-green-100 text-green-800 px-4 py-3">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mb-4 rounded-xl bg-red-100 text-red-700 px-4 py-3">
              {errorMessage}
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-4">
            <select
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="border rounded-xl p-3 outline-none"
            >
              <option value="">Choose property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} - {property.city}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={blockedDate}
              onChange={(e) => setBlockedDate(e.target.value)}
              className="border rounded-xl p-3 outline-none"
            />

            <button
              onClick={handleAddBlockedDate}
              disabled={saving}
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
            >
              {saving ? "Saving..." : "Add blocked date"}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-5">Blocked Dates</h2>

          {blockedDates.length === 0 ? (
            <p>No blocked dates found.</p>
          ) : (
            <div className="space-y-4">
              {blockedDates.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border rounded-xl p-4"
                >
                  <div>
                    <p className="font-semibold">{getPropertyName(item.property_id)}</p>
                    <p className="text-gray-600">Blocked date: {item.blocked_date}</p>
                  </div>

                  <button
                    onClick={() => handleDeleteBlockedDate(item.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-xl font-semibold"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { MOROCCO_STUDENT_CITIES } from "@/lib/cities";

export default function BecomeHostPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [documentType, setDocumentType] = useState("National ID");

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentPreview, setDocumentPreview] = useState("");

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      setCurrentUser(user);

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, phone, host_status")
        .eq("id", user.id)
        .single();

      if (profile?.full_name) setFullName(profile.full_name);
      if (profile?.phone) setPhone(profile.phone);

      if (profile?.host_status === "pending") {
        setMessage("You already have a pending host request.");
      }

      if (profile?.host_status === "verified") {
        setMessage("Your host account is already verified.");
      }

      setCheckingAuth(false);
    };

    loadUser();
  }, []);

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setDocumentFile(file);

    if (file) {
      setDocumentPreview(URL.createObjectURL(file));
    } else {
      setDocumentPreview("");
    }
  };

  const uploadFile = async (file: File, folder: string, userId: string) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${userId}/${folder}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("host-documents")
      .upload(fileName, file);

    if (error) {
      throw new Error(error.message);
    }

    const { data } = supabase.storage
      .from("host-documents")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      window.location.href = "/login";
      return;
    }

    if (!fullName || !phone || !city || !address || !documentType) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    if (!documentFile) {
      setErrorMessage("Please upload your document.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setMessage("");

    try {
      const documentUrl = await uploadFile(
        documentFile,
        "document",
        currentUser.id
      );

      const { error: requestError } = await supabase.from("host_requests").insert([
        {
          user_id: currentUser.id,
          full_name: fullName,
          phone,
          city,
          address,
          document_type: documentType,
          document_number: "",
          document_url: documentUrl,
          selfie_url: "",
          status: "pending",
        },
      ]);

      if (requestError) {
        throw new Error(requestError.message);
      }

      setMessage("Host request submitted successfully. Wait for admin approval.");
      setDocumentFile(null);
      setDocumentPreview("");
      setAddress("");
    } catch (error: any) {
      setErrorMessage(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) {
    return (
      <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <h1 className="text-2xl font-bold">Checking access...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Become a Host</h1>
          <p className="text-gray-600">
            Submit your basic information and one document so we can verify your
            host account.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">
          {message && (
            <div className="mb-6 rounded-xl bg-green-100 text-green-800 px-4 py-3 font-medium">
              {message}
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 rounded-xl bg-red-100 text-red-700 px-4 py-3 font-medium">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none bg-white"
                required
              >
                <option value="">Choose city</option>
                {MOROCCO_STUDENT_CITIES.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Document type</label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none bg-white"
                required
              >
                <option value="National ID">National ID</option>
                <option value="Passport">Passport</option>
                <option value="Residence Card">Residence Card</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none h-28 resize-none"
                placeholder="Street, area, city..."
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Upload document
              </label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleDocumentChange}
                className="w-full border rounded-xl p-3 outline-none"
                required
              />
            </div>

            {documentPreview && (
              <div className="md:col-span-2">
                <p className="text-sm font-medium mb-2">Document preview</p>
                <img
                  src={documentPreview}
                  alt="Document preview"
                  className="w-full max-w-md h-56 object-cover rounded-2xl shadow"
                />
              </div>
            )}

            <div className="md:col-span-2 flex gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit request"}
              </button>

              <a
                href="/"
                className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold"
              >
                Cancel
              </a>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
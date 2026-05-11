"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type HostRequest = {
  id: number;
  user_id: string;
  full_name: string;
  phone: string;
  city: string | null;
  address: string | null;
  document_type: string;
  document_number: string | null;
  document_url: string | null;
  selfie_url: string | null;
  status: string;
  created_at: string;
};

export default function AdminHostRequestsPage() {
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loading, setLoading] = useState(true);

  const [requests, setRequests] = useState<HostRequest[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const [processingId, setProcessingId] = useState<number | null>(
    null
  );

  useEffect(() => {
    const checkAdminAndLoad = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (!user || user.email !== adminEmail) {
        router.push("/admin-login");
        return;
      }

      setCheckingAuth(false);

      const { data, error } = await supabase
        .from("host_requests")
        .select("*")
        .eq("status", "pending")
        .order("created_at", { ascending: false });

      if (error) {
        setErrorMessage(error.message);
        setLoading(false);
        return;
      }

      setRequests(data || []);
      setLoading(false);
    };

    checkAdminAndLoad();
  }, [router]);

  const removeRequestFromPage = (requestId: number) => {
    setRequests((prev) =>
      prev.filter((item) => item.id !== requestId)
    );
  };

  const handleApprove = async (request: HostRequest) => {
    const confirmed = window.confirm(
      "Approve this host request?"
    );

    if (!confirmed) return;

    setProcessingId(request.id);

    const { error: requestError } = await supabase
      .from("host_requests")
      .update({
        status: "verified",
      })
      .eq("id", request.id);

    if (requestError) {
      alert(requestError.message);
      setProcessingId(null);
      return;
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        role: "host",
        host_status: "verified",
        is_host: true,
      })
      .eq("id", request.user_id);

    if (profileError) {
      alert(profileError.message);
      setProcessingId(null);
      return;
    }

    removeRequestFromPage(request.id);

    setProcessingId(null);
  };

  const handleReject = async (request: HostRequest) => {
    const confirmed = window.confirm(
      "Reject this host request?"
    );

    if (!confirmed) return;

    setProcessingId(request.id);

    const { error: requestError } = await supabase
      .from("host_requests")
      .update({
        status: "rejected",
      })
      .eq("id", request.id);

    if (requestError) {
      alert(requestError.message);
      setProcessingId(null);
      return;
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        host_status: "rejected",
        is_host: false,
      })
      .eq("id", request.user_id);

    if (profileError) {
      alert(profileError.message);
      setProcessingId(null);
      return;
    }

    removeRequestFromPage(request.id);

    setProcessingId(null);
  };

  if (checkingAuth || loading) {
    return (
      <main className="min-h-screen bg-[#f8f6f2] flex items-center justify-center text-slate-900">
        <h1 className="text-2xl font-bold">
          Loading host requests...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-6 py-10 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Host Verification Requests
            </h1>

            <p className="text-gray-600 mt-2">
              Approve or reject pending host verification
              submissions.
            </p>
          </div>

          <a
            href="/admin"
            className="border border-gray-300 bg-white px-5 py-3 rounded-xl font-semibold text-slate-900 hover:bg-gray-50"
          >
            Back to Admin
          </a>
        </div>

        {errorMessage && (
          <div className="mb-6 rounded-xl bg-red-100 text-red-700 px-4 py-3 font-medium">
            {errorMessage}
          </div>
        )}

        {requests.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 text-slate-900">
            <p className="text-lg font-semibold">
              No pending host requests found.
            </p>

            <p className="text-gray-600 mt-2">
              Approved or rejected requests will not appear
              here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {requests.map((request) => {
              const isProcessing =
                processingId === request.id;

              return (
                <div
                  key={request.id}
                  className="bg-white rounded-2xl shadow p-6 text-slate-900"
                >
                  <div className="grid md:grid-cols-2 gap-4 mb-5">
                    <p>
                      <span className="font-semibold">
                        Request ID:
                      </span>{" "}
                      {request.id}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Status:
                      </span>{" "}
                      {request.status}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Full name:
                      </span>{" "}
                      {request.full_name}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Phone:
                      </span>{" "}
                      {request.phone}
                    </p>

                    <p>
                      <span className="font-semibold">
                        City:
                      </span>{" "}
                      {request.city || "-"}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Address:
                      </span>{" "}
                      {request.address || "-"}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Document type:
                      </span>{" "}
                      {request.document_type}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Submitted:
                      </span>{" "}
                      {new Date(
                        request.created_at
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-6">
                    {request.document_url &&
                      request.document_url !==
                        "Not required" && (
                        <a
                          href={request.document_url}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800"
                        >
                          Open Document
                        </a>
                      )}

                    {request.selfie_url &&
                      request.selfie_url !==
                        "Not required" && (
                        <a
                          href={request.selfie_url}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-slate-700 text-white px-5 py-3 rounded-xl hover:bg-slate-600"
                        >
                          Open Selfie
                        </a>
                      )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() =>
                        handleApprove(request)
                      }
                      disabled={isProcessing}
                      className="bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50"
                    >
                      {isProcessing
                        ? "Processing..."
                        : "Approve"}
                    </button>

                    <button
                      onClick={() =>
                        handleReject(request)
                      }
                      disabled={isProcessing}
                      className="bg-red-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50"
                    >
                      {isProcessing
                        ? "Processing..."
                        : "Reject"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

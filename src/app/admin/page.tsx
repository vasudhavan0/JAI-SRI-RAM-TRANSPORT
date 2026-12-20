"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Database,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Trash2,
} from "lucide-react";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/enquiriesStore";

const SESSION_KEY = "jsr_admin_passcode";

const STATUS_OPTIONS: readonly { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "quoted", label: "Quoted" },
  { value: "completed", label: "Completed" },
];

export default function AdminPage() {
  const [passcode, setPasscode] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [persistentKv, setPersistentKv] = useState<boolean>(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const fetchEnquiries = useCallback(async (code: string) => {
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/enquiries", {
        headers: { "x-admin-passcode": code },
        cache: "no-store",
      });
      if (!res.ok) {
        sessionStorage.removeItem(SESSION_KEY);
        setAuthenticated(false);
        setAuthError("Invalid administration passcode.");
        return;
      }
      const data = (await res.json()) as {
        ok: boolean;
        persistentKv?: boolean;
        enquiries: EnquiryRecord[];
      };
      sessionStorage.setItem(SESSION_KEY, code);
      setPasscode(code);
      setPersistentKv(data.persistentKv ?? false);
      setEnquiries(data.enquiries ?? []);
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to reach server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;

    let cancelled = false;
    fetch("/api/enquiries", {
      headers: { "x-admin-passcode": saved },
      cache: "no-store",
    })
      .then(async (res) => {
        if (cancelled) return;
        if (!res.ok) {
          sessionStorage.removeItem(SESSION_KEY);
          return;
        }
        const data = (await res.json()) as {
          ok: boolean;
          persistentKv?: boolean;
          enquiries: EnquiryRecord[];
        };
        if (cancelled) return;
        setPasscode(saved);
        setPersistentKv(data.persistentKv ?? false);
        setEnquiries(data.enquiries ?? []);
        setAuthenticated(true);
      })
      .catch(() => {
        // Ignore network errors on auto-restore
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetchEnquiries(passcode);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setPasscode("");
    setAuthenticated(false);
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch("/api/enquiries", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filtered =
    statusFilter === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === statusFilter);

  if (!authenticated) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#101820] px-4 py-16 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#222B35] p-6 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Website</span>
          </Link>

          <div className="mt-6 flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-accent" aria-hidden="true" />
            <h1 className="font-heading text-2xl font-bold text-white">
              Administration Handling
            </h1>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Enter your administration passcode to view and manage transport and
            house shifting enquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-medium text-slate-300"
              >
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101820] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none"
              />
            </div>

            {authError ? (
              <p className="text-xs font-medium text-red-300">{authError}</p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Signing in..." : "Open Admin Dashboard"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#101820] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Website</span>
            </Link>
            <h1 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              JAI SRI RAM TRANSPORT — Administration Handling
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchEnquiries(passcode)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#222B35] px-4 py-2 text-xs font-semibold text-white hover:border-accent cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-accent ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#222B35] px-4 py-2 text-xs font-semibold text-slate-300 hover:border-red-400 hover:text-white cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {!persistentKv ? (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-950/30 p-3.5 text-xs text-amber-200">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Running with local/instance storage. To persist enquiries
              permanently across all Vercel serverless cold starts, add{" "}
              <code className="font-mono text-white">KV_REST_API_URL</code> and{" "}
              <code className="font-mono text-white">KV_REST_API_TOKEN</code>{" "}
              (Upstash Redis / Vercel KV) in Vercel Environment Variables.
            </span>
          </div>
        ) : null}

        {/* Summary Metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#222B35] p-4">
            <p className="text-xs text-slate-400">Total Enquiries</p>
            <p className="mt-1 font-heading text-2xl font-bold text-white">
              {enquiries.length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#222B35] p-4">
            <p className="text-xs text-slate-400">New</p>
            <p className="mt-1 font-heading text-2xl font-bold text-accent">
              {enquiries.filter((e) => e.status === "new").length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#222B35] p-4">
            <p className="text-xs text-slate-400">In Progress / Quoted</p>
            <p className="mt-1 font-heading text-2xl font-bold text-white">
              {
                enquiries.filter(
                  (e) => e.status === "in_progress" || e.status === "quoted"
                ).length
              }
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#222B35] p-4">
            <p className="text-xs text-slate-400">Completed</p>
            <p className="mt-1 font-heading text-2xl font-bold text-emerald-400">
              {enquiries.filter((e) => e.status === "completed").length}
            </p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="mt-6 flex flex-wrap gap-2">
          {["all", ...STATUS_OPTIONS.map((s) => s.value)].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                statusFilter === val
                  ? "bg-accent text-white"
                  : "border border-white/15 bg-[#222B35] text-slate-300 hover:text-white"
              }`}
            >
              {val.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Full Enquiry Details List */}
        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#222B35] p-8 text-center text-sm text-slate-300">
              No enquiries recorded yet. New form submissions will appear here
              with full route, cargo, vehicle, and contact details.
            </div>
          ) : (
            filtered.map((item) => {
              const mobileDigits = item.mobile.replace(/[^0-9]/g, "");
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-[#222B35] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#101820] px-2 py-0.5 text-[11px] font-semibold text-accent">
                          {item.id}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(item.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <h2 className="mt-2 font-heading text-lg font-bold text-white">
                        {item.companyName} — {item.contactPerson}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${item.companyName}`}
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(
                            item.id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className="rounded-lg border border-white/15 bg-[#101820] px-3 py-1.5 text-xs font-semibold text-white focus:border-accent focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete enquiry ${item.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#101820] text-slate-300 hover:border-red-400 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <dl className="mt-4 grid gap-3 rounded-xl border border-white/5 bg-[#101820]/70 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <dt className="text-slate-400">Company</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.companyName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Contact Person</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.contactPerson}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Mobile Number</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.mobile}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Email Address</dt>
                      <dd className="mt-0.5 break-all font-medium text-white">
                        {item.email || "Not provided"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Pickup Location</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.pickup}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Delivery Location</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.delivery}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Cargo Type &amp; Load</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.cargoType}
                        {item.loadDetails ? ` (${item.loadDetails})` : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">
                        Vehicle &amp; Frequency
                      </dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {item.vehicleReq} • {item.frequency}
                      </dd>
                    </div>
                  </dl>

                  {item.notes ? (
                    <p className="mt-3 rounded-lg bg-[#101820] px-3.5 py-2.5 text-xs text-slate-300">
                      <span className="font-semibold text-accent">
                        Additional Requirements:
                      </span>{" "}
                      {item.notes}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <a
                      href={`tel:${item.mobile}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101820] px-3 py-1.5 text-xs font-medium text-white hover:border-accent"
                    >
                      <Phone className="h-3.5 w-3.5 text-accent" />
                      <span>Call {item.mobile}</span>
                    </a>
                    {mobileDigits ? (
                      <a
                        href={`https://wa.me/${mobileDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#d95512]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp Reply</span>
                      </a>
                    ) : null}
                    {item.email ? (
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101820] px-3 py-1.5 text-xs font-medium text-white hover:border-accent"
                      >
                        <Mail className="h-3.5 w-3.5 text-accent" />
                        <span>Email Reply</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}

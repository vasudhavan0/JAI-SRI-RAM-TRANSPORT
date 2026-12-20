"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Trash2,
} from "lucide-react";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/enquiriesStore";

const SESSION_KEY = "jsr_admin_auth";
const LOCAL_ENQUIRIES_KEY = "jsr_local_enquiries";

const STATUS_OPTIONS: readonly { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "quoted", label: "Quoted" },
  { value: "completed", label: "Completed" },
];

function mergeWithLocalEnquiries(serverItems: EnquiryRecord[]): EnquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_ENQUIRIES_KEY);
    if (!raw) return serverItems;
    const localItems = JSON.parse(raw) as EnquiryRecord[];
    if (!Array.isArray(localItems)) return serverItems;

    const byId = new Map<string, EnquiryRecord>();
    for (const item of localItems) {
      byId.set(item.id, item);
    }
    for (const item of serverItems) {
      byId.set(item.id, item);
    }
    return Array.from(byId.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  } catch {
    return serverItems;
  }
}

export default function AdminPage() {
  const [username, setUsername] = useState("jaisriramtransport11@gmail.com");
  const [passcode, setPasscode] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const fetchEnquiries = useCallback(async (user: string, code: string) => {
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/enquiries", {
        headers: {
          "x-admin-username": user,
          "x-admin-passcode": code,
        },
        cache: "no-store",
      });
      if (!res.ok) {
        sessionStorage.removeItem(SESSION_KEY);
        setAuthenticated(false);
        setAuthError("Invalid username or passcode.");
        return;
      }
      const data = (await res.json()) as {
        ok: boolean;
        enquiries: EnquiryRecord[];
      };
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ username: user, passcode: code })
      );
      setUsername(user);
      setPasscode(code);
      setEnquiries(mergeWithLocalEnquiries(data.enquiries ?? []));
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to reach server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedRaw = sessionStorage.getItem(SESSION_KEY);
    if (!savedRaw) return;

    let parsed: { username?: string; passcode?: string } | null = null;
    try {
      parsed = JSON.parse(savedRaw) as { username?: string; passcode?: string };
    } catch {
      return;
    }
    if (!parsed?.username || !parsed?.passcode) return;

    let cancelled = false;
    const savedUser = parsed.username;
    const savedCode = parsed.passcode;

    fetch("/api/enquiries", {
      headers: {
        "x-admin-username": savedUser,
        "x-admin-passcode": savedCode,
      },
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
          enquiries: EnquiryRecord[];
        };
        if (cancelled) return;
        setUsername(savedUser);
        setPasscode(savedCode);
        setEnquiries(mergeWithLocalEnquiries(data.enquiries ?? []));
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
    await fetchEnquiries(username.trim(), passcode);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setPasscode("");
    setAuthenticated(false);
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    try {
      const raw = window.localStorage.getItem(LOCAL_ENQUIRIES_KEY);
      if (raw) {
        const local = JSON.parse(raw) as EnquiryRecord[];
        window.localStorage.setItem(
          LOCAL_ENQUIRIES_KEY,
          JSON.stringify(
            local.map((item) => (item.id === id ? { ...item, status } : item))
          )
        );
      }
    } catch {
      // Ignore localStorage update error
    }

    await fetch("/api/enquiries", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-username": username,
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({ id, status }),
    });
  };

  const handleDelete = async (id: string) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
    try {
      const raw = window.localStorage.getItem(LOCAL_ENQUIRIES_KEY);
      if (raw) {
        const local = JSON.parse(raw) as EnquiryRecord[];
        window.localStorage.setItem(
          LOCAL_ENQUIRIES_KEY,
          JSON.stringify(local.filter((item) => item.id !== id))
        );
      }
    } catch {
      // Ignore localStorage update error
    }

    await fetch("/api/enquiries", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-admin-username": username,
        "x-admin-passcode": passcode,
      },
      body: JSON.stringify({ id }),
    });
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
              Administration Login
            </h1>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Sign in with your administration username and password to view the
            enquiry table.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-medium text-slate-300"
              >
                Username (Email)
              </label>
              <input
                id="admin-username"
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="jaisriramtransport11@gmail.com"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101820] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-medium text-slate-300"
              >
                Password
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter password"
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
              {loading ? "Signing in..." : "Sign In to Admin Table"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#101820] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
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
              JAI SRI RAM TRANSPORT — Enquiries Table
            </h1>
            <p className="mt-1 text-xs text-slate-400">Signed in as {username}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchEnquiries(username, passcode)}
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

        {/* Enquiries Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#222B35]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-300">
              No enquiries recorded yet. Submit the quotation form on the
              homepage to see entries here.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-[#101820] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3.5">ID / Date</th>
                    <th className="px-4 py-3.5">Company &amp; Contact</th>
                    <th className="px-4 py-3.5">Mobile / Email</th>
                    <th className="px-4 py-3.5">Pickup → Delivery</th>
                    <th className="px-4 py-3.5">Cargo &amp; Load</th>
                    <th className="px-4 py-3.5">Vehicle &amp; Frequency</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filtered.map((item) => {
                    const mobileDigits = item.mobile.replace(/[^0-9]/g, "");
                    return (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-[#101820]/50"
                      >
                        <td className="px-4 py-3.5 align-top whitespace-nowrap">
                          <span className="inline-block rounded bg-[#101820] px-2 py-0.5 font-semibold text-accent">
                            {item.id}
                          </span>
                          <div className="mt-1 text-[11px] text-slate-400">
                            {new Date(item.createdAt).toLocaleString()}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-semibold text-white">
                            {item.companyName}
                          </div>
                          <div className="mt-0.5 text-slate-300">
                            {item.contactPerson}
                          </div>
                          {item.notes ? (
                            <div className="mt-1 max-w-[200px] text-[11px] text-slate-400">
                              Note: {item.notes}
                            </div>
                          ) : null}
                        </td>
                        <td className="px-4 py-3.5 align-top whitespace-nowrap">
                          <div className="font-medium text-white">
                            {item.mobile}
                          </div>
                          <div className="mt-0.5 text-slate-400">
                            {item.email || "—"}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-white">
                            {item.pickup}
                          </div>
                          <div className="mt-0.5 text-accent">
                            → {item.delivery}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-white">
                            {item.cargoType}
                          </div>
                          {item.loadDetails ? (
                            <div className="mt-0.5 text-slate-400">
                              {item.loadDetails}
                            </div>
                          ) : null}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-white">
                            {item.vehicleReq}
                          </div>
                          <div className="mt-0.5 text-slate-400">
                            {item.frequency}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <select
                            aria-label={`Status for ${item.companyName}`}
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(
                                item.id,
                                e.target.value as EnquiryStatus
                              )
                            }
                            className="rounded-lg border border-white/15 bg-[#101820] px-2.5 py-1.5 text-xs font-semibold text-white focus:border-accent focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <a
                              href={`tel:${item.mobile}`}
                              title="Call"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#101820] text-white hover:border-accent"
                            >
                              <Phone className="h-3.5 w-3.5 text-accent" />
                            </a>
                            {mobileDigits ? (
                              <a
                                href={`https://wa.me/${mobileDigits}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="WhatsApp Reply"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white hover:bg-[#d95512]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                              </a>
                            ) : null}
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              title="Delete"
                              aria-label={`Delete enquiry ${item.id}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#101820] text-slate-300 hover:border-red-400 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

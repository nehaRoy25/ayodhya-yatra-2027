"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import type {
  RegistrationStatus,
  YatraRegistration,
} from "@/lib/yatraRegistrations";
import {
  ArrowLeft,
  Check,
  Database,
  Download,
  LayoutGrid,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Table2,
  Trash2,
  Users,
} from "lucide-react";

const STATUS_BADGE_STYLES: Record<RegistrationStatus, string> = {
  New: "bg-amber-100 text-amber-900 border-amber-300",
  Contacted: "bg-sky-100 text-sky-900 border-sky-300",
  Confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Waitlist: "bg-stone-100 text-stone-700 border-stone-300",
};

export default function YatraAdminDashboardPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [storageMode, setStorageMode] = useState<"supabase" | "local">("local");
  const [registrations, setRegistrations] = useState<YatraRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastSynced, setLastSynced] = useState<string>("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | RegistrationStatus>(
    "All"
  );
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedBannerId, setSavedBannerId] = useState<string | null>(null);

  const fetchRegistrations = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const res = await fetch("/api/yatra-registrations", {
          cache: "no-store",
        });
        if (res.status === 401) {
          setAuthorized(false);
          router.replace("/ayodhya-yatra-2027/admin/login");
          return;
        }
        const data = await res.json();
        setRegistrations(data.registrations || []);
        setStorageMode(data.storageMode || "local");
        setAuthorized(true);
        setLastSynced(new Date().toLocaleTimeString());
      } catch {
        // Keep existing state during background auto-sync poll
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [router]
  );

  // Initial session check + data load
  useEffect(() => {
    let mounted = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then(async (res) => {
        if (!mounted) return;
        if (!res.ok) {
          setAuthorized(false);
          router.replace("/ayodhya-yatra-2027/admin/login");
          return;
        }
        const data = await res.json();
        setAdminEmail(data.email || "");
        await fetchRegistrations(false);
      })
      .catch(() => {
        if (mounted) router.replace("/ayodhya-yatra-2027/admin/login");
      });

    return () => {
      mounted = false;
    };
  }, [fetchRegistrations, router]);

  // Automatic live polling (every 4 seconds) + focus sync so every new registration appears automatically
  useEffect(() => {
    if (!authorized) return;

    const interval = setInterval(() => {
      fetchRegistrations(true);
    }, 4000);

    const onFocus = () => fetchRegistrations(true);
    window.addEventListener("focus", onFocus);

    // Optional instant Supabase Realtime listener if public env vars are present
    const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const sbAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    let channelCleanup: (() => void) | undefined;

    if (sbUrl && sbAnon) {
      const sb = createClient(sbUrl, sbAnon);
      const channel = sb
        .channel("yatra-registrations-live")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "yatra_registrations" },
          () => {
            fetchRegistrations(true);
          }
        )
        .subscribe();

      channelCleanup = () => {
        sb.removeChannel(channel);
      };
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      if (channelCleanup) channelCleanup();
    };
  }, [authorized, fetchRegistrations]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/ayodhya-yatra-2027/admin/login");
  };

  const handleUpdate = async (
    id: string,
    updates: { status?: RegistrationStatus; coordinatorNotes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/yatra-registrations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });
      if (res.ok) {
        const data = await res.json();
        setRegistrations((prev) =>
          prev.map((item) => (item.id === id ? data.registration : item))
        );
        setSavedBannerId(id);
        setTimeout(() => setSavedBannerId(null), 1800);
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Remove registration from ${name} (${id})?`)) return;
    const res = await fetch(
      `/api/yatra-registrations?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setRegistrations((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleExportCsv = async () => {
    const res = await fetch("/api/yatra-registrations?format=csv");
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayodhya-yatra-2027-registrations.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (authorized === null || loading) {
    return (
      <main className="min-h-screen bg-[#FAF6EE] flex items-center justify-center p-4">
        <div className="flex items-center gap-2.5 text-sm text-stone-600">
          <Loader2 className="w-5 h-5 animate-spin text-[#7B1113]" />
          <span>Loading Ayodhya Yatra 2027 registrations...</span>
        </div>
      </main>
    );
  }

  if (!authorized) {
    return null;
  }

  const filtered = registrations.filter((item) => {
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      [
        item.id,
        item.fullName,
        item.email,
        item.whatsapp,
        item.cityCountry,
        item.iskconCenter,
        item.preferredTier,
        item.heardFrom,
        item.notes,
        item.coordinatorNotes,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return matchesStatus && matchesSearch;
  });

  const totalDevotees = registrations.reduce(
    (sum, r) => sum + (r.devoteeCount || 1),
    0
  );
  const newCount = registrations.filter((r) => r.status === "New").length;
  const contactedCount = registrations.filter(
    (r) => r.status === "Contacted" || r.status === "Confirmed"
  ).length;

  const buildWhatsappUrl = (r: YatraRegistration) => {
    const digits = r.whatsapp.replace(/\D/g, "");
    const message = encodeURIComponent(
      `Hare Krishna ${r.fullName}! Thank you for registering your interest in the Mayapur Institute Ayodhya Yatra (Damodara Month 2027). Reference ID: ${r.id}.`
    );
    return `https://wa.me/${digits}?text=${message}`;
  };

  return (
    <main className="min-h-screen bg-[#FAF6EE] text-stone-900 pb-16">
      {/* Top Bar */}
      <header className="bg-[#6D1416] text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/ayodhya-yatra-2027"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              title="Back to Public Yatra Page"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-amber-50">
                Ayodhya Yatra 2027 · Admin Dashboard
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-amber-100/90 mt-0.5">
                {adminEmail && <span>Signed in as {adminEmail}</span>}
                <span className="inline-flex items-center gap-1.5 bg-white/15 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    Live Auto-Sync{lastSynced ? ` (${lastSynced})` : ""}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 bg-black/20 px-2.5 py-0.5 rounded-full">
                  <Database className="w-3 h-3 text-amber-300" />
                  <span>
                    {storageMode === "supabase"
                      ? "Supabase Connected"
                      : "Local JSON Fallback (Add Supabase env vars)"}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchRegistrations(false)}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-full text-xs font-medium transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Now</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 bg-amber-200 hover:bg-amber-100 text-[#2E1310] px-4 py-2 rounded-full text-xs font-bold transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-black/25 hover:bg-black/40 px-3.5 py-2 rounded-full text-xs font-medium transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 border border-stone-300/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              Total Registrations
            </div>
            <div className="text-3xl font-bold text-[#6D1416] mt-1">
              {registrations.length}
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-stone-300/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-700" />
              <span>Total Participants</span>
            </div>
            <div className="text-3xl font-bold text-stone-900 mt-1">
              {totalDevotees}
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-stone-300/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              New Submissions
            </div>
            <div className="text-3xl font-bold text-amber-700 mt-1">
              {newCount}
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-stone-300/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              Contacted / Confirmed
            </div>
            <div className="text-3xl font-bold text-emerald-700 mt-1">
              {contactedCount}
            </div>
          </div>
        </div>

        {/* Search, Filter & View Switch */}
        <div className="bg-white rounded-xl p-4 border border-stone-300/80 shadow-sm flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, WhatsApp, email, city, temple, notes..."
              className="w-full rounded-lg border border-stone-300 pl-10 pr-4 py-2 text-sm focus:border-[#6D1416] outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(["All", "New", "Contacted", "Confirmed", "Waitlist"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      statusFilter === st
                        ? "bg-[#6D1416] text-white border-[#6D1416]"
                        : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>

            <div className="inline-flex rounded-lg border border-stone-300 p-0.5 bg-stone-50">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  viewMode === "table"
                    ? "bg-white text-[#6D1416] shadow-sm"
                    : "text-stone-600"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>All-in-One Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  viewMode === "cards"
                    ? "bg-white text-[#6D1416] shadow-sm"
                    : "text-stone-600"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Detail Cards</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-stone-300/80 shadow-sm">
            <p className="font-serif text-2xl text-stone-700">
              No participant registrations found.
            </p>
            <p className="text-sm text-stone-500 mt-1">
              Any submission from{" "}
              <Link
                href="/ayodhya-yatra-2027#register-interest"
                className="text-[#6D1416] underline"
              >
                the registration form
              </Link>{" "}
              will appear here automatically.
            </p>
          </div>
        ) : viewMode === "table" ? (
          /* Unified All-Participants Table View */
          <div className="bg-white rounded-xl border border-stone-300/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#FAF6EE] border-b border-stone-300 text-[11px] uppercase tracking-wider text-stone-600">
                    <th className="py-3.5 px-4 font-semibold">Ref &amp; Date</th>
                    <th className="py-3.5 px-4 font-semibold">Participant</th>
                    <th className="py-3.5 px-4 font-semibold">Contact</th>
                    <th className="py-3.5 px-4 font-semibold">
                      Location &amp; Center
                    </th>
                    <th className="py-3.5 px-4 font-semibold">Group &amp; Stay</th>
                    <th className="py-3.5 px-4 font-semibold">Source &amp; Notes</th>
                    <th className="py-3.5 px-4 font-semibold">Status &amp; Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filtered.map((reg) => {
                    const currentNote =
                      editingNotes[reg.id] !== undefined
                        ? editingNotes[reg.id]
                        : reg.coordinatorNotes;
                    return (
                      <tr
                        key={reg.id}
                        className="hover:bg-[#FAF6EE]/60 align-top transition"
                      >
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold text-[#6D1416]">
                            {reg.id}
                          </div>
                          <div className="text-[11px] text-stone-500 mt-0.5">
                            {new Date(reg.createdAt).toLocaleDateString()}
                          </div>
                          <div className="text-[11px] text-stone-400">
                            {new Date(reg.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-stone-900">
                            {reg.fullName}
                          </div>
                          <span
                            className={`inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                              STATUS_BADGE_STYLES[reg.status]
                            }`}
                          >
                            {reg.status}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 space-y-1">
                          <div>
                            <a
                              href={buildWhatsappUrl(reg)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-emerald-800 hover:underline font-medium text-xs"
                            >
                              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{reg.whatsapp}</span>
                            </a>
                          </div>
                          <div>
                            <a
                              href={`mailto:${reg.email}`}
                              className="inline-flex items-center gap-1 text-stone-600 hover:underline text-xs"
                            >
                              <Mail className="w-3.5 h-3.5 shrink-0" />
                              <span>{reg.email}</span>
                            </a>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-xs space-y-1">
                          <div className="font-medium text-stone-800">
                            {reg.cityCountry}
                          </div>
                          {reg.iskconCenter && (
                            <div className="text-stone-500">
                              {reg.iskconCenter}
                            </div>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-xs space-y-1">
                          <div className="font-semibold text-stone-900">
                            {reg.devoteeCount}{" "}
                            {reg.devoteeCount === 1 ? "devotee" : "devotees"}
                          </div>
                          <div className="text-stone-600">
                            {reg.preferredTier}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-xs max-w-[260px] space-y-1.5">
                          <div className="text-stone-500">
                            <strong>Via:</strong> {reg.heardFrom}
                          </div>
                          {reg.notes && (
                            <div className="text-stone-800 bg-amber-50/70 border border-amber-200/70 rounded px-2 py-1">
                              {reg.notes}
                            </div>
                          )}
                          <div className="flex gap-1.5 pt-1">
                            <input
                              type="text"
                              value={currentNote}
                              onChange={(e) =>
                                setEditingNotes({
                                  ...editingNotes,
                                  [reg.id]: e.target.value,
                                })
                              }
                              placeholder="Admin note..."
                              className="w-full rounded border border-stone-300 px-2 py-1 text-[11px] outline-none focus:border-[#6D1416]"
                            />
                            <button
                              type="button"
                              disabled={savingId === reg.id}
                              onClick={() =>
                                handleUpdate(reg.id, {
                                  coordinatorNotes: currentNote,
                                })
                              }
                              className="px-2 py-1 rounded bg-stone-800 hover:bg-[#6D1416] text-white text-[11px] font-medium shrink-0"
                            >
                              {savedBannerId === reg.id ? "✓" : "Save"}
                            </button>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap space-y-2">
                          <select
                            value={reg.status}
                            disabled={savingId === reg.id}
                            onChange={(e) =>
                              handleUpdate(reg.id, {
                                status: e.target.value as RegistrationStatus,
                              })
                            }
                            className="block w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-medium bg-white outline-none focus:border-[#6D1416]"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Waitlist">Waitlist</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDelete(reg.id, reg.fullName)}
                            className="inline-flex items-center gap-1 text-[11px] text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Detail Cards View */
          <div className="space-y-4">
            {filtered.map((reg) => {
              const currentNote =
                editingNotes[reg.id] !== undefined
                  ? editingNotes[reg.id]
                  : reg.coordinatorNotes;
              return (
                <div
                  key={reg.id}
                  className="bg-white rounded-xl p-5 border border-stone-300/80 shadow-sm space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-bold text-lg text-stone-900">
                          {reg.fullName}
                        </h3>
                        <span className="font-mono text-xs bg-[#FAF6EE] border border-stone-300 text-[#6D1416] px-2 py-0.5 rounded">
                          {reg.id}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                            STATUS_BADGE_STYLES[reg.status]
                          }`}
                        >
                          {reg.status}
                        </span>
                        <span className="text-xs font-semibold bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full">
                          {reg.devoteeCount}{" "}
                          {reg.devoteeCount === 1 ? "devotee" : "devotees"}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-600">
                        <span>
                          <strong>City:</strong> {reg.cityCountry}
                        </span>
                        {reg.iskconCenter && (
                          <span>
                            <strong>Center:</strong> {reg.iskconCenter}
                          </span>
                        )}
                        <span>
                          <strong>Stay Pref:</strong> {reg.preferredTier}
                        </span>
                        <span>
                          <strong>Source:</strong> {reg.heardFrom}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                        <a
                          href={buildWhatsappUrl(reg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full font-semibold transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp: {reg.whatsapp}</span>
                        </a>
                        <a
                          href={`mailto:${reg.email}`}
                          className="inline-flex items-center gap-1.5 bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200 px-3 py-1.5 rounded-full font-medium transition"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>{reg.email}</span>
                        </a>
                        <span className="text-stone-400">
                          Submitted: {new Date(reg.createdAt).toLocaleString()}
                        </span>
                      </div>

                      {reg.notes && (
                        <div className="mt-2 bg-amber-50/70 border border-amber-200/60 rounded-lg px-3.5 py-2 text-xs text-stone-700">
                          <strong>Participant Note:</strong> {reg.notes}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                      <select
                        value={reg.status}
                        disabled={savingId === reg.id}
                        onChange={(e) =>
                          handleUpdate(reg.id, {
                            status: e.target.value as RegistrationStatus,
                          })
                        }
                        className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold bg-white focus:border-[#6D1416] outline-none"
                      >
                        <option value="New">Status: New</option>
                        <option value="Contacted">Status: Contacted</option>
                        <option value="Confirmed">Status: Confirmed</option>
                        <option value="Waitlist">Status: Waitlist</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDelete(reg.id, reg.fullName)}
                        className="inline-flex items-center justify-center gap-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={currentNote}
                      onChange={(e) =>
                        setEditingNotes({
                          ...editingNotes,
                          [reg.id]: e.target.value,
                        })
                      }
                      placeholder="Add internal coordinator notes..."
                      className="flex-1 rounded-lg border border-stone-200 px-3.5 py-2 text-xs focus:border-[#6D1416] outline-none"
                    />
                    <button
                      type="button"
                      disabled={savingId === reg.id}
                      onClick={() =>
                        handleUpdate(reg.id, { coordinatorNotes: currentNote })
                      }
                      className="inline-flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-[#6D1416] text-white text-xs font-semibold px-4 py-2 rounded-lg transition shrink-0"
                    >
                      {savedBannerId === reg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <span>Save Note</span>
                      )}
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

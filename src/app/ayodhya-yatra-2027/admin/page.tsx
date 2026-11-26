"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type {
  RegistrationStatus,
  YatraRegistration,
} from "@/lib/yatraRegistrations";
import {
  ArrowLeft,
  Check,
  Download,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";

const STATUS_BADGE_STYLES: Record<RegistrationStatus, string> = {
  New: "bg-amber-100 text-amber-900 border-amber-300",
  Contacted: "bg-sky-100 text-sky-900 border-sky-300",
  Confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Waitlist: "bg-stone-100 text-stone-700 border-stone-300",
};

export default function YatraAdminPage() {
  const [passcodeInput, setPasscodeInput] = useState("");
  const [activePasscode, setActivePasscode] = useState<string | null>(null);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [registrations, setRegistrations] = useState<YatraRegistration[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | RegistrationStatus>(
    "All"
  );
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedBannerId, setSavedBannerId] = useState<string | null>(null);

  const fetchRegistrations = useCallback(async (code: string) => {
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/yatra-registrations", {
        headers: { "x-admin-passcode": code },
      });
      if (res.status === 401) {
        setAuthError("Incorrect coordinator passcode.");
        setActivePasscode(null);
        sessionStorage.removeItem("yatra_admin_passcode");
        return false;
      }
      const data = await res.json();
      setRegistrations(data.registrations || []);
      setActivePasscode(code);
      sessionStorage.setItem("yatra_admin_passcode", code);
      return true;
    } catch {
      setAuthError("Unable to reach server.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("yatra_admin_passcode");
    if (saved) {
      fetchRegistrations(saved);
    }
  }, [fetchRegistrations]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchRegistrations(passcodeInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem("yatra_admin_passcode");
    setActivePasscode(null);
    setPasscodeInput("");
    setRegistrations([]);
  };

  const handleUpdate = async (
    id: string,
    updates: { status?: RegistrationStatus; coordinatorNotes?: string }
  ) => {
    if (!activePasscode) return;
    setSavingId(id);
    try {
      const res = await fetch("/api/yatra-registrations", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": activePasscode,
        },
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
    if (!activePasscode) return;
    if (!window.confirm(`Remove registration from ${name} (${id})?`)) return;

    const res = await fetch(
      `/api/yatra-registrations?id=${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: { "x-admin-passcode": activePasscode },
      }
    );
    if (res.ok) {
      setRegistrations((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleExportCsv = async () => {
    if (!activePasscode) return;
    const res = await fetch("/api/yatra-registrations?format=csv", {
      headers: { "x-admin-passcode": activePasscode },
    });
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
      `Hare Krishna ${r.fullName}! Thank you for registering your interest in the Mayapur Institute Ayodhya Yatra (Damodara Month 2027). We wanted to reach out with an update regarding your registration (${r.id}).`
    );
    return `https://wa.me/${digits}?text=${message}`;
  };

  if (!activePasscode) {
    return (
      <main className="min-h-screen bg-[#FCF8F2] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-amber-200 overflow-hidden">
          <div className="bg-[#7B1113] text-white px-6 py-7 text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <h1 className="font-serif text-2xl font-bold">
              Ayodhya Yatra 2027 Coordinator Portal
            </h1>
            <p className="text-xs text-amber-100/85">
              Access devotee interest registrations, update follow-ups, and
              export spreadsheets.
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-5">
            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-xl">
                {authError}
              </div>
            )}

            <div>
              <label
                htmlFor="passcode"
                className="block text-sm font-semibold text-stone-800 mb-1.5"
              >
                Coordinator Passcode
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  id="passcode"
                  type="password"
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-sm focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none"
                />
              </div>
              <p className="text-[11px] text-stone-500 mt-1.5">
                Configure via{" "}
                <code className="bg-stone-100 px-1 py-0.5 rounded">
                  YATRA_ADMIN_PASSCODE
                </code>{" "}
                in <code className="bg-stone-100 px-1 py-0.5 rounded">.env.local</code>{" "}
                (default: <code className="bg-stone-100 px-1 py-0.5 rounded">mayapur2027</code>).
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7B1113] hover:bg-[#5E0B0D] text-white font-semibold py-3 rounded-full shadow-md transition text-sm"
            >
              {loading ? "Verifying..." : "Open Registrations Dashboard"}
            </button>

            <div className="text-center pt-1">
              <Link
                href="/ayodhya-yatra-2027"
                className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#7B1113]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Ayodhya Yatra 2027 Page</span>
              </Link>
            </div>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FCF8F2] text-stone-900 pb-16">
      {/* Top Bar */}
      <header className="bg-[#7B1113] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/ayodhya-yatra-2027"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              title="Back to Public Page"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-amber-50">
                Ayodhya Yatra 2027 • Registrations Manager
              </h1>
              <p className="text-xs text-amber-200/90">
                Damodara Month 2027 • Free Interest Submissions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchRegistrations(activePasscode)}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-full text-xs font-medium transition"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-[#2A0708] px-4 py-2 rounded-full text-xs font-bold shadow-sm transition"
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
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              Total Submissions
            </div>
            <div className="text-3xl font-bold text-[#7B1113] mt-1">
              {registrations.length}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-600" />
              <span>Est. Total Devotees</span>
            </div>
            <div className="text-3xl font-bold text-stone-900 mt-1">
              {totalDevotees}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              New / Uncontacted
            </div>
            <div className="text-3xl font-bold text-amber-600 mt-1">
              {newCount}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm">
            <div className="text-xs font-semibold text-stone-500 uppercase">
              Contacted / Confirmed
            </div>
            <div className="text-3xl font-bold text-emerald-700 mt-1">
              {contactedCount}
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl p-4 border border-amber-200/80 shadow-sm flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, WhatsApp, email, city, ISKCON center..."
              className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2 text-sm focus:border-[#7B1113] outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "New", "Contacted", "Confirmed", "Waitlist"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    statusFilter === st
                      ? "bg-[#7B1113] text-white border-[#7B1113]"
                      : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-amber-50"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        {/* Registrations List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-amber-200/80 shadow-sm">
            <p className="font-serif text-xl text-stone-700">
              No registrations match your current filter.
            </p>
            <p className="text-sm text-stone-500 mt-1">
              Devotees who submit the interest form on{" "}
              <Link
                href="/ayodhya-yatra-2027#register-interest"
                className="text-[#7B1113] underline"
              >
                the Ayodhya Yatra page
              </Link>{" "}
              will appear here immediately.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((reg) => {
              const currentNote =
                editingNotes[reg.id] !== undefined
                  ? editingNotes[reg.id]
                  : reg.coordinatorNotes;
              return (
                <div
                  key={reg.id}
                  className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    {/* Left Devotee Details */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-bold text-lg text-stone-900">
                          {reg.fullName}
                        </h3>
                        <span className="font-mono text-xs bg-amber-50 border border-amber-200 text-[#7B1113] px-2 py-0.5 rounded">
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
                          Submitted:{" "}
                          {new Date(reg.createdAt).toLocaleString()}
                        </span>
                      </div>

                      {reg.notes && (
                        <div className="mt-2 bg-amber-50/70 border border-amber-200/60 rounded-xl px-3.5 py-2 text-xs text-stone-700">
                          <strong>Devotee Note:</strong> {reg.notes}
                        </div>
                      )}
                    </div>

                    {/* Right Controls */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                      <select
                        value={reg.status}
                        disabled={savingId === reg.id}
                        onChange={(e) =>
                          handleUpdate(reg.id, {
                            status: e.target.value as RegistrationStatus,
                          })
                        }
                        className="rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold bg-white focus:border-[#7B1113] outline-none"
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

                  {/* Coordinator Notes */}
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
                      placeholder="Add internal coordinator notes (e.g., called on WhatsApp, prefers twin room)..."
                      className="flex-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs focus:border-[#7B1113] outline-none"
                    />
                    <button
                      type="button"
                      disabled={savingId === reg.id}
                      onClick={() =>
                        handleUpdate(reg.id, { coordinatorNotes: currentNote })
                      }
                      className="inline-flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-[#7B1113] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shrink-0"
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

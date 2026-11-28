"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";

export default function YatraAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    fetch("/api/admin/session")
      .then((res) => {
        if (mounted && res.ok) {
          router.replace("/ayodhya-yatra-2027/admin");
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) setCheckingSession(false);
      });
    return () => {
      mounted = false;
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid admin credentials.");
      } else {
        router.replace("/ayodhya-yatra-2027/admin");
      }
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingSession) {
    return (
      <main className="min-h-screen bg-[#FAF6EE] flex items-center justify-center p-4">
        <div className="flex items-center gap-2.5 text-sm text-stone-600">
          <Loader2 className="w-4 h-4 animate-spin text-[#7B1113]" />
          <span>Checking admin session...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF6EE] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-stone-300/80 overflow-hidden">
        <div className="bg-[#6D1416] text-white px-6 py-7 text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-amber-300/30 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-amber-200" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-amber-50">
            Admin Login
          </h1>
          <p className="text-xs text-amber-100/85">
            Mayapur Institute · Ayodhya Yatra 2027 Registrations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-sm px-4 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mayapurinstitute.org"
                className="w-full rounded-xl border border-stone-300 bg-[#FFFDF9] pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-stone-300 bg-[#FFFDF9] pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none"
              />
            </div>
          </div>

          <div className="bg-[#FAF6EE] border border-stone-200 rounded-xl px-3.5 py-2.5 text-[11px] text-stone-600 leading-relaxed">
            Default local login:{" "}
            <code className="font-mono text-stone-800">
              admin@mayapurinstitute.org
            </code>{" "}
            / <code className="font-mono text-stone-800">mayapur2027</code>{" "}
            (configurable via{" "}
            <code className="font-mono">YATRA_ADMIN_EMAIL</code> &amp;{" "}
            <code className="font-mono">YATRA_ADMIN_PASSWORD</code>).
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#6D1416] hover:bg-[#520D0F] disabled:opacity-60 text-white font-semibold py-3 rounded-full shadow-sm transition text-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>

          <div className="text-center pt-1">
            <Link
              href="/ayodhya-yatra-2027"
              className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#6D1416]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Ayodhya Yatra Page</span>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

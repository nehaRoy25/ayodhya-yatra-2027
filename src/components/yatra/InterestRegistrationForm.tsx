"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  HeartHandshake,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";

interface FormState {
  fullName: string;
  whatsapp: string;
  email: string;
  cityCountry: string;
  iskconCenter: string;
  devoteeCount: number;
  preferredTier: string;
  heardFrom: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  whatsapp: "",
  email: "",
  cityCountry: "",
  iskconCenter: "",
  devoteeCount: 1,
  preferredTier: "Flexible / Undecided",
  heardFrom: "ISKCON News Article",
  notes: "",
};

export default function InterestRegistrationForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    fullName: string;
    devoteeCount: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/yatra-registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please check your entries.");
      } else {
        setSubmittedRecord(data.registration);
        setForm(INITIAL_FORM);
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register-interest" className="py-16 lg:py-24 bg-[#FCF8F2]">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-amber-200/80 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-[#7B1113] to-[#96191C] text-white px-6 sm:px-10 py-8">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 text-amber-200 px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>100% Free • Non-Binding Interest Registration</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-50">
              Register Your Interest for Ayodhya Yatra 2027
            </h2>
            <p className="text-sm sm:text-base text-amber-100/90 mt-2 max-w-2xl">
              Planned for <strong>Damodara Month 2027</strong>. Leave your
              contact details below so we can reach out on WhatsApp and email as
              soon as the official dates and itinerary are announced.
            </p>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-10">
            {submittedRecord ? (
              <div className="text-center py-8 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-[#3B0809]">
                    Hare Krishna, {submittedRecord.fullName}!
                  </h3>
                  <p className="text-stone-600 max-w-md mx-auto text-sm sm:text-base">
                    Your free interest registration for{" "}
                    <strong>
                      {submittedRecord.devoteeCount}{" "}
                      {submittedRecord.devoteeCount === 1
                        ? "devotee"
                        : "devotees"}
                    </strong>{" "}
                    in the <strong>Ayodhya Yatra 2027 (Damodara Month)</strong>{" "}
                    has been recorded.
                  </p>
                </div>

                <div className="inline-block bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 text-sm">
                  <span className="text-stone-500">Reference ID: </span>
                  <strong className="text-[#7B1113] font-mono">
                    {submittedRecord.id}
                  </strong>
                </div>

                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  No payment is required at this stage. Our yatra coordinators
                  will contact you once dates, itinerary, and accommodation
                  options are finalized.
                </p>

                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-50 text-sm font-medium transition"
                  >
                    Submit Another Registration
                  </button>
                  <a
                    href="#ahobilam-memories"
                    className="px-5 py-2.5 rounded-full bg-[#7B1113] text-white hover:bg-[#5E0B0D] text-sm font-medium transition"
                  >
                    Back to Ahobilam Photos
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      Full Name (or Initiated Name) *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="e.g., Radhika Devi Dasi / Arjun Sharma"
                      className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      WhatsApp Number (with Country Code) *
                    </label>
                    <div className="relative">
                      <MessageCircle className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3" />
                      <input
                        id="whatsapp"
                        type="tel"
                        required
                        value={form.whatsapp}
                        onChange={(e) =>
                          setForm({ ...form, whatsapp: e.target.value })
                        }
                        placeholder="e.g., +91 98765 43210"
                        className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cityCountry"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      City & Country *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        id="cityCountry"
                        type="text"
                        required
                        value={form.cityCountry}
                        onChange={(e) =>
                          setForm({ ...form, cityCountry: e.target.value })
                        }
                        placeholder="e.g., Kolkata, India / London, UK"
                        className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="iskconCenter"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      ISKCON Temple / Sangha Association{" "}
                      <span className="text-stone-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="iskconCenter"
                      type="text"
                      value={form.iskconCenter}
                      onChange={(e) =>
                        setForm({ ...form, iskconCenter: e.target.value })
                      }
                      placeholder="e.g., ISKCON Mayapur / Chowpatty"
                      className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="devoteeCount"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      Approximate Number of Devotees Joining *
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        id="devoteeCount"
                        type="number"
                        min={1}
                        max={25}
                        required
                        value={form.devoteeCount}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            devoteeCount: Number(e.target.value) || 1,
                          })
                        }
                        className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTier"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      Tentative Accommodation Preference
                    </label>
                    <select
                      id="preferredTier"
                      value={form.preferredTier}
                      onChange={(e) =>
                        setForm({ ...form, preferredTier: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 bg-white focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                    >
                      <option value="Flexible / Undecided">
                        Flexible / Undecided
                      </option>
                      <option value="Simple / Ashram Sharing">
                        Simple / Ashram Sharing
                      </option>
                      <option value="Standard Twin-Sharing Hotel">
                        Standard Twin-Sharing Hotel
                      </option>
                      <option value="Family / Private Room">
                        Family / Private Room
                      </option>
                      <option value="Attending Locally (Own Stay)">
                        Attending Locally (Own Stay)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="heardFrom"
                      className="block text-sm font-semibold text-stone-800 mb-1.5"
                    >
                      How Did You Hear About This Yatra?
                    </label>
                    <select
                      id="heardFrom"
                      value={form.heardFrom}
                      onChange={(e) =>
                        setForm({ ...form, heardFrom: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 bg-white focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                    >
                      <option value="ISKCON News Article">
                        ISKCON News (Ahobilam Yatra Article)
                      </option>
                      <option value="Ahobilam 2026 Pilgrim">
                        Joined Ahobilam Yatra 2026
                      </option>
                      <option value="Mayapur Institute Website">
                        Mayapur Institute Website / Class
                      </option>
                      <option value="WhatsApp / Devotee Friend">
                        WhatsApp / Devotee Friend
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-semibold text-stone-800 mb-1.5"
                  >
                    Questions, Accessibility Needs, or Family Details{" "}
                    <span className="text-stone-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="e.g., Traveling with elderly parents, preferred language, or any questions..."
                    className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200 outline-none transition"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-stone-500">
                    Your details are used solely by the Mayapur Institute Yatra
                    team to share Ayodhya 2027 updates.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#7B1113] to-[#96191C] hover:brightness-110 disabled:opacity-60 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition text-sm sm:text-base shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Free Interest</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, RotateCcw } from "lucide-react";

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

const STAY_OPTIONS = [
  "Flexible / Undecided",
  "Simple / Ashram Sharing",
  "Standard Twin-Sharing Hotel",
  "Family / Private Room",
  "Attending Locally (Own Stay)",
];

const SOURCE_OPTIONS = [
  {
    value: "ISKCON News Article",
    label: "ISKCON News (Ahobilam Yatra 2026 Article)",
  },
  {
    value: "Ahobilam 2026 Pilgrim",
    label: "Joined Ahobilam Yatra 2026",
  },
  {
    value: "Mayapur Institute Website",
    label: "Mayapur Institute Website / Class",
  },
  {
    value: "WhatsApp / Devotee Friend",
    label: "WhatsApp / Devotee Friend",
  },
  {
    value: "Other",
    label: "Other",
  },
];

export default function InterestRegistrationForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [customGroupMode, setCustomGroupMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    fullName: string;
    devoteeCount: number;
  } | null>(null);

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setCustomGroupMode(false);
    setError("");
  };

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
        setError(data.error || "Please check the required questions below.");
      } else {
        setSubmittedRecord(data.registration);
        handleReset();
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register-interest" className="py-16 lg:py-24 bg-[#F3EDE2]">
      <div className="max-w-2xl mx-auto px-4">
        {/* Google Form-style Header Card */}
        <div className="bg-white rounded-xl border border-stone-300 shadow-sm overflow-hidden mb-4">
          <div className="h-2.5 bg-[#7B1113]" />
          <div className="p-6 sm:p-8 space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2E1310] leading-tight">
              Ayodhya Yatra 2027 — Interest Registration
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              Planned for <strong>Damodara Month (Kartik) 2027</strong>. This
              registration is <strong>100% free</strong> and helps Mayapur
              Institute understand how many devotees are interested before
              dates, itinerary, and stay arrangements are finalized.
            </p>
            <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-xs">
              <span className="text-red-700 font-medium">
                * Indicates required question
              </span>
              <span className="text-stone-500">Saved securely via Supabase</span>
            </div>
          </div>
        </div>

        {submittedRecord ? (
          <div className="bg-white rounded-xl border border-stone-300 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-[#2E1310]">
                  Your response has been recorded.
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Hare Krishna, <strong>{submittedRecord.fullName}</strong>! We
                  have noted your free interest for{" "}
                  <strong>
                    {submittedRecord.devoteeCount}{" "}
                    {submittedRecord.devoteeCount === 1
                      ? "devotee"
                      : "devotees"}
                  </strong>{" "}
                  for Ayodhya Yatra (Damodara Month 2027).
                </p>
                <div className="inline-block bg-[#FAF6EE] border border-stone-300 rounded-lg px-3.5 py-2 text-xs">
                  Reference ID:{" "}
                  <strong className="font-mono text-[#7B1113]">
                    {submittedRecord.id}
                  </strong>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="text-[#7B1113] hover:underline font-medium"
              >
                Submit another response
              </button>
              <a
                href="#ahobilam-memories"
                className="text-stone-600 hover:underline"
              >
                Return to Ahobilam 2026 photos
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-800 px-5 py-3.5 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Q1: Full Name */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="fullName"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-4"
              >
                Full Name (or Initiated Name){" "}
                <span className="text-red-700">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) =>
                  setForm({ ...form, fullName: e.target.value })
                }
                placeholder="Your answer"
                className="w-full sm:w-4/5 border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition"
              />
            </div>

            {/* Q2: WhatsApp Number */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="whatsapp"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-1"
              >
                WhatsApp Number (with Country Code){" "}
                <span className="text-red-700">*</span>
              </label>
              <p className="text-xs text-stone-500 mb-4">
                Example: +91 98765 43210 or +44 7700 900077
              </p>
              <input
                id="whatsapp"
                type="tel"
                required
                value={form.whatsapp}
                onChange={(e) =>
                  setForm({ ...form, whatsapp: e.target.value })
                }
                placeholder="Your answer"
                className="w-full sm:w-4/5 border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition"
              />
            </div>

            {/* Q3: Email Address */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="email"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-4"
              >
                Email Address <span className="text-red-700">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your answer"
                className="w-full sm:w-4/5 border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition"
              />
            </div>

            {/* Q4: City & Country */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="cityCountry"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-1"
              >
                City &amp; Country <span className="text-red-700">*</span>
              </label>
              <p className="text-xs text-stone-500 mb-4">
                Helps us understand where devotees will be travelling from
              </p>
              <input
                id="cityCountry"
                type="text"
                required
                value={form.cityCountry}
                onChange={(e) =>
                  setForm({ ...form, cityCountry: e.target.value })
                }
                placeholder="Your answer"
                className="w-full sm:w-4/5 border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition"
              />
            </div>

            {/* Q5: ISKCON Center */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="iskconCenter"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-4"
              >
                ISKCON Temple / Sangha Association
              </label>
              <input
                id="iskconCenter"
                type="text"
                value={form.iskconCenter}
                onChange={(e) =>
                  setForm({ ...form, iskconCenter: e.target.value })
                }
                placeholder="Your answer (optional)"
                className="w-full sm:w-4/5 border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition"
              />
            </div>

            {/* Q6: Number of Devotees */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <div className="text-sm sm:text-base font-medium text-stone-900 mb-4">
                Approximate Number of Devotees Joining{" "}
                <span className="text-red-700">*</span>
              </div>
              <div className="space-y-2.5">
                {[1, 2, 3, 4].map((count) => (
                  <label
                    key={count}
                    className="flex items-center gap-3 text-sm text-stone-800 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="devoteeCountChoice"
                      checked={!customGroupMode && form.devoteeCount === count}
                      onChange={() => {
                        setCustomGroupMode(false);
                        setForm({ ...form, devoteeCount: count });
                      }}
                      className="w-4 h-4 accent-[#7B1113]"
                    />
                    <span>
                      {count} {count === 1 ? "devotee" : "devotees"}
                    </span>
                  </label>
                ))}
                <label className="flex items-center gap-3 text-sm text-stone-800 cursor-pointer">
                  <input
                    type="radio"
                    name="devoteeCountChoice"
                    checked={customGroupMode || form.devoteeCount >= 5}
                    onChange={() => {
                      setCustomGroupMode(true);
                      if (form.devoteeCount < 5) {
                        setForm({ ...form, devoteeCount: 5 });
                      }
                    }}
                    className="w-4 h-4 accent-[#7B1113]"
                  />
                  <span>5 or more devotees (specify):</span>
                  {(customGroupMode || form.devoteeCount >= 5) && (
                    <input
                      type="number"
                      min={5}
                      max={50}
                      value={form.devoteeCount}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          devoteeCount: Math.max(5, Number(e.target.value) || 5),
                        })
                      }
                      className="w-20 border-b border-stone-400 focus:border-[#7B1113] py-0.5 text-sm text-center outline-none"
                    />
                  )}
                </label>
              </div>
            </div>

            {/* Q7: Accommodation Preference */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <div className="text-sm sm:text-base font-medium text-stone-900 mb-4">
                Tentative Accommodation Preference
              </div>
              <div className="space-y-2.5">
                {STAY_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 text-sm text-stone-800 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="preferredTier"
                      value={option}
                      checked={form.preferredTier === option}
                      onChange={() =>
                        setForm({ ...form, preferredTier: option })
                      }
                      className="w-4 h-4 accent-[#7B1113]"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Q8: Referral Source */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <div className="text-sm sm:text-base font-medium text-stone-900 mb-4">
                How did you hear about this yatra?
              </div>
              <div className="space-y-2.5">
                {SOURCE_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 text-sm text-stone-800 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="heardFrom"
                      value={option.value}
                      checked={form.heardFrom === option.value}
                      onChange={() =>
                        setForm({ ...form, heardFrom: option.value })
                      }
                      className="w-4 h-4 accent-[#7B1113]"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Q9: Paragraph Notes */}
            <div className="bg-white rounded-xl border border-stone-300 focus-within:border-l-4 focus-within:border-l-[#7B1113] shadow-sm p-6 transition-all">
              <label
                htmlFor="notes"
                className="block text-sm sm:text-base font-medium text-stone-900 mb-4"
              >
                Additional details, family/elderly needs, or questions
              </label>
              <textarea
                id="notes"
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Your answer (optional)"
                className="w-full border-b border-stone-300 focus:border-b-2 focus:border-[#7B1113] py-2 text-sm text-stone-900 placeholder:text-stone-400 outline-none bg-transparent transition resize-y"
              />
            </div>

            {/* Google Form Bottom Bar */}
            <div className="pt-2 flex items-center justify-between">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-[#7B1113] hover:bg-[#5E0B0D] disabled:opacity-60 text-white font-semibold px-7 py-2.5 rounded-md shadow-sm transition text-sm"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7B1113] hover:bg-stone-200/70 px-3 py-2 rounded-md transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear form</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

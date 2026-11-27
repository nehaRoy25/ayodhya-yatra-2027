"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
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
    <section id="register-interest" className="py-16 lg:py-24 bg-[#FAF6EE]">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Personal Note from Organizers */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
              Free Interest Registration
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2E1310] leading-tight">
              Let Us Know You&rsquo;d Like to Join Ayodhya 2027
            </h2>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              This form is <strong>100% free</strong> and simply helps us
              understand how many devotees and families are interested in
              travelling to Sri Ayodhya Dham during{" "}
              <strong>Damodara Month 2027</strong>.
            </p>

            <div className="space-y-4 pt-2 border-t border-stone-300/70">
              <h3 className="font-serif text-lg font-bold text-[#2E1310]">
                What happens after you submit?
              </h3>
              <ol className="space-y-3 text-sm text-stone-700">
                <li className="flex gap-3">
                  <span className="font-serif font-bold text-[#7B1113]">1.</span>
                  <span>
                    Your details are saved with our Mayapur Institute yatra
                    coordinators (no payment or deposit is taken now).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif font-bold text-[#7B1113]">2.</span>
                  <span>
                    We use the estimated group count to arrange dharmashalas,
                    prasadam, and local travel cleanly.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif font-bold text-[#7B1113]">3.</span>
                  <span>
                    Once dates and the full itinerary are finalized, we message
                    you personally on WhatsApp and email.
                  </span>
                </li>
              </ol>
            </div>

            <div className="pt-4 border-t border-stone-300/70 space-y-2 text-xs sm:text-sm text-stone-600">
              <div className="font-semibold text-stone-800">
                Questions before submitting?
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                <a
                  href="tel:+919474665658"
                  className="inline-flex items-center gap-1.5 hover:text-[#7B1113]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7B1113]" />
                  <span>+91 94746 65658</span>
                </a>
                <a
                  href="mailto:info@mayapurinstitute.org"
                  className="inline-flex items-center gap-1.5 hover:text-[#7B1113]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7B1113]" />
                  <span>info@mayapurinstitute.org</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Paper */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-300/80 shadow-md p-6 sm:p-9">
            {submittedRecord ? (
              <div className="text-center py-8 space-y-5">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E1310]">
                    Hare Krishna, {submittedRecord.fullName}
                  </h3>
                  <p className="text-stone-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                    Thank you for sharing your interest for{" "}
                    <strong>
                      {submittedRecord.devoteeCount}{" "}
                      {submittedRecord.devoteeCount === 1
                        ? "devotee"
                        : "devotees"}
                    </strong>{" "}
                    in our upcoming{" "}
                    <strong>Ayodhya Yatra (Damodara Month 2027)</strong>.
                  </p>
                </div>

                <div className="inline-block bg-[#FAF6EE] border border-stone-300 rounded-xl px-5 py-3 text-sm">
                  <span className="text-stone-500">Reference ID: </span>
                  <strong className="text-[#7B1113] font-mono">
                    {submittedRecord.id}
                  </strong>
                </div>

                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  Our coordinators will reach out on WhatsApp and email as soon
                  as dates and arrangements are finalized.
                </p>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-50 text-sm font-medium transition"
                  >
                    Register Another Family Member
                  </button>
                  <a
                    href="#ahobilam-memories"
                    className="px-5 py-2.5 rounded-full bg-[#6D1416] text-white hover:bg-[#520D0F] text-sm font-medium transition"
                  >
                    Back to Ahobilam Photos
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Radhika Devi Dasi / Arjun Sharma"
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      WhatsApp Number *
                    </label>
                    <div className="relative">
                      <MessageCircle className="w-4 h-4 text-emerald-700 absolute left-3 top-3" />
                      <input
                        id="whatsapp"
                        type="tel"
                        required
                        value={form.whatsapp}
                        onChange={(e) =>
                          setForm({ ...form, whatsapp: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] pl-9 pr-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cityCountry"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="cityCountry"
                      type="text"
                      required
                      value={form.cityCountry}
                      onChange={(e) =>
                        setForm({ ...form, cityCountry: e.target.value })
                      }
                      placeholder="Kolkata, India / London, UK"
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="iskconCenter"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Temple / Sangha{" "}
                      <span className="text-stone-400 font-normal lowercase">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="iskconCenter"
                      type="text"
                      value={form.iskconCenter}
                      onChange={(e) =>
                        setForm({ ...form, iskconCenter: e.target.value })
                      }
                      placeholder="ISKCON Mayapur / Chowpatty"
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="devoteeCount"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      People Joining (Approx.) *
                    </label>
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
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTier"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Stay Preference
                    </label>
                    <select
                      id="preferredTier"
                      value={form.preferredTier}
                      onChange={(e) =>
                        setForm({ ...form, preferredTier: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      How You Found Us
                    </label>
                    <select
                      id="heardFrom"
                      value={form.heardFrom}
                      onChange={(e) =>
                        setForm({ ...form, heardFrom: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Notes or Questions{" "}
                    <span className="text-stone-400 font-normal lowercase">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Traveling with elders or children, language preferences, or questions..."
                    className="w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#7B1113] focus:ring-2 focus:ring-amber-200/70 outline-none transition"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-stone-500">
                    Free &amp; non-binding · Used only for Ayodhya 2027 updates
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 bg-[#6D1416] hover:bg-[#520D0F] disabled:opacity-60 text-white font-semibold px-7 py-3 rounded-full shadow-sm transition text-sm shrink-0"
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

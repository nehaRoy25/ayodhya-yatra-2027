"use client";

import React from "react";
import { CheckCircle2, FileText, AlertCircle, Coins, Users, HelpCircle } from "lucide-react";

interface RequirementsProps {
  onAskRequirements: () => void;
}

export default function RequirementsSection({ onAskRequirements }: RequirementsProps) {
  return (
    <section id="requirements" className="py-20 bg-white border-b border-amber-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
            Admissions & Eligibility
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            Course Requirements & Guidelines
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            To preserve the sacred brahminical atmosphere and uphold BoEx standards, all prospective students must meet foundational spiritual and academic benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Sadhana Standards */}
          <div className="bg-[#FCF9F2] p-7 rounded-3xl border border-amber-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-200/80 flex items-center justify-center text-amber-900">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-900">1. Sadhana & Principles</h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Applicants must chant a minimum of <strong>16 rounds of the Hare Krishna maha-mantra daily</strong> and strictly follow the <strong>4 regulative principles</strong> (no meat-eating, no illicit sex, no gambling, no intoxication) for at least the preceding 12 months.
            </p>
            <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Steady morning sadhana practice</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Devotional mood & brahminical conduct</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Recommendation & References */}
          <div className="bg-[#FCF9F2] p-7 rounded-3xl border border-amber-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#7B1113] flex items-center justify-center text-amber-200">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-900">2. Official Recommendation</h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every applicant must submit a confidential recommendation letter from an <strong>ISKCON Temple President, Co-director, GBC member, or Senior Devotee</strong> who knows them well and can verify character and service.
            </p>
            <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Submitted online through admissions form</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Certifies active devotional engagement</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Language & Prerequisite Degrees */}
          <div className="bg-[#FCF9F2] p-7 rounded-3xl border border-amber-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-200/80 flex items-center justify-center text-amber-900">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-900">3. Language & Prerequisites</h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Courses are conducted in English (unless dedicated Russian or Hindi tracks are stated). Students must possess sufficient comprehension to read Prabhupada&apos;s purports and actively discuss in workshops.
            </p>
            <ul className="text-xs text-stone-600 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Bhakti Vaibhava requires Bhakti Sastri degree</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span>Bhaktivedanta requires Bhakti Vaibhava degree</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Financial Policy & Need help banner */}
        <div id="financials" className="bg-gradient-to-r from-amber-50 via-amber-100/50 to-amber-50 rounded-3xl p-8 border border-amber-300/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#7B1113] font-bold text-sm">
              <Coins className="w-5 h-5 text-amber-700" />
              <span>Financial Considerations & Non-Profit Ethos</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 max-w-2xl leading-relaxed">
              The service fees received merely cover non-human infrastructure, study material printing, and basic maintenance expenses. Devotees unable to meet contributions may request partial seva scholarships through their home temples.
            </p>
          </div>

          <button
            onClick={onAskRequirements}
            className="shrink-0 bg-[#7B1113] hover:bg-[#5E0B0D] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition shadow-md"
          >
            Ask AI about Eligibility & Grants
          </button>
        </div>
      </div>
    </section>
  );
}

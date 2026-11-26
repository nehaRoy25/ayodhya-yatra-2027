"use client";

import React from "react";
import { BookOpen, GraduationCap, Award, Compass, ArrowRight, Bot, Sparkles, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onOpenChat: () => void;
}

export default function Hero({ onOpenChat }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E8] to-[#F5ECE0] pt-10 pb-16 lg:py-20 border-b border-amber-200/60">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#7B1113_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-[#7B1113]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Ticker / Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-amber-100/90 border border-amber-300 text-amber-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
            <span className="font-semibold text-emerald-800">New Batches Open:</span>
            <span>Bhakti-Sastri, Bhaktivedanta & IDC Courses</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-800" />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-200/50 px-3 py-1 rounded-md inline-block">
                A Project of Sridham Mayapur Development Foundation
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#7B1113] leading-[1.15] tracking-tight">
                Systematic Sastric Education in <span className="text-[#D48B16] underline decoration-amber-300 decoration-wavy decoration-2">Sri Dham Mayapur</span>
              </h1>
            </div>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Immerse yourself in Srila Prabhupada&apos;s sacred books. Study Bhagavad-gita, Srimad-Bhagavatam, and Caitanya-caritamrta under world-renowned Vaishnava scholars with BoEx accredited certification.
            </p>

            {/* Prabhupada Quote Pill */}
            <div className="bg-amber-50/80 border-l-4 border-amber-600 p-4 rounded-r-xl text-left text-xs sm:text-sm text-stone-800 italic shadow-sm">
              <p className="leading-relaxed">
                &ldquo;Anyone who is steady in his determination for the advanced stage of spiritual realization and can equally tolerate the onslaughts of distress and happiness is certainly a person eligible for liberation.&rdquo;
              </p>
              <p className="mt-1 font-semibold text-amber-900 not-italic">
                — His Divine Grace A. C. Bhaktivedanta Swami Prabhupada
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#courses"
                className="bg-[#7B1113] hover:bg-[#5E0B0D] text-white px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>Browse All Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenChat}
                className="bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-500/80 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition flex items-center gap-2"
              >
                <Bot className="w-5 h-5 text-amber-700" />
                <span>Ask AI Admissions Guide</span>
                <Sparkles className="w-4 h-4 text-amber-600" />
              </button>
            </div>

            {/* Feature Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-stone-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>ISKCON BoEx Degrees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Residential & Online</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Holy Dham Parikramas</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-amber-200/80 space-y-6">
              {/* Badge */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#7B1113]">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-stone-900 text-sm">Academic Excellence</h3>
                    <p className="text-xs text-stone-500">Board of Examinations (BOEX)</p>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  Accredited
                </span>
              </div>

              {/* Course Highlights Quick List */}
              <div className="space-y-3">
                <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-100 hover:border-amber-300 transition">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-stone-900 text-sm">Bhakti-Sastri Degree</h4>
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                      Core Sastra
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">
                    Bhagavad-gita, Isopanisad, Nectar of Devotion & Nectar of Instruction.
                  </p>
                </div>

                <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-100 hover:border-amber-300 transition">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-stone-900 text-sm">Bhakti-Vaibhava Degree</h4>
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                      Advanced
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">
                    Deep systematic study of Srimad-Bhagavatam Cantos 1 through 6.
                  </p>
                </div>

                <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-100 hover:border-amber-300 transition">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-stone-900 text-sm">Bhaktivedanta Degree</h4>
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                      Highest Level
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">
                    In-depth study of Srimad-Bhagavatam Cantos 7 through 12.
                  </p>
                </div>
              </div>

              {/* Bot Interaction Callout inside Hero */}
              <div
                onClick={onOpenChat}
                className="cursor-pointer bg-gradient-to-r from-amber-600 to-[#7B1113] p-4 rounded-2xl text-white shadow-md hover:shadow-lg transition group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-amber-200" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-200">Have questions on courses or stay?</p>
                    <p className="text-sm font-bold">Chat with MI AI Bot</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-amber-200/70">
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-serif font-extrabold text-[#7B1113]">24+</span>
            <p className="text-xs sm:text-sm font-medium text-stone-600">Years of Sastric Excellence</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-serif font-extrabold text-[#D48B16]">10,000+</span>
            <p className="text-xs sm:text-sm font-medium text-stone-600">Global Devotee Alumni</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-serif font-extrabold text-[#7B1113]">100%</span>
            <p className="text-xs sm:text-sm font-medium text-stone-600">BoEx Recognized Degrees</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-serif font-extrabold text-[#D48B16]">50+</span>
            <p className="text-xs sm:text-sm font-medium text-stone-600">Countries Represented</p>
          </div>
        </div>
      </div>
    </section>
  );
}

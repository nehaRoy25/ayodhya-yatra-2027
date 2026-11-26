"use client";

import React from "react";
import { Calendar, Sparkles, Camera, ArrowDown, HeartHandshake } from "lucide-react";

export default function YatraHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#2A0708] via-[#4D0B0D] to-[#7B1113] text-white">
      {/* Decorative subtle radial glow */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #F59E0B 0%, transparent 45%), radial-gradient(circle at 80% 70%, #EA580C 0%, transparent 45%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-200 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Welcome ISKCON News Readers • Ahobilam 2026 → Ayodhya 2027</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.15] tracking-tight text-amber-50">
              From the Sacred Hills of{" "}
              <span className="text-amber-300">Ahobilam</span> to{" "}
              <span className="text-amber-300">Sri Ayodhya Dham</span>
            </h1>

            <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed max-w-2xl">
              Relive the unforgettable memories, darshans, and forest sankirtan
              of our <strong>Ahobilam Yatra 2026</strong>—and express your
              free interest to join our next sacred pilgrimage to{" "}
              <strong>Ayodhya Dham during Damodara Month 2027</strong>.
            </p>

            {/* Quick Info Badges */}
            <div className="flex flex-wrap gap-3 pt-1">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-2.5 text-sm">
                <Calendar className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  <strong className="text-white">Damodara Month 2027</strong>{" "}
                  <span className="text-amber-200/80">(Dates TBA)</span>
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-2.5 text-sm">
                <HeartHandshake className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  <strong className="text-white">Free Interest Form</strong>{" "}
                  <span className="text-amber-200/80">• No Payment Now</span>
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#register-interest"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-[#3B0809] font-bold px-6 py-3.5 rounded-full shadow-lg hover:shadow-amber-500/30 hover:brightness-105 transition text-sm sm:text-base"
              >
                <span>Register Interest for Ayodhya 2027</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#ahobilam-memories"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-amber-200/30 text-amber-50 font-semibold px-6 py-3.5 rounded-full transition text-sm sm:text-base"
              >
                <Camera className="w-4 h-4 text-amber-300" />
                <span>Explore 39 Ahobilam Photos</span>
              </a>
            </div>
          </div>

          {/* Right Photo Collage */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl aspect-[4/5]">
                  <img
                    src="/images/ahobilam-2026/ahobilam-17.jpg"
                    alt="Sacred Rajagopuram of Ahobilam"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                    <p className="text-xs font-medium text-amber-200">
                      Lower Ahobilam Gopuram
                    </p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl aspect-[4/3]">
                  <img
                    src="/images/ahobilam-2026/ahobilam-18.jpg"
                    alt="Forest Sankirtan during Ahobilam Yatra 2026"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5">
                    <p className="text-xs font-medium text-amber-200">
                      Nallamala Forest Kirtan
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 pt-6">
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl aspect-[4/3]">
                  <img
                    src="/images/ahobilam-2026/ahobilam-11.jpg"
                    alt="Evening Arati Darshan at Ahobilam"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5">
                    <p className="text-xs font-medium text-amber-200">
                      Evening Arati Darshan
                    </p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl aspect-[4/5]">
                  <img
                    src="/images/ahobilam-2026/ahobilam-25.jpg"
                    alt="Devotees smiling on Ahobilam Yatra 2026"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                    <p className="text-xs font-medium text-amber-200">
                      Vaishnava Sanga & Joy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

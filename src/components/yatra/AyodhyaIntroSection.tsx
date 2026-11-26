"use client";

import React from "react";
import { AYODHYA_HIGHLIGHTS } from "@/data/yatraData";
import { Calendar, Flame, Compass, Clock, Sparkles } from "lucide-react";

export default function AyodhyaIntroSection() {
  const icons = [Flame, Compass, Sparkles, Clock];

  return (
    <section
      id="ayodhya-2027"
      className="py-16 lg:py-24 bg-gradient-to-b from-[#3A090A] via-[#590D0F] to-[#2B0607] text-white relative overflow-hidden"
    >
      {/* Warm Ambient Pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #F59E0B 0%, transparent 45%), radial-gradient(circle at 15% 85%, #EA580C 0%, transparent 40%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        {/* Intro Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 text-amber-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-amber-300" />
            <span>Upcoming Pilgrimage Announcement</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-amber-50 leading-tight">
            Ayodhya Dham Yatra 2027
          </h2>

          <p className="text-lg sm:text-xl text-amber-200 font-medium">
            Planned for <span className="text-amber-300 underline decoration-amber-400/60 underline-offset-4">Damodara Month (Kartik) 2027</span> • October – November 2027
          </p>

          <p className="text-sm sm:text-base text-amber-100/85 leading-relaxed">
            Following the wonderful response and spiritual depth of Ahobilam
            2026, Mayapur Institute is prayerfully planning our next sacred
            journey to <strong>Sri Ayodhya Dham</strong> during the most
            auspicious month of Damodara.{" "}
            <strong className="text-white">
              Exact dates, detailed itinerary, travel, and accommodation
              arrangements will be announced later
            </strong>{" "}
            after we understand how many devotees would like to join.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {AYODHYA_HIGHLIGHTS.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-md border border-amber-200/20 rounded-2xl p-6 hover:bg-white/15 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-400/20 border border-amber-300/30 text-amber-300 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-amber-100">
                  {item.title}
                </h3>
                <div className="text-xs font-semibold text-amber-300 mt-1 mb-2.5">
                  {item.subtitle}
                </div>
                <p className="text-sm text-amber-100/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Callout Banner */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-amber-500/20 via-amber-400/15 to-amber-500/20 border border-amber-300/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-200">
              Help Us Plan for Your Participation
            </h3>
            <p className="text-sm text-amber-100/85 max-w-xl">
              This early interest list is <strong>completely free</strong> and
              helps us estimate group size so we can arrange serene dharmashalas,
              prasadam, and guided parikrama for everyone.
            </p>
          </div>
          <a
            href="#register-interest"
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-[#2B0607] font-bold px-6 py-3.5 rounded-full shadow-lg transition text-sm sm:text-base"
          >
            Join the Interest List →
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { AYODHYA_HIGHLIGHTS } from "@/data/yatraData";
import { ArrowRight } from "lucide-react";

export default function AyodhyaIntroSection() {
  return (
    <section
      id="ayodhya-2027"
      className="py-16 lg:py-24 bg-[#3D1211] text-[#FAF6EE] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Two-column Editorial Opening */}
        <div className="grid lg:grid-cols-12 gap-10 items-end pb-12 border-b border-amber-200/20">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Looking Ahead · Next Pilgrimage
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-amber-50 leading-tight">
              Sri Ayodhya Dham Yatra{" "}
              <span className="italic text-amber-300">2027</span>
            </h2>
            <p className="text-lg text-amber-200/95 font-medium">
              Planned during{" "}
              <span className="underline decoration-amber-400/60 underline-offset-4">
                Damodara Month (Kartik) 2027
              </span>{" "}
              · October – November 2027
            </p>
          </div>

          <div className="lg:col-span-5 text-sm sm:text-base text-amber-100/85 leading-relaxed">
            <p>
              After the warmth and depth of Ahobilam 2026, we are preparing to
              journey together to{" "}
              <strong className="text-white font-semibold">
                Sri Ayodhya Dham
              </strong>{" "}
              during the sacred month of Damodara.{" "}
              <strong className="text-amber-200 font-semibold">
                Exact dates, full itinerary, and stay arrangements will be
                announced later
              </strong>{" "}
              once we understand how many devotees hope to join.
            </p>
          </div>
        </div>

        {/* 4 Numbered Pilgrimage Chapters */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {AYODHYA_HIGHLIGHTS.map((item, idx) => (
            <div key={item.title} className="space-y-2.5">
              <div className="font-serif text-3xl font-bold text-amber-300/90">
                0{idx + 1}
              </div>
              <h3 className="font-serif text-xl font-bold text-amber-50 leading-snug">
                {item.title}
              </h3>
              <div className="text-xs font-medium text-amber-300/90">
                {item.subtitle}
              </div>
              <p className="text-sm text-amber-100/80 leading-relaxed pt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Invitation Strip */}
        <div className="pt-8 border-t border-amber-200/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-amber-100/90 max-w-2xl leading-relaxed">
            Adding your name to the interest list is{" "}
            <strong className="text-white">completely free</strong> and carries
            no obligation—it simply helps our team plan rooms, prasadam, and
            parikrama buses thoughtfully.
          </p>
          <a
            href="#register-interest"
            className="inline-flex items-center justify-center gap-2 shrink-0 bg-amber-200 hover:bg-amber-100 text-[#2E1310] font-semibold px-6 py-3 rounded-full transition text-sm sm:text-base"
          >
            <span>Leave Your Details Below</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

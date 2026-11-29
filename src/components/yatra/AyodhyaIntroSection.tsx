"use client";

import React, { useState } from "react";
import { AYODHYA_HIGHLIGHTS, AYODHYA_PHOTOS } from "@/data/yatraData";
import { ArrowRight, Expand, X } from "lucide-react";

export default function AyodhyaIntroSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof AYODHYA_PHOTOS)[number] | null
  >(null);

  const [nightPhoto, ramLallaPhoto, courtyardPhoto, sunrisePhoto, closeupPhoto] =
    AYODHYA_PHOTOS;

  return (
    <section
      id="ayodhya-2027"
      className="py-16 lg:py-24 bg-[#3D1211] text-[#FAF6EE] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Two-column Editorial Opening */}
        <div className="grid lg:grid-cols-12 gap-10 items-end pb-12 border-b border-amber-200/20">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              <span className="w-7 h-px bg-amber-300/60" />
              <span>Upcoming Pilgrimage Spotlight · 2027</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-amber-50 leading-tight">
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

        {/* Highlighted Ayodhya Dham Photo Showcase */}
        <div className="py-12 border-b border-amber-200/20 space-y-6">
          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            {/* Large Primary Feature Photo */}
            <button
              type="button"
              onClick={() => setSelectedPhoto(nightPhoto)}
              className="lg:col-span-7 group relative text-left rounded-2xl overflow-hidden border border-amber-200/25 bg-[#2A0B0A] shadow-2xl focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={nightPhoto.src}
                  alt={nightPhoto.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                    Damodara Month Mood · Ayodhya Dham
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-amber-100/90 bg-black/45 px-2.5 py-1 rounded-full">
                    <Expand className="w-3 h-3" />
                    View
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-amber-50 mt-1">
                  {nightPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-amber-100/85 mt-1.5 max-w-xl">
                  {nightPhoto.caption}
                </p>
              </div>
            </button>

            {/* Right Companion Darshan & Courtyard Frames */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {[ramLallaPhoto, courtyardPhoto].map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative text-left rounded-2xl overflow-hidden border border-amber-200/25 bg-[#2A0B0A] shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-300"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-end p-4">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-50">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-amber-100/80 mt-0.5 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Crisp Thumbnail Strip for Remaining Glimpses */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {[sunrisePhoto, closeupPhoto].map((thumb) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setSelectedPhoto(thumb)}
                className="group text-left bg-white/5 hover:bg-white/10 border border-amber-200/15 rounded-xl p-3 flex items-center gap-4 transition"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-amber-200/25 shrink-0 bg-[#2A0B0A]">
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-serif text-lg font-bold text-amber-100 group-hover:text-amber-200 transition">
                    {thumb.title}
                  </h4>
                  <p className="text-xs text-amber-100/75 mt-1 line-clamp-2">
                    {thumb.caption}
                  </p>
                </div>
              </button>
            ))}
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

      {/* Lightbox for Ayodhya Preview Photos */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#1C0E0E] rounded-xl overflow-hidden border border-amber-200/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Ayodhya Dham Yatra 2027
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[68vh]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 bg-[#241110]">
              <h3 className="font-serif text-xl font-bold text-amber-100">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-stone-300 mt-1">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

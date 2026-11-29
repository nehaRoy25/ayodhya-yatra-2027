"use client";

import React from "react";
import { ArrowRight, Camera } from "lucide-react";

export default function YatraHero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F1E5] border-b border-stone-300/60">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Letter */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
              <span className="w-8 h-px bg-[#7B1113]/50" />
              <span>Mayapur Institute Yatra · Damodara 2027</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-[#2E1310]">
                Journey to{" "}
                <span className="italic text-[#7B1113]">
                  Sri Ayodhya Dham 2027
                </span>
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-[#6D1416] font-medium">
                Experience the Divine Grace of Lord Sri Ram
              </p>
            </div>

            <div className="space-y-3.5 text-stone-700 text-base sm:text-[17px] leading-relaxed">
              <p>
                Hare Krishna! Join us for a spiritually enriching journey to{" "}
                <strong className="font-semibold text-stone-900">
                  Sri Ayodhya Dham
                </strong>{" "}
                during the auspicious Damodara Month 2027.
              </p>
              <p>
                Explore the sacred birthplace of Lord Sri Ram, visit the
                magnificent Ram Mandir, experience divine kirtans, and immerse
                yourself in the spiritual atmosphere of Ayodhya.
              </p>
            </div>

            {/* Metadata Strip */}
            <div className="py-3 border-y border-stone-300/70 space-y-1.5 text-xs sm:text-sm text-stone-700">
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                <div>
                  <span className="text-stone-500 font-medium">Upcoming:</span>{" "}
                  <strong className="text-[#2E1310]">Damodara Month 2027</strong>
                </div>
                <div>
                  <span className="text-stone-500 font-medium">Status:</span>{" "}
                  <strong className="text-[#2E1310]">
                    Dates &amp; Itinerary To Be Announced
                  </strong>
                </div>
              </div>
              <div>
                <span className="text-stone-500 font-medium">Registration:</span>{" "}
                <strong className="text-[#2E1310]">
                  Free Interest Registration • No Payment Required
                </strong>
              </div>
            </div>

            <p className="text-sm text-stone-600 italic">
              Leave your contact details to receive updates and be among the
              first to know about the yatra!
            </p>

            {/* Human CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#register-interest"
                className="inline-flex items-center gap-2 bg-[#6D1416] hover:bg-[#520D0F] text-amber-50 font-semibold px-6 py-3.5 rounded-full shadow-sm transition text-sm sm:text-base"
              >
                <span>Register Free Interest</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ahobilam-memories"
                className="inline-flex items-center gap-2 text-[#4A0D0E] hover:text-[#7B1113] font-semibold px-3 py-2 text-sm sm:text-base underline underline-offset-4 decoration-stone-400 hover:decoration-[#7B1113] transition"
              >
                <Camera className="w-4 h-4" />
                <span>Ahobilam 2026 Memories</span>
              </a>
            </div>
          </div>

          {/* Right Tactile Printed-Photo Collage — Ayodhya Dham */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            {/* Top Wide Featured Photo */}
            <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:rotate-[0.5deg] transition hover:rotate-0 duration-300">
              <div className="aspect-[16/10] overflow-hidden bg-stone-900">
                <img
                  src="/images/ayodhya-2027/ayodhya-mandir-night.jpg"
                  alt="Sri Ram Mandir illuminated at night in Ayodhya Dham"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="font-serif italic text-xs sm:text-sm text-[#6D1416] font-medium mt-2.5 px-1">
                Sri Ram Mandir illuminated for evening worship in Ayodhya Dham
              </figcaption>
            </figure>

            {/* Bottom Two Companion Frames */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
              <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:-rotate-1 transition hover:rotate-0 duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                  <img
                    src="/images/ayodhya-2027/ayodhya-ram-lalla.jpg"
                    alt="Sacred darshan of Sri Ram Lalla in Ayodhya Dham"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="font-serif italic text-xs sm:text-sm text-[#6D1416] font-medium mt-2.5 px-1">
                  Sacred Darshan of Sri Ram Lalla
                </figcaption>
              </figure>

              <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:rotate-1 transition hover:rotate-0 duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                  <img
                    src="/images/ayodhya-2027/ayodhya-mandir-courtyard.jpg"
                    alt="Grand courtyard of Sri Ram Mandir in Ayodhya Dham"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-serif italic text-xs sm:text-sm text-[#6D1416] font-medium mt-2.5 px-1">
                  Grand Mandir Courtyard &amp; Pilgrims
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

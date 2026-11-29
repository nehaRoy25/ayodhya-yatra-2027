"use client";

import React from "react";
import { ArrowRight, Camera } from "lucide-react";

export default function YatraHero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F1E5] border-b border-stone-300/60">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Letter */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
              <span className="w-8 h-px bg-[#7B1113]/50" />
              <span>Pilgrimage Chronicle &amp; Invitation</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-[#2E1310]">
              From the Hills of{" "}
              <span className="italic text-[#7B1113]">Ahobilam 2026</span> to{" "}
              <span className="italic text-[#7B1113]">Sri Ayodhya Dham</span>
            </h1>

            <div className="space-y-4 text-stone-700 text-base sm:text-[17px] leading-relaxed">
              <p>
                Hare Krishna. If you arrived here from our{" "}
                <strong className="font-semibold text-stone-900">
                  ISKCON News
                </strong>{" "}
                story on the{" "}
                <strong className="font-semibold text-stone-900">
                  Ahobilam Yatra 2026
                </strong>
                , welcome. Below are the candid photographs, forest kirtans, and
                quiet temple moments we carried home from the Nallamala hills.
              </p>
              <p>
                Now, with gratitude, we are preparing our next yatra together:{" "}
                <strong className="font-semibold text-[#6D1416]">
                  Ayodhya Dham during Damodara Month 2027
                </strong>
                . Dates and full arrangements are still being finalized—if your
                heart is drawn to join, leave your contact details below so we
                can reach out first.
              </p>
            </div>

            {/* Subtle Metadata Line */}
            <div className="pt-1 pb-2 border-y border-stone-300/70 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-700">
              <div>
                <span className="text-stone-500">Upcoming:</span>{" "}
                <strong className="text-[#2E1310]">Damodara Month 2027</strong>
              </div>
              <div>
                <span className="text-stone-500">Status:</span>{" "}
                <strong className="text-[#2E1310]">
                  Dates &amp; Itinerary TBA
                </strong>
              </div>
              <div>
                <span className="text-stone-500">Interest Form:</span>{" "}
                <strong className="text-[#2E1310]">Free • No Payment</strong>
              </div>
            </div>

            {/* Human CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#register-interest"
                className="inline-flex items-center gap-2 bg-[#6D1416] hover:bg-[#520D0F] text-amber-50 font-semibold px-6 py-3.5 rounded-full shadow-sm transition text-sm sm:text-base"
              >
                <span>Register Interest for Ayodhya 2027</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ahobilam-memories"
                className="inline-flex items-center gap-2 text-[#4A0D0E] hover:text-[#7B1113] font-semibold px-3 py-2 text-sm sm:text-base underline underline-offset-4 decoration-stone-400 hover:decoration-[#7B1113] transition"
              >
                <Camera className="w-4 h-4" />
                <span>View Ahobilam Photos</span>
              </a>
            </div>
          </div>

          {/* Right Tactile Printed-Photo Collage: Ahobilam 2026 -> Ayodhya 2027 */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
              {/* Left Column: Ahobilam 2026 */}
              <div className="space-y-4 sm:space-y-5">
                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:-rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/5] overflow-hidden bg-stone-200">
                    <img
                      src="/images/ahobilam-2026/ahobilam-17.jpg"
                      alt="Sacred Rajagopuram of Ahobilam"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-stone-700 mt-2.5 px-1">
                    Ahobilam 2026 · Lower Gopuram
                  </figcaption>
                </figure>

                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                    <img
                      src="/images/ahobilam-2026/ahobilam-18.jpg"
                      alt="Forest Sankirtan during Ahobilam Yatra 2026"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-stone-700 mt-2.5 px-1">
                    Ahobilam 2026 · Forest kirtan
                  </figcaption>
                </figure>
              </div>

              {/* Right Column: Upcoming Ayodhya 2027 */}
              <div className="space-y-4 sm:space-y-5 pt-6 sm:pt-10">
                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-amber-300/80 sm:rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/3] overflow-hidden bg-stone-900">
                    <img
                      src="/images/ayodhya-2027/ayodhya-mandir-night.jpg"
                      alt="Sri Ram Mandir illuminated at night in Ayodhya Dham"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-[#6D1416] font-medium mt-2.5 px-1">
                    Ayodhya 2027 · Ram Mandir in Damodara
                  </figcaption>
                </figure>

                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-amber-300/80 sm:-rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/4] overflow-hidden bg-stone-200">
                    <img
                      src="/images/ayodhya-2027/ayodhya-ram-lalla.jpg"
                      alt="Sacred darshan of Sri Ram Lalla in Ayodhya Dham"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-[#6D1416] font-medium mt-2.5 px-1">
                    Ayodhya 2027 · Sri Ram Lalla Darshan
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

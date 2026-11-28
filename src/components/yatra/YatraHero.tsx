"use client";

import React from "react";
import { ArrowDown, ArrowRight, Camera } from "lucide-react";

export default function YatraHero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F1E5] border-b border-stone-300/60">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Chronicle Intro — Recent Trip Front & Center */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
              <span className="w-8 h-px bg-[#7B1113]/50" />
              <span>Recent Yatra Spotlight · Ahobilam 2026</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.06] tracking-tight text-[#2E1310]">
              Ahobilam Yatra <span className="italic text-[#7B1113]">2026</span>:
              Nine Shrines &amp; Forest Sankirtan
            </h1>

            <div className="space-y-4 text-stone-700 text-base sm:text-[17px] leading-relaxed">
              <p>
                Hare Krishna. Welcome to the companion chronicle for our{" "}
                <strong className="font-semibold text-stone-900">
                  ISKCON News
                </strong>{" "}
                article on the{" "}
                <strong className="font-semibold text-stone-900">
                  Mayapur Institute Ahobilam Yatra 2026
                </strong>
                . Across forested boulders, ancient temple courtyards, and
                mountain jeeps, devotees from across the world came together to
                take darshan of Lord Narasimhadeva&rsquo;s nine sacred shrines.
              </p>
              <p>
                Explore the full story,{" "}
                <strong className="font-semibold text-[#2E1310]">
                  39 candid photographs
                </strong>
                , and video memories from Ahobilam below—and if you feel
                inspired to travel with us next, register your free interest for{" "}
                <strong className="font-semibold text-[#6D1416]">
                  Ayodhya Dham during Damodara Month 2027
                </strong>
                .
              </p>
            </div>

            {/* Recent Trip Stats Strip */}
            <div className="pt-2 pb-3 border-y border-stone-300/70 grid grid-cols-3 gap-4 text-xs sm:text-sm text-stone-700">
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#7B1113]">
                  9 Shrines
                </div>
                <div className="text-stone-500">Upper &amp; Lower Ahobilam</div>
              </div>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#7B1113]">
                  39 Photos
                </div>
                <div className="text-stone-500">Candid Yatra Archive</div>
              </div>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#7B1113]">
                  Next: 2027
                </div>
                <div className="text-stone-500">Ayodhya · Damodara</div>
              </div>
            </div>

            {/* CTAs — Recent Trip Primary */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#ahobilam-memories"
                className="inline-flex items-center gap-2 bg-[#6D1416] hover:bg-[#520D0F] text-amber-50 font-semibold px-6 py-3.5 rounded-full shadow-sm transition text-sm sm:text-base"
              >
                <Camera className="w-4 h-4" />
                <span>Explore Ahobilam 2026 Memories</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#register-interest"
                className="inline-flex items-center gap-2 text-[#4A0D0E] hover:text-[#7B1113] font-semibold px-3 py-2 text-sm sm:text-base underline underline-offset-4 decoration-stone-400 hover:decoration-[#7B1113] transition"
              >
                <span>Ayodhya 2027 Interest Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Tactile Printed-Photo Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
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
                    Lower Ahobilam Gopuram at dawn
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
                    Kirtan pause on the Nallamala boulders
                  </figcaption>
                </figure>
              </div>

              <div className="space-y-4 sm:space-y-5 pt-6 sm:pt-10">
                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                    <img
                      src="/images/ahobilam-2026/ahobilam-11.jpg"
                      alt="Evening Arati Darshan at Ahobilam"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-stone-700 mt-2.5 px-1">
                    Evening arati before the garlanded Deities
                  </figcaption>
                </figure>

                <figure className="bg-white p-2 sm:p-2.5 pb-4 rounded-sm shadow-md border border-stone-200/90 sm:-rotate-1 transition hover:rotate-0 duration-300">
                  <div className="aspect-[4/5] overflow-hidden bg-stone-200">
                    <img
                      src="/images/ahobilam-2026/ahobilam-25.jpg"
                      alt="Smiling sannyasi on Ahobilam Yatra 2026"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs sm:text-sm text-stone-700 mt-2.5 px-1">
                    Joyful sanga between the shrines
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

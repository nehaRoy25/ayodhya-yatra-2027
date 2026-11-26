"use client";

import React from "react";
import { Home, Utensils, Compass, Sun, Wifi, Shield } from "lucide-react";

export default function CampusSection() {
  return (
    <section id="campus" className="py-20 bg-[#FAF7F0] border-b border-amber-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
            Life in Sri Dham Mayapur
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            Campus & Accommodation
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Providing a serene, sattvic, and spiritually uplifting living environment so students can completely absorb their consciousness in sastric study.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Visual Showcase with Real Campus Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://farm2.staticflickr.com/1804/43307268842_8963e06a8b_z.jpg"
                alt="Accommodation at Mayapur Institute Campus"
                className="w-full h-80 sm:h-96 object-cover"
                onError={(e) => {
                  // Fallback to high quality spiritual architecture image
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="bg-amber-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                  MI Campus Ashram
                </span>
                <h4 className="text-xl font-serif font-bold mt-1">
                  Taranpur Road Campus, Sri Dham Mayapur
                </h4>
                <p className="text-xs text-amber-200 mt-1">
                  Modern classrooms, Wi-Fi connectivity, quiet gardens, and library.
                </p>
              </div>
            </div>
          </div>

          {/* Details & Facilities */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-stone-900">
                A Sanctified Sanctuary for Serious Students
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Located just a short walk or rickshaw ride from the grand ISKCON Sri Mayapur Chandrodaya Mandir and the monumental Temple of the Vedic Planetarium (TOVP), our campus offers peaceful respite away from tourist crowds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2 text-[#7B1113] font-bold text-sm">
                  <Home className="w-4 h-4 text-amber-600" />
                  <span>Men&apos;s Campus Ashram</span>
                </div>
                <p className="text-xs text-stone-600">
                  AC & Non-AC rooms with attached/shared baths, study desks, and laundry facilities.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2 text-[#7B1113] font-bold text-sm">
                  <Home className="w-4 h-4 text-amber-600" />
                  <span>Matajis & Families</span>
                </div>
                <p className="text-xs text-stone-600">
                  Arranged in nearby comfortable ISKCON devotee guesthouses and private apartments in Mayapur.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2 text-[#7B1113] font-bold text-sm">
                  <Utensils className="w-4 h-4 text-amber-600" />
                  <span>Sattvic Prasadam</span>
                </div>
                <p className="text-xs text-stone-600">
                  Wholesome, nourishing, pure vegetarian Krishna prasadam served 3 times daily.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2 text-[#7B1113] font-bold text-sm">
                  <Compass className="w-4 h-4 text-amber-600" />
                  <span>Holy Parikramas</span>
                </div>
                <p className="text-xs text-stone-600">
                  Weekend guided tours to transcendental pastime places across Navadvipa&apos;s nine islands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

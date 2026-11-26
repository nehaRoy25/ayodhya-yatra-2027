"use client";

import React from "react";
import { Compass, Target, HeartHandshake, BookOpen, ShieldCheck, Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white border-b border-amber-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
            Our Foundation & Purpose
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            About Mayapur Institute
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            The Mayapur Institute, a project of the Sridham Mayapur Development Foundation, is unparalleled in the systematic knowledge and deep understanding of Gaudiya Vaishnava philosophy that it imparts to devotees from around the world.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div id="vision" className="bg-[#FAF6EE] rounded-3xl p-8 border border-amber-200/80 shadow-sm relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-amber-200 flex items-center justify-center text-amber-900 mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#7B1113] mb-3">Our Vision</h3>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              The Mayapur Institute is a leading international centre for education and training in the theistic philosophy, practice, and culture presented in the essential Vedic scriptures taught by Sri Chaitanya Mahaprabhu as transmitted by His Divine Grace A. C. Bhaktivedanta Swami Prabhupada.
            </p>
          </div>

          {/* Mission */}
          <div id="mission" className="bg-[#FAF6EE] rounded-3xl p-8 border border-amber-200/80 shadow-sm relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-[#7B1113] flex items-center justify-center text-amber-200 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#7B1113] mb-3">Our Mission</h3>
            <ul className="text-stone-700 text-sm sm:text-base space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold">•</span>
                <span>To provide an opportunity to humanity to systematically study Srila Prabhupada&apos;s books.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold">•</span>
                <span>To re-establish Sri Dham Mayapur as the foremost international centre for Gaudiya Vaishnava learning.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-700 font-bold">•</span>
                <span>To train exemplary teachers, preachers, and mentors for Lord Caitanya&apos;s worldwide movement.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* History & Core Values */}
        <div id="history" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">
              Rooted in Tradition
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-snug">
              Historically the Center of Scriptural Excellence
            </h3>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Since the divine appearance of Sri Caitanya Mahaprabhu in 1486, Navadvipa Dham has been renowned as the topmost seat of Vedic learning, logic (Nyaya), and devotional realization. Srila Bhaktivinoda Thakura envisioned Mayapur as a world spiritual university where devotees from every country gather to chant the Holy Names and study Vedic truth.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Established in 2000 under the ISKCON Ministry of Education, Mayapur Institute fulfills this prophecy by offering structured degrees in an atmosphere of sacred chanting, loving devotee association, and rigorous scholarship.
            </p>
          </div>

          <div id="distinctives" className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-200/60">
              <BookOpen className="w-6 h-6 text-amber-700 mb-2.5" />
              <h4 className="font-bold text-stone-900 text-sm mb-1">Authentic Sastra</h4>
              <p className="text-xs text-stone-600">
                Direct study of Prabhupada&apos;s purports and classical commentaries of Gaudiya Acaryas.
              </p>
            </div>

            <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-200/60">
              <HeartHandshake className="w-6 h-6 text-[#7B1113] mb-2.5" />
              <h4 className="font-bold text-stone-900 text-sm mb-1">Vaishnava Character</h4>
              <p className="text-xs text-stone-600">
                Emphasis on sadhana, humility, cooperative preaching, and practical application.
              </p>
            </div>

            <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-200/60">
              <ShieldCheck className="w-6 h-6 text-emerald-700 mb-2.5" />
              <h4 className="font-bold text-stone-900 text-sm mb-1">BoEx Certification</h4>
              <p className="text-xs text-stone-600">
                Official accreditation recognized by ISKCON ministries and temples globally.
              </p>
            </div>

            <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-200/60">
              <Sparkles className="w-6 h-6 text-amber-600 mb-2.5" />
              <h4 className="font-bold text-stone-900 text-sm mb-1">Dham Atmosphere</h4>
              <p className="text-xs text-stone-600">
                Immerse in the transcendental energy of Mayapur Chandrodaya Mandir and Navadvipa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

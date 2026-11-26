"use client";

import React from "react";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import { Teacher } from "@/lib/types";

const TEACHERS: Teacher[] = [
  {
    name: "HH Jayadvaita Swami",
    title: "Senior Sannyasi & Sastric Scholar",
    role: "Senior BBT Editor & Faculty",
    image: "https://mayapurinstitute.org/public/teacherimages/0-jayadvaita-swami.jpg",
    description: "Direct disciple of Srila Prabhupada, internationally acclaimed for his profound grasp of Bhagavad-gita and deep dedication to preserving Srila Prabhupada's literary legacy."
  },
  {
    name: "HH Bhakti Vighna Vinasa Narasimha Maharaja",
    title: "Senior Sannyasi & Sastric Facilitator",
    role: "Core Faculty",
    image: "https://mayapurinstitute.org/public/teacherimages/0-bhakti-vighna-vinasa-narasimha-swami.jpg",
    description: "Beloved educator whose devotional humility, gentle presentation, and systematic analysis of Srimad Bhagavatam inspires hundreds of students each year."
  },
  {
    name: "HH Candramauli Swami",
    title: "Senior Sannyasi & Initiating Guru",
    role: "Vaishnava Etiquette & Ministry Mentor",
    image: "https://mayapurinstitute.org/public/teacherimages/0-candramauli-swami.jpg",
    description: "Senior leader who guides devotees in personal application of sastra, devotional discipline, and compassion through hands-on preaching experiences."
  },
  {
    name: "HH Bhakti Caitanya Swami",
    title: "GBC Member & Author",
    role: "Sastric Author & Faculty",
    image: "https://mayapurinstitute.org/public/teacherimages/0-hhbhakticaitanyaswami.jpg",
    description: "Renowned scholar and explorer of holy dhamas, author of extensive books on Vrindavana, Mathura, and the sublime theological pastimes of Sri Sri Radha-Krishna."
  },
  {
    name: "HH Bhanu Swami",
    title: "Senior Sannyasi & Sanskrit Translator",
    role: "Sanskrit & Commentary Specialist",
    image: "https://mayapurinstitute.org/public/teacherimages/6-sm-1.jpg",
    description: "Distinguished translator of classical commentaries by Visvanatha Cakravarti Thakura, Baladeva Vidyabhusana, and Jiva Gosvami on Srimad-Bhagavatam and Bhagavad-gita."
  }
];

export default function TeachersSection() {
  return (
    <section id="teachers" className="py-20 bg-[#FAF7F0] border-b border-amber-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
            Faculty & Guides
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            Learn from Renowned Vaishnava Scholars
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Our courses are guided by initiated disciples of Srila Prabhupada, senior Sannyasis, scholars, and certified VTE educational facilitators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TEACHERS.map((teacher, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/70 flex flex-col group"
            >
              <div className="relative h-60 w-full bg-stone-100 overflow-hidden flex items-center justify-center">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  onError={(e) => {
                    // fallback if image fails
                    const target = e.target as HTMLElement;
                    target.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                    {teacher.role}
                  </p>
                  <h4 className="font-serif font-bold text-sm leading-tight drop-shadow-md">
                    {teacher.name}
                  </h4>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <p className="text-xs text-amber-900 font-medium">{teacher.title}</p>
                <p className="text-xs text-stone-600 leading-relaxed line-clamp-4">
                  {teacher.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

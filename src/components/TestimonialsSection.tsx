"use client";

import React from "react";
import { Quote, Star } from "lucide-react";
import { Testimonial } from "@/lib/types";

const TESTIMONIALS: Testimonial[] = [
  {
    name: "HH Jayapataka Swami",
    designation: "ISKCON Initiating Guru & GBC Member",
    location: "Sri Dham Mayapur",
    course: "Sastric Programs Endorsement",
    quote: "I am deeply impressed and inspired by the quality of learning experiences that many devotees have undergone in taking either the Mayapur Institute Bhakti-sastri or Bhaktivaibhava Courses. Some devotees have described their experiences to me in these courses as the most ecstatic, meaningful, and wonderful experiences of their devotional careers."
  },
  {
    name: "Dayal Nitai Das",
    designation: "Bhakti Sastri Graduate",
    location: "New Mayapur, France",
    course: "Bhakti Sastri Course",
    quote: "First of all, I would like to thank all my teachers who taught me this Bhakti Sastri Course. It's just by their mercy that I could enter more deeply into the understanding of Srila Prabhupada's books. This systematic study helped me profoundly understand this great philosophy contained in Bhagavad-gita, Nectar of Devotion, and Sri Isopanisad."
  },
  {
    name: "Radha Govinda Dasi",
    designation: "Bhakti Vaibhava Graduate",
    location: "Moscow, Russia",
    course: "Bhakti Vaibhava Course",
    quote: "Studying Srimad-Bhagavatam at the Mayapur Institute completely transformed my daily sadhana and japa. The interactive discussions and camaraderie with devotees from 30+ nationalities opened up dimensions of Prabhupada's purports I had never appreciated before."
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white border-b border-amber-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
            Real Student Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            What Devotees Say About MI
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            From congregational members to temple presidents and sannyasis, hear how systematic sastric study has impacted lives around the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FCF9F2] p-8 rounded-3xl border border-amber-200/80 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-amber-600/50" />
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-amber-200/50 space-y-1">
                <h4 className="font-serif font-bold text-stone-900 text-sm">{item.name}</h4>
                <p className="text-xs text-[#7B1113] font-medium">{item.designation}</p>
                <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                  <span>{item.location}</span>
                  <span className="bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded font-medium">
                    {item.course}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

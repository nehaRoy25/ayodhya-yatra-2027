"use client";

import React, { useState } from "react";
import { BookOpen, Calendar, Clock, MapPin, CheckCircle, ArrowRight, Bot, Filter } from "lucide-react";
import { Course } from "@/lib/types";

interface CourseSectionProps {
  onAskCourse: (courseTitle: string) => void;
}

const COURSES_DATA: Course[] = [
  {
    id: "bhakti-sastri-online",
    title: "Bhakti-Śāstrī Course (Online)",
    category: "Foundational",
    mode: "Online",
    startDate: "Jan 2027",
    endDate: "Oct 2027",
    duration: "10 Months (Modular)",
    books: ["Bhagavad-gītā", "Śrī Īśopaniṣad", "Nectar of Devotion", "Nectar of Instruction"],
    description: "Systematic in-depth study of foundational Gaudiya Vaishnava scriptures. Deepen your philosophical conviction, memorize key slokas, and apply sastric principles.",
    prerequisites: "16 rounds daily + 4 regulative principles for 12 months + recommendation",
    image: "https://mayapurinstitute.org/public/courseimage/Jan 2027.png"
  },
  {
    id: "bhakti-sastri-onsite",
    title: "Bhakti-Śāstrī Course (Residential Mayapur)",
    category: "Foundational",
    mode: "Onsite",
    startDate: "Nov 2026",
    endDate: "Feb 2027",
    duration: "3.5 Months Full-time",
    books: ["Bhagavad-gītā", "Śrī Īśopaniṣad", "Nectar of Devotion", "Nectar of Instruction"],
    description: "Immersive residential experience in holy Sri Dham Mayapur. Attend morning classes, participate in group discussions, daily temple sadhana and guided holy dham parikramas.",
    prerequisites: "16 rounds daily + 4 regulative principles for 12 months + recommendation letter",
    image: "https://mayapurinstitute.org/public/courseimage/Bhakti-sastri-Course.jpg"
  },
  {
    id: "bhakti-vaibhava-mod1",
    title: "Bhakti-Vaibhava (Module 1) - Online",
    category: "Advanced",
    mode: "Online",
    startDate: "Jan 2027",
    endDate: "Apr 2028",
    duration: "15 Months",
    books: ["Śrīmad-Bhāgavatam Cantos 1, 2 and 3"],
    description: "Deep, rigorous study of the first three cantos of Śrīmad-Bhāgavatam with classical commentaries of Śrīla Prabhupāda, Śrīla Viśvanātha Cakravartī and Śrīla Jīva Gosvāmī.",
    prerequisites: "Certified Bhakti-Sastri degree required",
    image: "https://mayapurinstitute.org/public/courseimage/Bhakti Vaibhava Module 1 September 2025.png"
  },
  {
    id: "bhaktivedanta-mod2",
    title: "Bhaktivedanta Module 2 - Online [B1 & B2]",
    category: "Advanced",
    mode: "Online",
    startDate: "Dec 2026",
    endDate: "Jan 2028",
    duration: "13 Months",
    books: ["Śrīmad-Bhāgavatam Canto 10 - Part 1 (Chapters 1 to 37)"],
    description: "Exquisite study of Lord Krishna's transcendental childhood and youth pastimes in Vrindavana Dham as described in Canto 10 of Śrīmad-Bhāgavatam.",
    prerequisites: "Certified Bhakti-Vaibhava degree required",
    image: "https://mayapurinstitute.org/public/courseimage/Bhaktivedanta Module 2 - Dec 2026 [B1].png"
  },
  {
    id: "bhaktivedanta-mod3",
    title: "Bhaktivedanta Module 3 - Online [B2]",
    category: "Advanced",
    mode: "Online",
    startDate: "Nov 2026",
    endDate: "Mar 2027",
    duration: "4 Months",
    books: ["Śrīmad-Bhāgavatam Canto 10 - Part 2 (Chapters 38 to 90)"],
    description: "Detailed study of Lord Krishna's pastimes in Mathura and Dvaraka, the rasa-lila conclusions, and deep Gaudiya Vaishnava ontological truths.",
    prerequisites: "Certified Bhakti-Vaibhava degree required",
    image: "https://mayapurinstitute.org/public/courseimage/Bhaktivedanta Module 3 [B2].png"
  },
  {
    id: "iskcon-disciple-course-online",
    title: "ISKCON Disciple Course (IDC) - Online",
    category: "Training",
    mode: "Online",
    startDate: "Monthly Batches",
    endDate: "5 Days Intensive",
    duration: "5 to 6 Days (approx 20 hrs)",
    books: ["GBC IDC Official Manual & Prabhupada Books"],
    description: "Mandatory qualification for devotees taking first or second initiation in ISKCON. Teaches guru-tattva, the mood of disciplic succession, and institutional harmony.",
    prerequisites: "Practicing devotees preparing for Harinama or Diksha",
    image: "https://mayapurinstitute.org/public/courseimage/IDC Final - 7-9 pm - online.png"
  },
  {
    id: "teachers-training-course",
    title: "Teachers Training Course (TTC 1 - Onsite)",
    category: "Training",
    mode: "Onsite",
    startDate: "Feb 2027",
    endDate: "Mar 2027",
    duration: "7 Days Intensive",
    books: ["VTE Teacher Training Manuals"],
    description: "Fundamental educational principles and practical training in interactive, transformational adult teaching for prospective sastric teachers and facilitators.",
    prerequisites: "Active preachers, teachers, or recommended devotees",
    image: "https://mayapurinstitute.org/public/courseimage/ttc onsite 2026.png"
  },
  {
    id: "bhakti-sastri-ttc",
    title: "Bhakti-Śāstrī TTC [Onsite]",
    category: "Training",
    mode: "Onsite",
    startDate: "Mar 2027",
    endDate: "Mar 2027",
    duration: "2 Days Intensive",
    books: ["Bhakti Sastri Facilitation Guidelines"],
    description: "Specialized facilitator training for certified Bhakti-Sastri graduates who want to teach and conduct Bhakti-Sastri courses in their home temples or online.",
    prerequisites: "Bhakti Sastri certified + TTC-1 completion",
    image: "https://mayapurinstitute.org/public/courseimage/bsttc new 2025.png"
  },
  {
    id: "journey-into-upanisads",
    title: "Journey into the Upaniṣads – Part I",
    category: "Specialized",
    mode: "Online",
    startDate: "Dec 2026",
    endDate: "Apr 2027",
    duration: "4 Months",
    books: ["Īśa, Kena, and Kaṭha Upaniṣads"],
    description: "Comprehensive study of essential Vedic Upaniṣads through the theistic Vaishnava lens, refuting impersonalist interpretations with sound sastric logic.",
    prerequisites: "Basic philosophical familiarity with Bhagavad-gita",
    image: "https://mayapurinstitute.org/public/courseimage/Upanisad.png"
  },
  {
    id: "classical-odissi-dance",
    title: "Indian Classical Dance (Odissi)",
    category: "Specialized",
    mode: "Onsite",
    startDate: "Nov 2026",
    endDate: "Feb 2027",
    duration: "3 Months (Beginner Friendly)",
    books: ["Classical Repertoire & Temple Arts"],
    description: "Learn sacred Odissi classical dance in a devotional setting at Mayapur. Practice mudras, rhythm, expression, and devotional seva for the pleasure of Sri Sri Radha Madhava.",
    prerequisites: "Open to devotee practitioners of all levels",
    image: "https://mayapurinstitute.org/public/courseimage/WhatsApp Image 2022-12-30 at 10.45.24 AM.jpeg"
  }
];

export default function CourseSection({ onAskCourse }: CourseSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categories = ["All", "Foundational", "Advanced", "Training", "Specialized"];

  const filteredCourses = selectedFilter === "All"
    ? COURSES_DATA
    : COURSES_DATA.filter((c) => c.category === selectedFilter);

  return (
    <section id="courses" className="py-20 bg-[#FAF7F0] border-b border-amber-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs sm:text-sm uppercase tracking-wider font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Curriculum & Programs
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#7B1113]">
            Explore Our Sastric Degrees & Courses
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Systematic scriptural education certified by the ISKCON Board of Examinations (BOEX), available in both residential Mayapur batches and interactive online cohorts.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                  selectedFilter === cat
                    ? "bg-[#7B1113] text-white shadow-md"
                    : "bg-white text-stone-700 hover:bg-amber-100/70 border border-stone-200"
                }`}
              >
                {cat} Courses
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-amber-200/70 flex flex-col group"
            >
              {/* Card Banner Image or Fallback */}
              <div className="relative h-48 w-full bg-gradient-to-r from-amber-100 to-amber-200 overflow-hidden flex items-center justify-center">
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      // Fallback gradient if remote image fails
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                ) : null}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm ${
                      course.mode === "Online"
                        ? "bg-sky-600 text-white"
                        : "bg-emerald-700 text-white"
                    }`}
                  >
                    {course.mode}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-800 text-white shadow-sm">
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-[#7B1113] transition leading-snug">
                    {course.title}
                  </h3>

                  {/* Timing & Dates */}
                  <div className="space-y-1.5 text-xs text-stone-600">
                    {course.startDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Dates: {course.startDate} {course.endDate ? `— ${course.endDate}` : ''}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Duration: {course.duration}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Books studied pill list */}
                  {course.books && (
                    <div className="pt-2">
                      <p className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                        Key Scriptures:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {course.books.map((book, idx) => (
                          <span
                            key={idx}
                            className="bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] px-2 py-0.5 rounded-md font-medium"
                          >
                            {book}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onAskCourse(course.title)}
                    className="flex-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5"
                  >
                    <Bot className="w-3.5 h-3.5 text-amber-700" />
                    <span>Ask AI About This</span>
                  </button>

                  <a
                    href="#contact"
                    className="bg-[#7B1113] hover:bg-[#5E0B0D] text-white px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1 shadow-sm"
                  >
                    <span>Enroll</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-amber-200 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-serif font-bold text-stone-900">
              Not sure which course is right for your devotional stage?
            </h4>
            <p className="text-sm text-stone-600">
              Our AI Admissions Advisor can analyze your background and recommend the ideal course path.
            </p>
          </div>
          <button
            onClick={() => onAskCourse("What course should I take based on my spiritual background?")}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition flex items-center gap-2 shrink-0"
          >
            <Bot className="w-4 h-4" />
            <span>Consult AI Advisor</span>
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CourseSection from "@/components/CourseSection";
import AboutSection from "@/components/AboutSection";
import TeachersSection from "@/components/TeachersSection";
import RequirementsSection from "@/components/RequirementsSection";
import CampusSection from "@/components/CampusSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState("");

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleToggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  const handleAskCourse = (courseTitle: string) => {
    setInitialQuery(`Please tell me about the ${courseTitle}, its syllabus, schedule, and admission requirements.`);
    setIsChatOpen(true);
  };

  const handleAskRequirements = () => {
    setInitialQuery("What are the detailed requirements and recommendation criteria to enroll in Mayapur Institute courses?");
    setIsChatOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F0] text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      {/* Header with Navigation */}
      <Header onOpenChat={handleOpenChat} />

      {/* Hero Section */}
      <Hero onOpenChat={handleOpenChat} />

      {/* Course Catalog Section */}
      <CourseSection onAskCourse={handleAskCourse} />

      {/* About, Vision & Mission Section */}
      <AboutSection />

      {/* Teachers / Faculty Section */}
      <TeachersSection />

      {/* Requirements & Admissions Section */}
      <RequirementsSection onAskRequirements={handleAskRequirements} />

      {/* Campus & Accommodation Life */}
      <CampusSection />

      {/* Student Testimonials */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer onOpenChat={handleOpenChat} />

      {/* Floating Chatbot Widget */}
      <ChatbotWidget
        isOpen={isChatOpen}
        onToggle={handleToggleChat}
        initialQuery={initialQuery}
      />
    </main>
  );
}

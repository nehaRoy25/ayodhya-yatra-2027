"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Menu, X, ChevronDown, Bot, Sparkles, User, ExternalLink } from "lucide-react";

interface HeaderProps {
  onOpenChat: () => void;
}

export default function Header({ onOpenChat }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const [resourcesDropdown, setResourcesDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-md">
      {/* Top Notification / Info Bar */}
      <div className="bg-[#7B1113] text-white text-xs sm:text-sm py-2 px-4 border-b border-amber-900/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-amber-100">
            <a href="tel:+919474665658" className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 94746 65658</span>
            </a>
            <a href="mailto:info@mayapurinstitute.org" className="flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>info@mayapurinstitute.org</span>
            </a>
            <span className="hidden lg:flex items-center gap-1.5 text-amber-200/90">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Taranpur Road, Sridham Mayapur, Nadia, WB 741313</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="bg-amber-500/20 text-amber-200 px-2.5 py-0.5 rounded-full border border-amber-400/30 hidden sm:inline-block">
              ISKCON BOEX Accredited
            </span>
            <a
              href="#login"
              onClick={(e) => {
                e.preventDefault();
                alert("Demo Site: Student Portal is simulated for demonstration.");
              }}
              className="flex items-center gap-1 text-amber-100 hover:text-amber-300 transition"
            >
              <User className="w-3.5 h-3.5" />
              <span>Student Login</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#FFFDF9] border-b border-amber-100 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-600 bg-amber-50 shadow-inner flex items-center justify-center shrink-0">
              <img
                src="https://mayapurinstitute.org/public/img/logo/navigation-logo@2x.png"
                alt="Mayapur Institute Logo"
                className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition"
                onError={(e) => {
                  // Fallback if remote image is blocked
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <span className="hidden text-xs font-bold text-amber-800 text-center leading-tight">
                MI
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#7B1113] tracking-tight group-hover:text-amber-700 transition">
                Mayapur Institute
              </span>
              <span className="text-[11px] sm:text-xs text-amber-900/80 font-medium hidden sm:block">
                For Higher Education & Training • Sri Dham Mayapur
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-stone-700">
            <a href="#" className="text-[#7B1113] font-semibold hover:text-amber-700 transition">
              Home
            </a>

            {/* About Dropdown */}
            <div
              className="relative py-2 group cursor-pointer"
              onMouseEnter={() => setAboutDropdown(true)}
              onMouseLeave={() => setAboutDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-[#7B1113] transition py-1">
                <span>About</span>
                <ChevronDown className="w-4 h-4 text-stone-400 group-hover:text-[#7B1113]" />
              </button>
              {aboutDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-stone-200/80 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <a href="#about" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    About Mayapur Institute
                  </a>
                  <a href="#vision" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Our Vision & Mission
                  </a>
                  <a href="#history" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    History of Mayapur Studies
                  </a>
                  <a href="#distinctives" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    MI Distinctives & Values
                  </a>
                  <a href="#teachers" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Our Respected Teachers
                  </a>
                </div>
              )}
            </div>

            {/* Courses Dropdown */}
            <div
              className="relative py-2 group cursor-pointer"
              onMouseEnter={() => setCoursesDropdown(true)}
              onMouseLeave={() => setCoursesDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-[#7B1113] transition py-1">
                <span>Courses</span>
                <ChevronDown className="w-4 h-4 text-stone-400 group-hover:text-[#7B1113]" />
              </button>
              {coursesDropdown && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-xl border border-stone-200/80 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700 font-semibold border-b border-stone-100">
                    All Upcoming Courses
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Bhakti-Sastri (Foundational)
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Bhakti-Vaibhava (Cantos 1-6)
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Bhaktivedanta (Cantos 7-12)
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    ISKCON Disciple Course (IDC)
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Teachers Training Course (TTC)
                  </a>
                  <a href="#courses" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Indian Classical Dance (Odissi)
                  </a>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div
              className="relative py-2 group cursor-pointer"
              onMouseEnter={() => setResourcesDropdown(true)}
              onMouseLeave={() => setResourcesDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-[#7B1113] transition py-1">
                <span>Resources</span>
                <ChevronDown className="w-4 h-4 text-stone-400 group-hover:text-[#7B1113]" />
              </button>
              {resourcesDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-stone-200/80 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <a href="#requirements" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Course Admission Requirements
                  </a>
                  <a href="#accommodation" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Campus & Accommodation
                  </a>
                  <a href="#financials" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Financial Considerations
                  </a>
                  <a href="#faq" className="block px-4 py-2 hover:bg-amber-50 hover:text-[#7B1113] text-sm text-stone-700">
                    Frequently Asked Questions
                  </a>
                </div>
              )}
            </div>

            <a href="#campus" className="hover:text-[#7B1113] transition">
              Campus Life
            </a>

            <Link
              href="/ayodhya-yatra-2027"
              className="inline-flex items-center gap-1.5 text-[#7B1113] bg-amber-100/90 hover:bg-amber-200/80 px-3 py-1 rounded-full text-xs font-bold border border-amber-300/70 transition"
            >
              <span>Ayodhya Yatra 2027</span>
            </Link>

            <a href="#contact" className="hover:text-[#7B1113] transition">
              Contact
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Ask AI Button */}
            <button
              onClick={onOpenChat}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-4 py-2.5 rounded-full font-medium text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Bot className="w-4 h-4 text-amber-200" />
              <span>Ask AI Guide</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            </button>

            {/* Enroll CTA */}
            <a
              href="#courses"
              className="bg-[#7B1113] hover:bg-[#5E0B0D] text-white px-4 py-2.5 rounded-full font-medium text-sm shadow-md hover:shadow-lg transition"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenChat}
              className="flex items-center gap-1.5 bg-amber-600 text-white px-3 py-1.5 rounded-full text-xs font-medium"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-[#7B1113] focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-6 py-4 space-y-3">
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-800 font-semibold py-1 hover:text-[#7B1113]"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            About Mayapur Institute
          </a>
          <a
            href="#courses"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            All Courses (Bhakti Sastri & more)
          </a>
          <a
            href="#requirements"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            Requirements & Admissions
          </a>
          <a
            href="#teachers"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            Our Teachers
          </a>
          <a
            href="#campus"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            Campus & Accommodation
          </a>
          <Link
            href="/ayodhya-yatra-2027"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#7B1113] font-semibold py-1 hover:text-amber-700"
          >
            Ayodhya Yatra 2027 (Ahobilam Memories)
          </Link>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-stone-700 py-1 hover:text-[#7B1113]"
          >
            Contact & Location
          </a>
          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4" />
              Chat with AI Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

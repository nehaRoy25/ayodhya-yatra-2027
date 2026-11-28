"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowLeft } from "lucide-react";

export default function YatraNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#ahobilam-memories", label: "Ahobilam 2026" },
    { href: "#ahobilam-gallery", label: "39 Photos" },
    { href: "#yatra-videos", label: "Films & Reflections" },
    { href: "#ayodhya-2027", label: "Ayodhya 2027" },
    { href: "#register-interest", label: "Registration Form" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6EE]/95 backdrop-blur-md border-b border-stone-300/70">
      {/* Quiet Editorial Top Strip */}
      <div className="bg-[#6D1416] text-amber-100/90 text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <span className="truncate">
            Featured Recent Yatra:{" "}
            <strong className="font-semibold text-amber-200">
              Ahobilam Yatra 2026 (ISKCON News Companion)
            </strong>
          </span>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/ayodhya-yatra-2027/admin/login"
              className="text-amber-200/85 hover:text-white transition hidden sm:inline"
            >
              Admin Login
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-amber-200 hover:text-white transition"
            >
              <ArrowLeft className="w-3 h-3" />
              <span className="hidden sm:inline">Mayapur Institute</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-6xl mx-auto px-4 lg:px-8 min-h-16 py-2.5 flex items-center justify-between gap-4">
        <Link
          href="/ayodhya-yatra-2027"
          className="flex items-center gap-3 group min-w-0 lg:shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-amber-700/40 bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
            <img
              src="https://mayapurinstitute.org/public/img/logo/navigation-logo@2x.png"
              alt="Mayapur Institute"
              className="w-full h-full object-contain p-0.5"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <div className="min-w-0">
            <div className="font-serif font-bold text-lg sm:text-xl text-[#4A0D0E] leading-tight truncate group-hover:text-[#7B1113] transition">
              Mayapur Institute Yatras
            </div>
            <div className="text-[11px] text-stone-600 tracking-wide truncate">
              Ahobilam 2026 • Ayodhya 2027
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-stone-700 shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#6D1416] transition whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register-interest"
            className="bg-[#6D1416] hover:bg-[#520D0F] text-amber-50 px-4 py-2 rounded-full text-sm font-medium transition shadow-sm whitespace-nowrap"
          >
            Join Ayodhya 2027
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-200/60"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-[#FAF6EE] px-4 py-4 space-y-2.5 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-stone-800 font-medium hover:text-[#6D1416]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
            <Link
              href="/"
              className="text-stone-600 hover:text-[#6D1416]"
              onClick={() => setMobileOpen(false)}
            >
              ← Mayapur Institute Home
            </Link>
            <Link
              href="/ayodhya-yatra-2027/admin/login"
              className="text-[#6D1416] font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

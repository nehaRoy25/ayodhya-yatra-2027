"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Flame, ShieldCheck, ArrowLeft } from "lucide-react";

export default function YatraNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#ahobilam-memories", label: "Ahobilam 2026" },
    { href: "#yatra-videos", label: "Videos & Stories" },
    { href: "#ayodhya-2027", label: "Ayodhya 2027" },
    { href: "#register-interest", label: "Free Registration" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFDF9]/95 backdrop-blur-md border-b border-amber-200/70 shadow-sm">
      {/* Top Announcement Strip */}
      <div className="bg-[#7B1113] text-amber-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              From the <strong>ISKCON News Ahobilam Yatra 2026</strong> feature
              to our upcoming{" "}
              <strong className="text-amber-200">
                Damodara Month 2027 Ayodhya Yatra
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-amber-200 hover:text-white transition"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Mayapur Institute Home</span>
            </Link>
            <Link
              href="/ayodhya-yatra-2027/admin"
              className="inline-flex items-center gap-1 text-amber-200/80 hover:text-white transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Coordinator Access</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 min-h-16 py-2.5 flex items-center justify-between gap-3">
        <Link href="/ayodhya-yatra-2027" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-amber-600 bg-amber-50 flex items-center justify-center overflow-hidden shrink-0">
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
            <div className="font-serif font-bold text-base sm:text-lg text-[#7B1113] leading-tight truncate group-hover:text-amber-700 transition">
              Mayapur Institute Yatras
            </div>
            <div className="text-[11px] text-amber-900/75 font-medium truncate">
              Ahobilam 2026 • Ayodhya Dham 2027
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#7B1113] transition"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register-interest"
            className="bg-gradient-to-r from-[#7B1113] to-[#9A1B1E] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm hover:shadow-md hover:brightness-110 transition"
          >
            Register Interest (Free)
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-amber-50"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-amber-100 bg-white px-4 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-stone-700 font-medium hover:text-[#7B1113]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
            <Link
              href="/"
              className="text-stone-600 hover:text-[#7B1113]"
              onClick={() => setMobileOpen(false)}
            >
              ← Mayapur Institute Home
            </Link>
            <Link
              href="/ayodhya-yatra-2027/admin"
              className="text-[#7B1113] font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Coordinator Access
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

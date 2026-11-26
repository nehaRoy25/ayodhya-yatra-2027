"use client";

import React from "react";
import { Phone, Mail, MapPin, Globe, Heart, Bot } from "lucide-react";

interface FooterProps {
  onOpenChat: () => void;
}

export default function Footer({ onOpenChat }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#500B0D] text-amber-100 border-t border-amber-900/60">
      {/* Srila Prabhupada Quote Ribbon */}
      <div className="bg-[#3D080A] py-6 px-4 border-b border-amber-900/40 text-center">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-serif italic text-amber-200/90 leading-relaxed">
            &ldquo;Anyone who is steady in his determination for the advanced stage of spiritual realization and can equally tolerate the onslaughts of distress and happiness is certainly a person eligible for liberation.&rdquo;
          </p>
          <p className="text-xs text-amber-400 font-semibold">
            — A.C. Bhaktivedanta Swami Prabhupada, The Bhagavad-gita
          </p>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Institute Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
                <span className="font-serif font-bold text-amber-300 text-sm">MI</span>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white text-lg leading-tight">
                  Mayapur Institute
                </h4>
                <p className="text-[11px] text-amber-300/80">Higher Education & Training</p>
              </div>
            </div>
            <p className="text-xs text-amber-100/70 leading-relaxed">
              A Project of Sridham Mayapur Development Foundation. Certified by the ISKCON Board of Examinations (BOEX), fulfilling Srila Prabhupada&apos;s vision for systematic sastric education.
            </p>
            <button
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow-md"
            >
              <Bot className="w-4 h-4" />
              <span>Ask AI Chatbot</span>
            </button>
          </div>

          {/* Col 2: Courses */}
          <div className="space-y-3">
            <h5 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-amber-900/60 pb-2">
              Sastric Degrees
            </h5>
            <ul className="space-y-2 text-xs text-amber-200/80">
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  Bhakti-Sastri Course (Online & Onsite)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  Bhakti-Vaibhava (Cantos 1-6)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  Bhaktivedanta (Cantos 7-12)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  ISKCON Disciple Course (IDC)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  Teachers Training Courses (TTC)
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-300 transition">
                  Journey into the Upanisads
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Info */}
          <div className="space-y-3">
            <h5 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-amber-900/60 pb-2">
              Student Resources
            </h5>
            <ul className="space-y-2 text-xs text-amber-200/80">
              <li>
                <a href="#requirements" className="hover:text-amber-300 transition">
                  Requirements for Courses
                </a>
              </li>
              <li>
                <a href="#requirements" className="hover:text-amber-300 transition">
                  Benefits of Studying Bhakti-Sastri
                </a>
              </li>
              <li>
                <a href="#campus" className="hover:text-amber-300 transition">
                  Accommodation in Mayapur
                </a>
              </li>
              <li>
                <a href="#financials" className="hover:text-amber-300 transition">
                  Financial Considerations
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-300 transition">
                  History, Vision & Mission
                </a>
              </li>
              <li>
                <a href="#teachers" className="hover:text-amber-300 transition">
                  Faculty & Respected Teachers
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div className="space-y-3">
            <h5 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-amber-900/60 pb-2">
              Campus Contact
            </h5>
            <div className="space-y-3 text-xs text-amber-200/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Mayapur Institute Campus, Taranpur Road, Sridham Mayapur, Nadia, West Bengal 741313, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+919474665658" className="hover:text-white transition">
                  +91 94746 65658
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info@mayapurinstitute.org" className="hover:text-white transition">
                  info@mayapurinstitute.org
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="https://mayapurinstitute.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  www.mayapurinstitute.org
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="mt-12 pt-8 border-t border-amber-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-200/60">
          <p>© {new Date().getFullYear()} Mayapur Institute. All Rights Reserved. (Demo Site & AI Assistant)</p>
          <p className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="font-semibold text-amber-300">Groq LLM Models</span>
            <span>& Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

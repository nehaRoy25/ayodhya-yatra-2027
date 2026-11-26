import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export default function YatraFooter() {
  return (
    <footer className="bg-[#230708] text-amber-100/80 border-t border-amber-900/50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <h3 className="font-serif text-xl font-bold text-amber-200">
            Mayapur Institute Yatras
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-100/75">
            Sacred pilgrimages guided in the spirit of Gaudiya Vaishnava
            devotion, scriptural katha, and heartfelt sankirtan. From Ahobilam
            Dham 2026 to Sri Ayodhya Dham 2027.
          </p>
        </div>

        <div className="space-y-2.5 text-xs sm:text-sm">
          <h4 className="font-semibold text-amber-200 uppercase tracking-wider text-xs">
            Yatra Inquiries
          </h4>
          <a
            href="tel:+919474665658"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>+91 94746 65658</span>
          </a>
          <a
            href="mailto:info@mayapurinstitute.org"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <Mail className="w-4 h-4 text-amber-400" />
            <span>info@mayapurinstitute.org</span>
          </a>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Taranpur Road, Sridham Mayapur, Nadia, WB 741313</span>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          <h4 className="font-semibold text-amber-200 uppercase tracking-wider text-xs">
            Quick Links
          </h4>
          <ul className="space-y-2">
            <li>
              <a href="#ahobilam-memories" className="hover:text-white transition">
                Ahobilam Yatra 2026 Photos
              </a>
            </li>
            <li>
              <a href="#yatra-videos" className="hover:text-white transition">
                Videos & Devotee Reflections
              </a>
            </li>
            <li>
              <a href="#register-interest" className="hover:text-white transition">
                Ayodhya 2027 Free Interest Form
              </a>
            </li>
            <li>
              <Link
                href="/ayodhya-yatra-2027/admin"
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Coordinator Registration Dashboard</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-amber-900/40 py-4 px-4 text-center text-xs text-amber-200/60">
        Hare Krishna • Mayapur Institute • Ahobilam 2026 &amp; Ayodhya Yatra 2027
      </div>
    </footer>
  );
}

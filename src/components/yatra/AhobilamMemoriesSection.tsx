"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  AHOBILAM_PHOTOS,
  PHOTO_CATEGORIES,
  PhotoCategory,
  YatraPhoto,
} from "@/data/yatraData";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Mountain,
  Music,
  Sparkles,
  Users,
  X,
} from "lucide-react";

export default function AhobilamMemoriesSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | PhotoCategory>(
    "All"
  );
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === "All"
      ? AHOBILAM_PHOTOS
      : AHOBILAM_PHOTOS.filter((p) => p.category === selectedCategory);

  const visiblePhotos =
    showAll || selectedCategory !== "All"
      ? filteredPhotos
      : filteredPhotos.slice(0, 12);

  const openLightbox = (photo: YatraPhoto) => {
    const idx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, prevPhoto, nextPhoto]);

  const highlights = [
    {
      icon: Sparkles,
      title: "9 Sacred Narasimha Shrines",
      desc: "From Lower Ahobilam to Jwala & Ugra Stambha",
    },
    {
      icon: Mountain,
      title: "Nallamala Forest Treks",
      desc: "Rocky trails, streams & mountain jeep rides",
    },
    {
      icon: Music,
      title: "Non-Stop Harinama Kirtan",
      desc: "Mridanga & harmonium resonating in the hills",
    },
    {
      icon: Users,
      title: "Global Devotee Family",
      desc: "Elders, families & children united in devotion",
    },
  ];

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="ahobilam-memories" className="py-16 lg:py-24 bg-[#FCF8F2]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7B1113] bg-amber-100 px-3.5 py-1.5 rounded-full border border-amber-300/60">
            <Camera className="w-3.5 h-3.5" />
            Ahobilam Yatra 2026 • Photo Chronicles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B0809]">
            Sacred Memories from Ahobilam Dham
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            In 2026, devotees joined Mayapur Institute on an unforgettable
            pilgrimage into the Nallamala hills of Andhra Pradesh—seeking the
            mercy of Sri Sri Prahlada Varada & the nine forms of Lord
            Narasimhadeva through kirtan, katha, and parikrama.
          </p>
        </div>

        {/* 4 Highlight Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-amber-200/70 shadow-sm flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#7B1113] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {PHOTO_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? AHOBILAM_PHOTOS.length
                : AHOBILAM_PHOTOS.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition border ${
                  active
                    ? "bg-[#7B1113] text-white border-[#7B1113] shadow-sm"
                    : "bg-white text-stone-700 border-amber-200 hover:border-amber-400 hover:bg-amber-50"
                }`}
              >
                {category}{" "}
                <span
                  className={`ml-1 text-xs ${
                    active ? "text-amber-200" : "text-stone-400"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(photo)}
              className="group relative text-left bg-white rounded-2xl overflow-hidden border border-amber-200/70 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#7B1113]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading={idx < 8 ? "eager" : "lazy"}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                  <span className="text-[11px] font-medium bg-amber-500/90 text-[#2A0708] px-2.5 py-0.5 rounded-full">
                    {photo.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white font-medium bg-black/50 px-2.5 py-1 rounded-full">
                    <Expand className="w-3.5 h-3.5" />
                    View
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <h3 className="font-semibold text-sm text-stone-900 line-clamp-1 group-hover:text-[#7B1113] transition">
                  {photo.title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 line-clamp-2 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Expand / Collapse All 39 Photos */}
        {selectedCategory === "All" && AHOBILAM_PHOTOS.length > 12 && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white hover:bg-amber-50 text-[#7B1113] font-semibold px-7 py-3 rounded-full border-2 border-[#7B1113]/30 hover:border-[#7B1113] shadow-sm transition"
            >
              <Camera className="w-4 h-4" />
              <span>
                {showAll
                  ? "Show Curated Highlights (12)"
                  : `View All ${AHOBILAM_PHOTOS.length} Ahobilam 2026 Photos`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-[#1B1111] rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-amber-100">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                  {activePhoto.category}
                </span>
                <span className="text-xs text-stone-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/15 transition"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/15 transition"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Caption */}
            <div className="p-5 bg-[#221414]">
              <h3 className="font-serif text-lg font-bold text-amber-200">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-stone-300 mt-1">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

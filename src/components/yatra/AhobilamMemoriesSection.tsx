"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  AHOBILAM_PHOTOS,
  PHOTO_CATEGORIES,
  PhotoCategory,
  YatraPhoto,
} from "@/data/yatraData";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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
      : filteredPhotos.slice(0, 15);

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

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="ahobilam-memories" className="py-16 lg:py-24 bg-[#FCF9F3]">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Editorial Heading */}
        <div className="max-w-3xl space-y-4 mb-10">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
            Ahobilam Yatra 2026 • Photo Journal
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2E1310] leading-tight">
            Days Spent Walking the Nallamala Hills
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Nine shrines of Lord Narasimhadeva tucked between ancient stone
            courtyards, mountain streams, and rocky trails—shared together in
            simple sanga, katha, and kirtan. Click any photograph to read its
            story.
          </p>
        </div>

        {/* Clean Editorial Highlights Strip (no boxy SaaS cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-stone-300/70 mb-10">
          <div>
            <div className="font-serif text-2xl font-bold text-[#7B1113]">
              01 · Navanarasimha
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Darshan across Upper &amp; Lower Ahobilam temples
            </p>
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-[#7B1113]">
              02 · Forest Trek
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Climbing boulder trails and cliffside steps together
            </p>
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-[#7B1113]">
              03 · Harinama
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Mridanga &amp; harmonium kirtan along the canyon
            </p>
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-[#7B1113]">
              04 · One Family
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Children, elders &amp; devotees from around the world
            </p>
          </div>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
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
                className={`px-4 py-1.5 rounded-full text-sm transition border ${
                  active
                    ? "bg-[#2E1310] text-amber-50 border-[#2E1310] font-medium"
                    : "bg-transparent text-stone-700 border-stone-300 hover:border-stone-500"
                }`}
              >
                {category}{" "}
                <span
                  className={`ml-1 text-xs ${
                    active ? "text-amber-200/90" : "text-stone-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Natural Editorial Masonry Photo Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(photo)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg bg-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#7B1113]"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading={idx < 9 ? "eager" : "lazy"}
                className="w-full h-auto block object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              {/* Soft Hover Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold">
                  {photo.category}
                </span>
                <h3 className="font-serif text-lg font-semibold text-white leading-snug mt-0.5">
                  {photo.title}
                </h3>
                <p className="text-xs text-stone-200/90 mt-1 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Expand / Collapse All 39 Photos */}
        {selectedCategory === "All" && AHOBILAM_PHOTOS.length > 15 && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-[#2E1310] font-semibold px-7 py-3 rounded-full border border-stone-300 hover:border-stone-500 shadow-sm transition text-sm"
            >
              <span>
                {showAll
                  ? "Show First 15 Photographs"
                  : `View All ${AHOBILAM_PHOTOS.length} Ahobilam Photographs`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-[#191211] rounded-xl overflow-hidden border border-stone-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-stone-200">
              <div className="flex items-center gap-3 text-xs">
                <span className="uppercase tracking-wider text-amber-300 font-semibold">
                  {activePhoto.category}
                </span>
                <span className="text-stone-400">
                  Photo {lightboxIndex + 1} of {filteredPhotos.length}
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

            <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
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

            <div className="p-5 bg-[#201615]">
              <h3 className="font-serif text-xl font-bold text-amber-100">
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

"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  AHOBILAM_PHOTOS,
  PHOTO_CATEGORIES,
  PhotoCategory,
  YatraPhoto,
} from "@/data/yatraData";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const TRIP_CHAPTERS = [
  {
    step: "Chapter I · Lower Ahobilam",
    title: "Stepping Through Ancient Gopurams",
    text: "Our pilgrimage opened at the Sri Prahlada Varada temple complex, where traditional nadaswaram melodies, morning arati, and scriptural katha anchored the mood before we set off into the hills.",
    image: "/images/ahobilam-2026/ahobilam-23.jpg",
    alt: "Pilgrims entering the Lower Ahobilam Sri Prahlada Varada Temple gopuram",
  },
  {
    step: "Chapter II · Upper Ahobilam & Hills",
    title: "Climbing the Nallamala Trails Together",
    text: "Mountain jeeps carried devotees into the forest valleys, followed by barefoot and trekking climbs up boulder paths and cliffside stairways toward Jwala, Malola, and Ugra Stambha—elders and children cheering each other on.",
    image: "/images/ahobilam-2026/ahobilam-29.jpg",
    alt: "Devotees ascending cliffside stone steps in Upper Ahobilam",
  },
  {
    step: "Chapter III · Sankirtan & Fellowship",
    title: "Mridanga & Harmonium in the Canyon",
    text: "Whenever the group paused to catch their breath on shaded boulders, the mridanga and harmonium came out immediately. Those spontaneous forest kirtans became the heartbeat of Ahobilam 2026.",
    image: "/images/ahobilam-2026/ahobilam-18.jpg",
    alt: "Devotees resting on boulders with harmonium and mridanga kirtan",
  },
];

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
      : filteredPhotos.slice(0, 24);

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
        {/* Main Recent Trip Heading */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
            Recent Trip Feature · Ahobilam Yatra 2026
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2E1310] leading-tight">
            Inside Our 2026 Pilgrimage Through the Nallamala Hills
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Nine shrines of Lord Narasimhadeva tucked between ancient stone
            courtyards, mountain streams, and rocky trails—lived together in
            simple sanga, katha, and kirtan. Here is how those days unfolded.
          </p>
        </div>

        {/* 3 Narrative Story Chapters Highlighting the Recent Trip */}
        <div className="grid md:grid-cols-3 gap-7 mb-16">
          {TRIP_CHAPTERS.map((chapter) => (
            <article
              key={chapter.step}
              className="bg-white rounded-xl overflow-hidden border border-stone-200/90 shadow-sm flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-200">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-2 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7B1113]">
                  {chapter.step}
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#2E1310] leading-snug">
                  {chapter.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed pt-1">
                  {chapter.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Full 39-Photo Masonry Journal */}
        <div id="ahobilam-gallery" className="pt-4 border-t border-stone-300/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pt-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
                Complete Photo Archive
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#2E1310] mt-1">
                39 Photographs from Ahobilam Dham
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-500">
              Click any photograph to view full size and read its story
            </p>
          </div>

          {/* Category Filter Tabs */}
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold">
                    {photo.category}
                  </span>
                  <h4 className="font-serif text-lg font-semibold text-white leading-snug mt-0.5">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-stone-200/90 mt-1 line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Expand / Collapse All 39 Photos */}
          {selectedCategory === "All" && AHOBILAM_PHOTOS.length > 24 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-[#2E1310] font-semibold px-7 py-3 rounded-full border border-stone-300 hover:border-stone-500 shadow-sm transition text-sm"
              >
                <span>
                  {showAll
                    ? "Show First 24 Photographs"
                    : `View All ${AHOBILAM_PHOTOS.length} Ahobilam Photographs`}
                </span>
              </button>
            </div>
          )}
        </div>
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

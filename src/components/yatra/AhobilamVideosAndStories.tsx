"use client";

import React, { useState, useEffect } from "react";
import {
  AHOBILAM_EXPERIENCES,
  AHOBILAM_PHOTOS,
  AHOBILAM_VIDEOS,
  YatraVideo,
} from "@/data/yatraData";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Film,
  Quote,
  MapPin,
  Video,
  X,
} from "lucide-react";

export default function AhobilamVideosAndStories() {
  const reelSlides = AHOBILAM_PHOTOS.filter((p) => p.featured);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeVideo, setActiveVideo] = useState<YatraVideo | null>(null);

  useEffect(() => {
    if (!isPlaying || reelSlides.length === 0) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % reelSlides.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPlaying, reelSlides.length]);

  const currentSlide = reelSlides[slideIndex] || reelSlides[0];

  return (
    <section
      id="yatra-videos"
      className="py-16 lg:py-24 bg-[#F6EFE3] border-y border-amber-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-16">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7B1113] bg-white px-3.5 py-1.5 rounded-full border border-amber-300/70">
            <Film className="w-3.5 h-3.5" />
            Videos & Devotee Reflections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B0809]">
            Voices, Reels & Experiences from Ahobilam
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Step inside the atmosphere of our 2026 pilgrimage—mountain kirtan,
            temple darshans, and heartfelt realizations shared by devotees.
          </p>
        </div>

        {/* Interactive Playable Highlight Reel + Video Cards */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Animated Memory Film Player */}
          <div className="lg:col-span-7 bg-[#1F0B0C] rounded-3xl overflow-hidden border border-amber-500/30 shadow-xl flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              {currentSlide && (
                <img
                  key={currentSlide.id}
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover object-top transition-all duration-1000 scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F0B0C]/80 via-transparent to-black/35" />

              {/* Top Overlay Badge */}
              <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#7B1113]/90 backdrop-blur-sm text-amber-200 text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full border border-amber-400/40">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? "bg-amber-400 animate-pulse" : "bg-stone-400"
                    }`}
                  />
                  Ahobilam 2026 • Film ({slideIndex + 1}/{reelSlides.length})
                </span>
                <span className="text-[11px] sm:text-xs text-amber-100/90 bg-black/55 px-2.5 sm:px-3 py-1 rounded-full">
                  {currentSlide?.category}
                </span>
              </div>
            </div>

            {/* Dedicated Caption & Controls Bar (never overlaps photo on mobile) */}
            <div className="p-5 sm:p-6 space-y-4 bg-[#1F0B0C] flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white">
                  {currentSlide?.title}
                </h3>
                <p className="text-xs sm:text-sm text-amber-100/85 mt-1 line-clamp-2">
                  {currentSlide?.caption}
                </p>
              </div>

              {/* Progress Dots + Playback Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex(
                        (prev) =>
                          (prev - 1 + reelSlides.length) % reelSlides.length
                      )
                    }
                    className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
                    aria-label="Previous slide"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#2A0708] font-bold text-xs transition"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Pause Reel
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Play Reel
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev + 1) % reelSlides.length)
                    }
                    className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
                    aria-label="Next slide"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {reelSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === slideIndex
                          ? "w-6 bg-amber-400"
                          : "w-1.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Clips Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {AHOBILAM_VIDEOS.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group text-left bg-white rounded-2xl p-3.5 border border-amber-200/80 shadow-sm hover:shadow-md hover:border-amber-400 transition flex gap-4 items-center"
              >
                <div className="relative w-32 sm:w-36 aspect-video rounded-xl overflow-hidden bg-stone-900 shrink-0">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-amber-400/95 text-[#3B0809] flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-1.5 right-1.5 text-[10px] font-semibold bg-black/75 text-white px-1.5 py-0.5 rounded">
                    {video.duration}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#7B1113] bg-amber-100 px-2 py-0.5 rounded-full">
                    {video.tag}
                  </span>
                  <h4 className="font-semibold text-stone-900 text-sm sm:text-base mt-1 line-clamp-1 group-hover:text-[#7B1113] transition">
                    {video.title}
                  </h4>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Devotee Experiences / Reflections */}
        <div className="grid md:grid-cols-3 gap-6">
          {AHOBILAM_EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="bg-white rounded-2xl p-6 border border-amber-200/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-amber-400 mb-3" />
                <p className="text-stone-700 text-sm sm:text-[15px] leading-relaxed italic">
                  &ldquo;{exp.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 mt-5 border-t border-amber-100">
                <img
                  src={exp.photo}
                  alt={exp.author}
                  className="w-12 h-12 rounded-full object-cover object-top border-2 border-amber-300 shrink-0"
                />
                <div>
                  <div className="font-semibold text-sm text-[#3B0809]">
                    {exp.author}
                  </div>
                  <div className="text-xs text-stone-500">{exp.role}</div>
                  <div className="inline-flex items-center gap-1 text-[11px] text-amber-800 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#1C1111] rounded-2xl overflow-hidden border border-amber-400/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2 text-amber-200 text-sm font-semibold">
                <Video className="w-4 h-4 text-amber-400" />
                <span>{activeVideo.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1 rounded-full hover:bg-white/10 text-stone-300"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeVideo.youtubeId ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : activeVideo.mp4Url ? (
              <div className="aspect-video w-full bg-black">
                <video
                  src={activeVideo.mp4Url}
                  controls
                  autoPlay
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="p-8 text-center space-y-4">
                <div className="relative max-w-md mx-auto aspect-video rounded-xl overflow-hidden border border-amber-400/30">
                  <img
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    className="w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center p-4">
                    <Film className="w-10 h-10 text-amber-300 mb-2" />
                    <p className="text-sm font-semibold text-white">
                      Video Clip Ready to Link
                    </p>
                    <p className="text-xs text-amber-100/80 mt-1">
                      Add a YouTube ID or MP4 file in{" "}
                      <code className="bg-black/50 px-1.5 py-0.5 rounded text-amber-300">
                        src/data/yatraData.ts
                      </code>{" "}
                      to stream this clip here.
                    </p>
                  </div>
                </div>
                <p className="text-sm text-stone-300 max-w-lg mx-auto">
                  {activeVideo.description}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

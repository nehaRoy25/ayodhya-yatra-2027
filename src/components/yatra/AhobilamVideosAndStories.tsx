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
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, reelSlides.length]);

  const currentSlide = reelSlides[slideIndex] || reelSlides[0];

  return (
    <section
      id="yatra-videos"
      className="py-16 lg:py-24 bg-[#F3ECE0] border-y border-stone-300/70"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-16">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1113]">
            Films, Kirtan &amp; Pilgrim Notes
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2E1310] leading-tight">
            Voices &amp; Moving Moments from Ahobilam
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Watch the pilgrimage unfold frame by frame, and read reflections
            carried home from the Nallamala hills.
          </p>
        </div>

        {/* Playable Photo Film + Video Clips */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Playable Memory Reel */}
          <div className="lg:col-span-7 bg-[#1F1412] rounded-2xl overflow-hidden border border-stone-700/60 shadow-lg flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              {currentSlide && (
                <img
                  key={currentSlide.id}
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover object-top transition-all duration-1000"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1412]/70 via-transparent to-black/30" />

              <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-sm text-amber-100 text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isPlaying ? "bg-amber-400 animate-pulse" : "bg-stone-400"
                    }`}
                  />
                  Ahobilam 2026 Reel · {slideIndex + 1} / {reelSlides.length}
                </span>
                <span className="text-[11px] sm:text-xs text-stone-200 bg-black/55 px-2.5 py-1 rounded-full">
                  {currentSlide?.category}
                </span>
              </div>
            </div>

            {/* Dedicated Footer Panel */}
            <div className="p-5 sm:p-6 space-y-4 bg-[#1F1412]">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-amber-50">
                  {currentSlide?.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-1 line-clamp-2">
                  {currentSlide?.caption}
                </p>
              </div>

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
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                    aria-label="Previous slide"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-200 hover:bg-amber-100 text-[#2E1310] font-semibold text-xs transition"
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
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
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
                          ? "w-5 bg-amber-300"
                          : "w-1.5 bg-white/30 hover:bg-white/55"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Clips Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 pb-1 border-b border-stone-300">
              Yatra Video Highlights
            </div>
            {AHOBILAM_VIDEOS.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group w-full text-left bg-[#FAF6EE] hover:bg-white rounded-xl p-3 border border-stone-300/80 hover:border-[#7B1113]/50 shadow-sm transition flex gap-3.5 items-center"
              >
                <div className="relative w-28 sm:w-32 aspect-video rounded-lg overflow-hidden bg-stone-900 shrink-0">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/90 text-[#6D1416] flex items-center justify-center shadow">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-1 right-1 text-[10px] font-medium bg-black/75 text-white px-1.5 py-0.5 rounded">
                    {video.duration}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7B1113]">
                    {video.tag}
                  </span>
                  <h4 className="font-serif font-bold text-stone-900 text-base leading-snug mt-0.5 line-clamp-1 group-hover:text-[#7B1113] transition">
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

        {/* Editorial Pilgrim Reflections */}
        <div className="pt-4">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 pb-3 mb-8 border-b border-stone-300">
            Reflections Shared Along the Way
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {AHOBILAM_EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="flex flex-col justify-between border-l-2 border-[#7B1113]/40 pl-5 py-1"
              >
                <p className="font-serif italic text-stone-800 text-lg sm:text-xl leading-relaxed">
                  &ldquo;{exp.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3.5 pt-5 mt-5">
                  <img
                    src={exp.photo}
                    alt={exp.author}
                    className="w-11 h-11 rounded-full object-cover object-top border border-stone-300 shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-sm text-[#2E1310]">
                      {exp.author}
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs text-stone-500 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#7B1113]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#191211] rounded-xl overflow-hidden border border-stone-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2 text-amber-100 text-sm font-medium">
                <Video className="w-4 h-4 text-amber-300" />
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
                <div className="relative max-w-md mx-auto aspect-video rounded-lg overflow-hidden border border-stone-700">
                  <img
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center p-5">
                    <Film className="w-9 h-9 text-amber-300 mb-2" />
                    <p className="font-serif text-lg font-semibold text-white">
                      Full Video Highlight Coming Soon
                    </p>
                    <p className="text-xs text-stone-200/85 mt-1 max-w-xs">
                      Our video edit from Ahobilam 2026 is being prepared. Enjoy
                      the Memory Film reel and 39 photographs on this page in
                      the meantime.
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

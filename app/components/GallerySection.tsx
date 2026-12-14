"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MoodCategory, PHOTO_MOMENTS, PhotoMoment } from "../data/aayushi";

const FILTERS: { key: MoodCategory; label: string; dot: string }[] = [
  { key: "all", label: "All Moments", dot: "bg-gradient-to-r from-rose-400 to-amber-400" },
  { key: "golden", label: "Golden Hour", dot: "bg-amber-400" },
  { key: "festive", label: "Festive Grace", dot: "bg-pink-500" },
  { key: "candid", label: "Candid & Cozy", dot: "bg-violet-400" },
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<MoodCategory>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const visiblePhotos =
    activeFilter === "all"
      ? PHOTO_MOMENTS
      : PHOTO_MOMENTS.filter((p) => p.mood === activeFilter);

  const selectedIndex =
    selectedId === null
      ? -1
      : visiblePhotos.findIndex((p) => p.id === selectedId);
  const selectedPhoto: PhotoMoment | null =
    selectedIndex >= 0 ? visiblePhotos[selectedIndex] : null;

  useEffect(() => {
    if (selectedId === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight" && visiblePhotos.length > 0) {
        const nextIdx = (selectedIndex + 1) % visiblePhotos.length;
        setSelectedId(visiblePhotos[nextIdx].id);
      }
      if (e.key === "ArrowLeft" && visiblePhotos.length > 0) {
        const prevIdx =
          (selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
        setSelectedId(visiblePhotos[prevIdx].id);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedId, selectedIndex, visiblePhotos]);

  return (
    <section id="gallery" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100/90 border border-rose-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose-700 mb-4">
            Six Shades of You
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#2D1E2F] tracking-tight">
            Every Frame Tells a{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-amber-600 to-fuchsia-600">
              Different Story
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5B465E] leading-relaxed">
            From sunlit afternoons in crimson to shimmering marigold celebrations
            and cozy candid smiles—tap any portrait to read what makes it
            unforgettable.
          </p>
        </div>

        {/* Mood Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#2D1E2F] text-white shadow-md shadow-rose-200/60 scale-[1.03]"
                    : "bg-white/90 text-[#4A374C] border border-rose-200/80 hover:border-rose-300 hover:bg-rose-50/70"
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${f.dot}`} />
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {visiblePhotos.map((photo, idx) => (
            <article
              key={photo.id}
              onClick={() => setSelectedId(photo.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(photo.id);
                }
              }}
              className={`group relative flex flex-col rounded-3xl bg-gradient-to-br ${photo.cardBg} border ${photo.accentBorder} p-4 shadow-sm hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-400`}
            >
              {/* Photo Frame */}
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-inner">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Soft top-left mood badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-flex items-center rounded-full ${photo.badgeBg} ${photo.badgeText} px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm`}
                  >
                    {photo.moodLabel}
                  </span>
                </div>
                {/* Number stamp */}
                <div className="absolute top-3 right-3 rounded-full bg-white/85 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-[#2D1E2F] shadow-sm">
                  0{idx + 1}
                </div>
                {/* Hover Prompt */}
                <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-[#2D1E2F] shadow-md flex items-center justify-between">
                    <span>Read this moment&apos;s note</span>
                    <span aria-hidden="true" className="text-rose-500">
                      →
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Copy */}
              <div className="pt-4 pb-2 px-1 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-hand text-xl text-rose-600 leading-none mb-1">
                    &ldquo;{photo.handNote}&rdquo;
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#2D1E2F]">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5B465E] leading-relaxed line-clamp-3">
                    {photo.praise}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-xs font-medium text-[#6B536E]">
                  <span className="truncate pr-2">{photo.subtitle}</span>
                  <span className="shrink-0 text-rose-600 font-semibold group-hover:underline">
                    Open ✦
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/35 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div
            className="animate-pop relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#FFFBF5] border border-rose-200 shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 h-9 w-9 rounded-full bg-white/90 hover:bg-white text-[#2D1E2F] shadow-md flex items-center justify-center text-lg font-semibold cursor-pointer transition-transform hover:scale-105"
            >
              ×
            </button>

            {/* Image Side */}
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[480px] bg-amber-50">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>

            {/* Story Side */}
            <div
              className={`flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br ${selectedPhoto.cardBg} overflow-y-auto`}
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`rounded-full ${selectedPhoto.badgeBg} ${selectedPhoto.badgeText} px-3 py-1 text-xs font-semibold`}
                  >
                    {selectedPhoto.moodLabel}
                  </span>
                  <span className="text-xs font-medium text-[#6B536E]">
                    {selectedPhoto.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1E2F]">
                  {selectedPhoto.title}
                </h3>

                <p className="font-hand text-2xl text-rose-600 mt-1">
                  &ldquo;{selectedPhoto.handNote}&rdquo;
                </p>

                <p className="mt-5 text-base sm:text-lg text-[#433246] leading-relaxed">
                  {selectedPhoto.praise}
                </p>

                <div className="mt-6 rounded-2xl bg-white/80 border border-rose-100 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 mb-1">
                    Details Worth Adoring
                  </p>
                  <p className="text-sm text-[#4A374C]">
                    {selectedPhoto.detailHighlight}
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="mt-8 pt-4 border-t border-rose-200/70 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (selectedIndex - 1 + visiblePhotos.length) %
                      visiblePhotos.length;
                    setSelectedId(visiblePhotos[prevIdx].id);
                  }}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#2D1E2F] border border-rose-200 hover:bg-rose-50 transition cursor-pointer"
                >
                  ← Previous
                </button>
                <span className="text-xs font-semibold text-[#6B536E]">
                  {selectedIndex + 1} / {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (selectedIndex + 1) % visiblePhotos.length;
                    setSelectedId(visiblePhotos[nextIdx].id);
                  }}
                  className="rounded-full bg-[#2D1E2F] px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

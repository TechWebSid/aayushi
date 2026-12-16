"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PetalBurst, { createPetalBurst, PetalItem } from "./PetalBurst";

interface StorySlide {
  id: number;
  src: string;
  alt: string;
  timeLabel: string;
  sticker: string;
  stickerBg: string;
  headline: string;
  caption: string;
  objectPos: string;
}

const SLIDES: StorySlide[] = [
  {
    id: 1,
    src: "/1.png",
    alt: "Aayushi in golden hour sunlight",
    timeLabel: "Golden Hour",
    sticker: "☀ sun-kissed",
    stickerBg: "bg-amber-400 text-amber-950",
    headline: "Soaking in the sun like you own it.",
    caption:
      "Eyes closed in late afternoon light, looking effortlessly gorgeous without even trying.",
    objectPos: "object-center",
  },
  {
    id: 2,
    src: "/3.png",
    alt: "Aayushi in golden yellow mirror-work outfit",
    timeLabel: "Festive Glow",
    sticker: "✨ 10/10",
    stickerBg: "bg-yellow-300 text-amber-950",
    headline: "Gold mirror-work and silver jhumkas.",
    caption:
      "You don't just show up to celebrations, Aayushi. You make everyone else look underdressed.",
    objectPos: "object-top",
  },
  {
    id: 3,
    src: "/5.png",
    alt: "Aayushi smiling in berry lehenga with marigolds",
    timeLabel: "Marigold Hour",
    sticker: "🌺 main character",
    stickerBg: "bg-rose-500 text-white",
    headline: "Brighter than every fairy light behind you.",
    caption:
      "Surrounded by marigolds and somehow your smile still steals the entire frame.",
    objectPos: "object-top",
  },
  {
    id: 4,
    src: "/6.png",
    alt: "Aayushi candid portrait with tiny bindi and nose pin",
    timeLabel: "Cozy & Cute",
    sticker: "🖤 tiny bindi",
    stickerBg: "bg-violet-500 text-white",
    headline: "Tiny bindi, nose pin, and that smile.",
    caption:
      "Honestly, this might be my favorite look on you. Completely disarming and ridiculously cute.",
    objectPos: "object-top",
  },
  {
    id: 5,
    src: "/7.jpeg",
    alt: "Aayushi in crimson top and cargo jeans at the museum",
    timeLabel: "Museum Fit",
    sticker: "🔥 fair warning",
    stickerBg: "bg-red-500 text-white",
    headline: "Crimson top and cargo jeans.",
    caption:
      "Wearing that to a museum should come with a warning label. Good luck to anyone trying to focus on the art.",
    objectPos: "object-center",
  },
  {
    id: 6,
    src: "/9.jpeg",
    alt: "Aayushi standing in front of golden moon mural",
    timeLabel: "Moonlight",
    sticker: "🌙 unfair",
    stickerBg: "bg-amber-500 text-white",
    headline: "Standing in front of a giant moon.",
    caption:
      "Looking away like you didn't just outshine the entire gallery. Effortlessly hot, and you know it.",
    objectPos: "object-center",
  },
  {
    id: 7,
    src: "/10.jpeg",
    alt: "Aayushi under crimson ceiling threads",
    timeLabel: "Movie Scene",
    sticker: "🎬 scene stealer",
    stickerBg: "bg-pink-500 text-white",
    headline: "Red threads overhead.",
    caption:
      "Tilting your head up like you're in your own film. Still the boldest thing in crimson.",
    objectPos: "object-center",
  },
  {
    id: 8,
    src: "/2.png",
    alt: "Aayushi smiling softly with chin on hand",
    timeLabel: "Just Now",
    sticker: "☕ your move",
    stickerBg: "bg-emerald-500 text-white",
    headline: "Okay, enough staring at your story.",
    caption:
      "Same warm smile, in person next time? Pick a reaction below and tell me when we're going out.",
    objectPos: "object-center",
  },
];

const STORY_DURATION_MS = 5200;

export default function AayushiStoryPage() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [reactionMsg, setReactionMsg] = useState<string | null>(null);
  const [petals, setPetals] = useState<PetalItem[]>([]);

  const touchStartX = useRef<number | null>(null);

  const triggerSparkles = useCallback(() => {
    setPetals(createPetalBurst(22));
    setTimeout(() => setPetals([]), 4200);
  }, []);

  const goNext = useCallback(() => {
    setProgress(0);
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setProgress(0);
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const stepMs = 50;
    const increment = (stepMs / STORY_DURATION_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setCurrent((c) => (c + 1) % SLIDES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [paused, current]);

  const slide = SLIDES[current];
  const isLiked = !!liked[slide.id];

  const handleReact = (emoji: string, msg: string) => {
    setReactionMsg(`${emoji} ${msg}`);
    triggerSparkles();
    setTimeout(() => setReactionMsg(null), 3500);
  };

  return (
    <div className="relative min-h-dvh w-full bg-gradient-to-br from-[#FFFBF5] via-rose-50 to-amber-50 text-[#2D1E2F] flex items-center justify-center sm:p-6 overflow-hidden">
      <PetalBurst petals={petals} />

      {/* Soft Pastel Desktop Backdrop Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-amber-200/50 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-rose-200/55 blur-3xl" />
      </div>

      {/* Desktop Back Link */}
      <Link
        href="/"
        className="hidden sm:inline-flex items-center gap-1.5 fixed top-5 left-5 z-30 rounded-full bg-white/90 border border-rose-200 px-4 py-2 text-xs font-semibold text-[#2D1E2F] shadow-sm hover:bg-rose-50 transition"
      >
        <span>←</span>
        <span>Main Page</span>
      </Link>

      {/* Mobile Full-Screen / Desktop 9:16 Insta Story Frame */}
      <div
        className="relative w-full h-dvh sm:h-[86dvh] sm:max-h-[820px] sm:w-[410px] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-2xl sm:shadow-rose-200/80 overflow-hidden bg-amber-50 select-none"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = e.changedTouches[0].clientX - touchStartX.current;
          if (diff < -45) goNext();
          if (diff > 45) goPrev();
          touchStartX.current = null;
        }}
      >
        {/* Full-Bleed Story Photo */}
        <Image
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 410px"
          className={`object-cover ${slide.objectPos} transition-opacity duration-300`}
        />

        {/* Light/Warm Gradient Scrims so text is always readable without dark-mode feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
        />

        {/* Tap Left / Tap Right Navigation Zones */}
        <div className="absolute inset-0 z-10 grid grid-cols-3">
          <button
            type="button"
            aria-label="Previous story"
            onClick={goPrev}
            className="h-full w-full cursor-pointer focus:outline-none"
          />
          <button
            type="button"
            aria-label={paused ? "Resume story" : "Pause story"}
            onClick={() => setPaused((p) => !p)}
            className="h-full w-full cursor-pointer focus:outline-none"
          />
          <button
            type="button"
            aria-label="Next story"
            onClick={goNext}
            className="h-full w-full cursor-pointer focus:outline-none"
          />
        </div>

        {/* Top Bar: Progress Segments + IG Header */}
        <div className="relative z-20 pt-3.5 px-3.5">
          {/* Segmented Progress Bars */}
          <div className="grid grid-cols-8 gap-1 mb-3">
            {SLIDES.map((s, idx) => {
              const fill =
                idx < current ? 100 : idx === current ? progress : 0;
              return (
                <div
                  key={s.id}
                  className="h-1 rounded-full bg-white/35 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 via-rose-400 to-pink-400 transition-[width] duration-75"
                    style={{ width: `${fill}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Profile Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-500">
                <div className="relative h-full w-full rounded-full overflow-hidden border border-white">
                  <Image
                    src="/6.png"
                    alt="Aayushi avatar"
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="leading-tight text-white drop-shadow-sm">
                <p className="text-xs font-bold tracking-wide">
                  aayushi.sunshine
                </p>
                <p className="text-[11px] text-white/85">{slide.timeLabel}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPaused((p) => !p);
                }}
                className="rounded-full bg-white/25 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/35 transition cursor-pointer"
              >
                {paused ? "Play" : "Pause"}
              </button>
              <Link
                href="/"
                className="sm:hidden rounded-full bg-white/25 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                ✕
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Story Caption + Sticker + Reaction Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-5 pt-4 flex flex-col gap-3">
          {/* Sticker Pill */}
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold shadow-md ${slide.stickerBg}`}
            >
              {slide.sticker}
            </span>
            <span className="text-[11px] font-semibold text-white/85 bg-black/25 backdrop-blur-sm rounded-full px-2.5 py-0.5">
              {current + 1} / {SLIDES.length}
            </span>
          </div>

          {/* Flirty Praise Copy */}
          <div className="rounded-2xl bg-white/92 backdrop-blur-md border border-rose-100 p-4 shadow-lg">
            <h2 className="font-display text-2xl font-semibold text-[#2D1E2F] leading-tight">
              {slide.headline}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#4A374C] leading-relaxed">
              {slide.caption}
            </p>
          </div>

          {/* Reaction Toast */}
          {reactionMsg && (
            <div className="animate-pop rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-4 py-1.5 text-center text-xs font-semibold text-white shadow-md">
              {reactionMsg}
            </div>
          )}

          {/* Insta Story Bottom Reply / Reaction Strip */}
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-full bg-white/90 backdrop-blur-md border border-white px-3.5 py-2 flex items-center justify-between shadow-sm">
              <span className="text-xs font-medium text-[#5B465E]">
                Quick react:
              </span>
              <div className="flex items-center gap-2.5 text-base">
                <button
                  type="button"
                  onClick={() => handleReact("🔥", "Guilty as charged.")}
                  className="hover:scale-125 transition cursor-pointer"
                  aria-label="React fire"
                >
                  🔥
                </button>
                <button
                  type="button"
                  onClick={() => handleReact("😍", "Wait till we meet next.")}
                  className="hover:scale-125 transition cursor-pointer"
                  aria-label="React heart eyes"
                >
                  😍
                </button>
                <button
                  type="button"
                  onClick={() => handleReact("☕", "Chai or coffee soon?")}
                  className="hover:scale-125 transition cursor-pointer"
                  aria-label="React coffee"
                >
                  ☕
                </button>
                <button
                  type="button"
                  onClick={() => handleReact("✨", "Pure sunshine.")}
                  className="hover:scale-125 transition cursor-pointer"
                  aria-label="React sparkles"
                >
                  ✨
                </button>
              </div>
            </div>

            <button
              type="button"
              aria-label="Like story"
              onClick={() => {
                setLiked((prev) => ({ ...prev, [slide.id]: !isLiked }));
                if (!isLiked) triggerSparkles();
              }}
              className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center shadow-md transition-transform active:scale-90 cursor-pointer ${
                isLiked
                  ? "bg-rose-500 text-white scale-105"
                  : "bg-white/90 text-rose-500"
              }`}
            >
              {isLiked ? "♥" : "♡"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PetalBurst, { createPetalBurst, PetalItem } from "./PetalBurst";
import GallerySection from "./GallerySection";
import AuraPalette from "./AuraPalette";
import ComplimentJar from "./ComplimentJar";
import LoveLetter from "./LoveLetter";

export default function AayushiExperience() {
  const [petals, setPetals] = useState<PetalItem[]>([]);

  const triggerSparkles = useCallback(() => {
    setPetals(createPetalBurst(28));
    setTimeout(() => {
      setPetals([]);
    }, 4600);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFBF5] text-[#2D1E2F] overflow-x-hidden">
      <PetalBurst petals={petals} />

      {/* Soft Sunlit Watercolor Background Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute top-24 -right-24 h-[30rem] w-[30rem] rounded-full bg-rose-200/45 blur-3xl" />
        <div className="absolute top-[48%] left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-100/50 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-orange-100/55 blur-3xl" />
      </div>

      {/* Floating Sunlit Navbar */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
        <nav className="mx-auto max-w-6xl rounded-full bg-white/80 backdrop-blur-md border border-rose-200/70 px-4 sm:px-6 py-3 shadow-sm shadow-rose-100/60 flex items-center justify-between gap-4">
          <a
            href="#"
            className="flex items-center gap-2 font-display text-2xl font-semibold text-[#2D1E2F]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-amber-400 text-xs text-white shadow-xs">
              ✦
            </span>
            <span>Aayushi</span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B465E]">
            <a href="#gallery" className="hover:text-rose-600 transition-colors">
              Moments
            </a>
            <a href="#aura" className="hover:text-rose-600 transition-colors">
              Aura Colors
            </a>
            <a
              href="#compliments"
              className="hover:text-rose-600 transition-colors"
            >
              Compliment Jar
            </a>
            <a href="#letter" className="hover:text-rose-600 transition-colors">
              Letter
            </a>
            <Link
              href="/muse"
              className="rounded-full bg-rose-100/90 border border-rose-200 px-3.5 py-1 text-rose-700 font-semibold hover:bg-rose-200/80 transition-colors"
            >
              Crimson Exhibit ✦
            </Link>
            <Link
              href="/story"
              className="rounded-full bg-amber-100/90 border border-amber-200 px-3.5 py-1 text-amber-800 font-semibold hover:bg-amber-200/80 transition-colors"
            >
              IG Story 📱
            </Link>
          </div>

          <button
            type="button"
            onClick={triggerSparkles}
            className="rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-rose-200 hover:shadow-md hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
          >
            Send Sparkles ✨
          </button>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-100 via-rose-100 to-pink-100 border border-rose-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose-800 shadow-xs">
                <span>☀</span>
                <span>Made Especially For Aayushi</span>
              </div>

              <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#2D1E2F]">
                The Girl Who{" "}
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500">
                  Carries Her Own
                </span>{" "}
                Sunshine
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#5B465E] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Some people are effortlessly unforgettable—in golden-hour
                sunlight, in shimmering festive marigold, or in a quiet candid
                smile with a tiny bindi. This little corner of the internet is a
                celebration of{" "}
                <span className="font-semibold text-rose-700">you</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2D1E2F] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-rose-200/60 hover:bg-rose-700 transition-all"
                >
                  <span>Explore Her Moments</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#compliments"
                  onClick={triggerSparkles}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#2D1E2F] border border-rose-200 shadow-xs hover:bg-rose-50 transition-all"
                >
                  <span>Open Compliment Jar</span>
                  <span aria-hidden="true">🌸</span>
                </a>
              </div>

              {/* Little Highlight Pills */}
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-medium text-[#6B536E]">
                <span className="rounded-full bg-white/85 border border-amber-200 px-3.5 py-1.5 shadow-xs">
                  ☀ Golden Hour Glow
                </span>
                <span className="rounded-full bg-white/85 border border-pink-200 px-3.5 py-1.5 shadow-xs">
                  🌺 Festive Elegance
                </span>
                <span className="rounded-full bg-white/85 border border-violet-200 px-3.5 py-1.5 shadow-xs">
                  ✨ Candid Magic
                </span>
              </div>
            </div>

            {/* Hero Creative Photo Collage */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[440px] h-[440px] sm:h-[500px]">
                {/* Main Arch Portrait (1.png) */}
                <div className="animate-float-gentle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[68%] aspect-[3/4] rounded-t-[9rem] rounded-b-3xl overflow-hidden border-[6px] border-white shadow-2xl shadow-rose-200/80 z-20 bg-amber-50">
                  <Image
                    src="/1.png"
                    alt="Aayushi in golden hour sunlight"
                    fill
                    priority
                    sizes="(max-width: 768px) 70vw, 320px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Top-Left Mini Polaroid (3.png) */}
                <div className="animate-float-slow absolute left-0 top-4 w-[36%] rounded-2xl bg-white p-2 pb-5 shadow-xl shadow-amber-200/60 border border-amber-100 -rotate-6 z-30">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                    <Image
                      src="/3.png"
                      alt="Aayushi in festive golden yellow"
                      fill
                      sizes="160px"
                      className="object-cover object-top"
                    />
                  </div>
                  <p className="font-hand text-center text-sm sm:text-base text-amber-700 mt-1.5 leading-none">
                    pure sunshine
                  </p>
                </div>

                {/* Bottom-Right Mini Polaroid (6.png) */}
                <div className="animate-float-slow absolute right-0 bottom-4 w-[38%] rounded-2xl bg-white p-2 pb-5 shadow-xl shadow-rose-200/60 border border-rose-100 rotate-6 z-30">
                  <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl">
                    <Image
                      src="/6.png"
                      alt="Aayushi candid portrait with tiny bindi"
                      fill
                      sizes="170px"
                      className="object-cover object-top"
                    />
                  </div>
                  <p className="font-hand text-center text-sm sm:text-base text-rose-600 mt-1.5 leading-none">
                    effortlessly you
                  </p>
                </div>

                {/* Floating Handwritten Sticker */}
                <div className="hidden sm:flex absolute right-4 top-6 z-30 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md rotate-3">
                  100% Radiant ✦
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ribbon Divider */}
        <div className="py-4 bg-gradient-to-r from-amber-100/80 via-rose-100/80 to-fuchsia-100/80 border-y border-rose-200/60">
          <div className="mx-auto max-w-6xl px-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm font-medium text-[#6B4B5E]">
            <span>✦ Sun-Kissed Serenity</span>
            <span>✦ Marigold & Mirror-Work</span>
            <span>✦ Crimson & Zari Grace</span>
            <span>✦ Bindi & Candid Smiles</span>
          </div>
        </div>

        {/* Interactive Gallery */}
        <GallerySection />

        {/* Aura Colors */}
        <AuraPalette />

        {/* Compliment Jar */}
        <ComplimentJar onSparkle={triggerSparkles} />

        {/* Love Letter */}
        <LoveLetter onOpen={triggerSparkles} />

        {/* Teaser Card to The Crimson Exhibit (/muse) */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-r from-rose-100 via-amber-50 to-pink-100 border border-rose-200 p-7 sm:p-10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-rose-700 mb-2">
                New · Museum Edition
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1E2F]">
                The Crimson Exhibit
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#5B465E]">
                Four museum moments in crimson &amp; moonlight—with a little
                teasing.
              </p>
            </div>
            <Link
              href="/muse"
              className="shrink-0 rounded-full bg-[#2D1E2F] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-rose-700 transition-all"
            >
              Step Inside →
            </Link>
          </div>
        </section>
      </main>

      {/* Bright Colorful Footer */}
      <footer className="mt-10 border-t border-rose-200/70 bg-gradient-to-b from-transparent to-rose-50/80 py-12 px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1E2F]">
            Keep Shining, Aayushi ✨
          </p>
          <p className="mt-2 text-sm text-[#5B465E]">
            Crafted with bright colors, warm sunlight, and endless admiration.
          </p>
          <button
            type="button"
            onClick={triggerSparkles}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white border border-rose-200 px-5 py-2 text-xs font-semibold text-rose-700 shadow-xs hover:bg-rose-50 transition cursor-pointer"
          >
            Replay Sparkles 🌸
          </button>
        </div>
      </footer>
    </div>
  );
}

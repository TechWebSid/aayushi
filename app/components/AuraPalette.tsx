"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AURA_SWATCHES } from "../data/aayushi";

export default function AuraPalette() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = AURA_SWATCHES[activeIdx];

  return (
    <section id="aura" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center rounded-full bg-violet-100 border border-violet-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-800 mb-4">
            Color Palette of Her Aura
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2D1E2F]">
            Colors That Come Alive{" "}
            <span className="italic text-fuchsia-600">Around You</span>
          </h2>
          <p className="mt-3 text-base text-[#5B465E]">
            Inspired by the shades in your photos—tap any color to see the side
            of you it celebrates.
          </p>
        </div>

        {/* Swatch Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          {AURA_SWATCHES.map((swatch, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex items-center gap-3 rounded-full px-4 py-2.5 border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-[#2D1E2F] shadow-md scale-105"
                    : "bg-white/80 border-rose-200/70 hover:bg-white hover:border-rose-300"
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full shadow-inner ring-2 ring-white"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="text-sm font-semibold text-[#2D1E2F]">
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Swatch Showcase */}
        <div
          key={active.name}
          className={`animate-pop rounded-3xl ${active.softBg} border ${active.border} p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center`}
        >
          <div className="md:col-span-5 flex justify-center">
            <div className="relative h-64 w-56 sm:h-72 sm:w-64 overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-[-2deg]">
              <Image
                src={active.photoRef}
                alt={active.name}
                fill
                sizes="260px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-7 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#4A374C] shadow-xs mb-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: active.hex }}
              />
              <span>{active.mood}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1E2F]">
              {active.name}
            </h3>
            <p className="mt-3 text-base sm:text-lg text-[#433246] leading-relaxed">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

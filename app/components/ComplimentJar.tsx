"use client";

import React, { useState } from "react";
import { COMPLIMENT_NOTES } from "../data/aayushi";

export default function ComplimentJar({
  onSparkle,
}: {
  onSparkle: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [drawCount, setDrawCount] = useState(1);

  const current = COMPLIMENT_NOTES[index];

  const handleDraw = () => {
    let next = Math.floor(Math.random() * COMPLIMENT_NOTES.length);
    if (next === index) {
      next = (index + 1) % COMPLIMENT_NOTES.length;
    }
    setIndex(next);
    setDrawCount((c) => c + 1);
    onSparkle();
  };

  return (
    <section
      id="compliments"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">
        <div className="relative rounded-[2.25rem] bg-gradient-to-br from-amber-50 via-rose-50 to-fuchsia-50 border border-rose-200/80 p-7 sm:p-12 shadow-lg shadow-rose-100/70">
          {/* Decorative soft blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-amber-200/40 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-pink-200/40 blur-2xl"
          />

          <div className="relative text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-amber-200 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-800 shadow-xs">
              ✦ The Compliment Jar
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#2D1E2F]">
              Whenever You Need a{" "}
              <span className="italic text-rose-600">Reminder</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B465E]">
              Tap the button below to pull a fresh little note written just for
              you, Aayushi.
            </p>

            {/* Note Card */}
            <div
              key={drawCount}
              className="animate-pop mt-8 rounded-3xl bg-white/95 border border-rose-100 p-6 sm:p-9 shadow-md"
            >
              <div className="flex items-center justify-center mb-4">
                <span
                  className={`inline-flex items-center rounded-full bg-gradient-to-r ${current.accent} px-3.5 py-1 text-xs font-semibold text-white shadow-xs`}
                >
                  {current.tag}
                </span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-[#2D1E2F] leading-snug">
                &ldquo;{current.text}&rdquo;
              </p>
              <p className="font-hand text-xl text-rose-500 mt-4">
                — Note #{index + 1} of {COMPLIMENT_NOTES.length}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDraw}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-rose-300/60 hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Pull Another Compliment</span>
                <span aria-hidden="true">✨</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

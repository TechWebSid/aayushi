"use client";

import React, { useState } from "react";

export default function LoveLetter({ onOpen }: { onOpen: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!isOpen) {
      onOpen();
    }
    setIsOpen((prev) => !prev);
  };

  return (
    <section id="letter" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <span className="inline-flex items-center rounded-full bg-amber-100 border border-amber-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-900 mb-3">
            A Note in Sunlight
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2D1E2F]">
            Words That Deserved{" "}
            <span className="italic text-rose-600">Their Own Page</span>
          </h2>
        </div>

        {!isOpen ? (
          <button
            type="button"
            onClick={handleToggle}
            className="group w-full rounded-[2rem] bg-gradient-to-br from-rose-100 via-amber-50 to-pink-100 border-2 border-dashed border-rose-300 p-10 sm:p-14 text-center shadow-md hover:shadow-xl hover:border-rose-400 transition-all cursor-pointer"
          >
            <div className="mx-auto mb-5 h-16 w-16 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-white flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
              ✉
            </div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1E2F]">
              Tap to Unseal Your Letter, Aayushi
            </p>
            <p className="mt-2 text-sm text-[#5B465E]">
              A little tribute to the warmth, grace, and joy you bring.
            </p>
          </button>
        ) : (
          <div className="animate-pop relative rounded-[2rem] bg-white border border-rose-200 p-7 sm:p-12 shadow-xl shadow-rose-100/80">
            <div className="flex items-center justify-between border-b border-rose-100 pb-4 mb-6">
              <span className="font-hand text-2xl text-rose-600">
                Dear Aayushi,
              </span>
              <button
                type="button"
                onClick={handleToggle}
                className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
              >
                Fold Letter
              </button>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#433246] leading-relaxed">
              <p>
                Some people walk into a room and look for the light; and then
                there is you—someone who effortlessly becomes the light in every
                frame she steps into.
              </p>
              <p>
                Whether you&apos;re soaking in late-afternoon sunbeams with your
                eyes closed, glowing in golden mirror-work beneath festive
                canopies, adjusting a berry-pink lehenga surrounded by marigolds,
                or simply hugging your knees with a tiny bindi and a quiet
                smile—there is an unmistakable warmth and honesty to who you
                are.
              </p>
              <p>
                You don&apos;t need grand filters or staged perfection. Your
                grace is in the small things: the way your eyes smile before
                your lips do, the ease with which you carry tradition and
                modernity together, and the calm, joyful energy you leave behind
                everywhere you go.
              </p>
              <p className="font-medium text-[#2D1E2F]">
                Never forget how rare, radiant, and deeply admired you are.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-rose-100 flex items-center justify-between">
              <span className="font-hand text-2xl text-amber-600">
                Always cheering for your smile ✨
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                For Aayushi
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

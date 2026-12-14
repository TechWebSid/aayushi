"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PetalBurst, { createPetalBurst, PetalItem } from "./PetalBurst";

interface ExhibitItem {
  id: number;
  src: string;
  alt: string;
  exhibitNo: string;
  badge: string;
  headline: string;
  tease: string;
  verdict: string;
  accentBg: string;
  accentBorder: string;
  badgeClass: string;
}

const EXHIBITS: ExhibitItem[] = [
  {
    id: 7,
    src: "/7.jpeg",
    alt: "Aayushi in a fitted crimson top and cargo jeans looking at the Varanasi string-art map",
    exhibitNo: "Exhibit 01",
    badge: "Fair Warning",
    headline: "Even the Varanasi map couldn't hold the room's attention.",
    tease:
      "Wearing a fitted crimson top and cargo jeans to a museum should come with a warning label. You walked in looking like the best thing in the building and still stood there pretending you were just reading the exhibit.",
    verdict: "Danger level: Effortlessly distracting",
    accentBg: "from-rose-50 via-amber-50/70 to-orange-50",
    accentBorder: "border-rose-200",
    badgeClass: "bg-rose-100 text-rose-800",
  },
  {
    id: 8,
    src: "/8.jpeg",
    alt: "Side profile of Aayushi in crimson standing in front of a golden crescent moon mural",
    exhibitNo: "Exhibit 02",
    badge: "Golden Crescent",
    headline: "The moon was supposed to be the main attraction.",
    tease:
      "Let's be honest—that giant golden crescent behind you was working overtime just to keep up. Side profile, crimson fit, zero wasted effort… yeah, you definitely know what you're doing.",
    verdict: "Verdict: 10/10, and you know it",
    accentBg: "from-amber-50 via-yellow-50/80 to-rose-50",
    accentBorder: "border-amber-200",
    badgeClass: "bg-amber-100 text-amber-900",
  },
  {
    id: 9,
    src: "/9.jpeg",
    alt: "Aayushi standing center-frame in front of the golden moon mural looking to the side",
    exhibitNo: "Exhibit 03",
    badge: "Unfair Advantage",
    headline: "Looking away like you didn't just steal the whole gallery.",
    tease:
      "There's looking good, and then there's standing dead-center in front of a golden moon looking effortlessly hot while acting like you aren't even trying. Honestly, a little unfair to the rest of the artwork.",
    verdict: "Note: Stop making museums this distracting",
    accentBg: "from-orange-50 via-rose-50 to-pink-50",
    accentBorder: "border-orange-200",
    badgeClass: "bg-orange-100 text-orange-900",
  },
  {
    id: 10,
    src: "/10.jpeg",
    alt: "Aayushi looking upward beneath dramatic red suspended ceiling threads between tapestries",
    exhibitNo: "Exhibit 04",
    badge: "Main Character",
    headline: "Red threads overhead, and you're still the boldest thing in crimson.",
    tease:
      "Head tilted up, standing between woven tapestries like you walked straight into your own movie scene. Keep showing up like this and nobody is going to remember a single painting on the wall.",
    verdict: "Status: Officially the favorite exhibit",
    accentBg: "from-pink-50 via-rose-50 to-amber-50",
    accentBorder: "border-pink-200",
    badgeClass: "bg-pink-100 text-pink-900",
  },
];

const EXCUSES = [
  {
    label: '"I just came for the art"',
    comeback:
      "Right. And you accidentally wore a fitted crimson top that outshines the entire ceiling installation? Sure, Aayushi.",
  },
  {
    label: '"It\'s just a casual outfit"',
    comeback:
      "If that's your idea of casual, the rest of us are in serious trouble when you actually try.",
  },
  {
    label: '"I wasn\'t even posing"',
    comeback:
      "That's the most annoying part—you don't even have to pose to look that good.",
  },
];

export default function MuseFlirtPage() {
  const [petals, setPetals] = useState<PetalItem[]>([]);
  const [selectedExcuse, setSelectedExcuse] = useState(0);
  const [dateReply, setDateReply] = useState<string | null>(null);

  const fireSparkles = useCallback(() => {
    setPetals(createPetalBurst(26));
    setTimeout(() => setPetals([]), 4500);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFBF5] text-[#2D1E2F] overflow-x-hidden">
      <PetalBurst petals={petals} />

      {/* Bright Sunlit Watercolor Blobs (No Dark Theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-28 -right-20 h-[28rem] w-[28rem] rounded-full bg-rose-200/45 blur-3xl" />
        <div className="absolute top-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-amber-200/45 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-[24rem] w-[24rem] rounded-full bg-pink-100/60 blur-3xl" />
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
        <nav className="mx-auto max-w-6xl rounded-full bg-white/85 backdrop-blur-md border border-rose-200/80 px-4 sm:px-6 py-3 shadow-sm flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A374C] hover:text-rose-600 transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Sunshine</span>
          </Link>

          <span className="font-display text-xl sm:text-2xl font-semibold text-[#2D1E2F]">
            The <span className="italic text-rose-600">Crimson</span> Exhibit
          </span>

          <button
            type="button"
            onClick={fireSparkles}
            className="rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:shadow-md hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
          >
            Troublemaker ✨
          </button>
        </nav>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        {/* Hero */}
        <section className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-100 via-amber-100 to-pink-100 border border-rose-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose-800">
            <span>✦</span>
            <span>Museum Edition · For Aayushi</span>
          </span>

          <h1 className="mt-5 font-display text-4xl sm:text-6xl font-semibold leading-[1.08] tracking-tight text-[#2D1E2F]">
            You Walked Into a Museum and{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-red-500 to-amber-500">
              Became the Best View
            </span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-[#5B465E] leading-relaxed">
            In crimson, cargo denim, and golden moonlight—let&apos;s not pretend
            anyone was actually looking at the walls. A little playful credit
            where it&apos;s clearly due.
          </p>
        </section>

        {/* Four Exhibits Grid */}
        <section className="mx-auto max-w-6xl mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXHIBITS.map((item) => (
            <article
              key={item.id}
              className={`group rounded-[2rem] bg-gradient-to-br ${item.accentBg} border ${item.accentBorder} p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-300`}
            >
              {/* Framed Photo */}
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl border-4 border-white bg-amber-50 shadow-md">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#2D1E2F] shadow-xs">
                    {item.exhibitNo}
                  </span>
                  <span
                    className={`rounded-full ${item.badgeClass} px-3 py-1 text-xs font-semibold shadow-xs`}
                  >
                    {item.badge}
                  </span>
                </div>
              </div>

              {/* Teasing Copy */}
              <div className="mt-5 px-1">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1E2F] leading-snug">
                  {item.headline}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A374C] leading-relaxed">
                  {item.tease}
                </p>
                <div className="mt-4 pt-3 border-t border-rose-200/70 flex items-center justify-between">
                  <span className="font-hand text-xl text-rose-600">
                    {item.verdict}
                  </span>
                  <button
                    type="button"
                    onClick={fireSparkles}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-700 border border-rose-200 hover:bg-rose-50 transition cursor-pointer"
                  >
                    Guilty ✦
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Interactive "Pick Your Excuse" Section */}
        <section className="mx-auto max-w-4xl mt-20">
          <div className="rounded-[2.25rem] bg-gradient-to-br from-rose-50 via-white to-amber-50 border border-rose-200 p-7 sm:p-11 shadow-md text-center">
            <span className="inline-flex items-center rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-rose-800">
              Be Honest
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#2D1E2F]">
              Which Excuse Are You Going With?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B465E]">
              Tap one—let&apos;s see how well it holds up.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {EXCUSES.map((excuse, idx) => {
                const active = selectedExcuse === idx;
                return (
                  <button
                    key={excuse.label}
                    type="button"
                    onClick={() => {
                      setSelectedExcuse(idx);
                      fireSparkles();
                    }}
                    className={`rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#2D1E2F] text-white shadow-md scale-[1.03]"
                        : "bg-white text-[#4A374C] border border-rose-200 hover:bg-rose-50"
                    }`}
                  >
                    {excuse.label}
                  </button>
                );
              })}
            </div>

            <div
              key={selectedExcuse}
              className="animate-pop mt-7 rounded-2xl bg-gradient-to-r from-amber-50/90 via-rose-50/90 to-pink-50/90 border border-rose-200/80 p-6"
            >
              <p className="font-display text-2xl sm:text-3xl font-medium text-[#2D1E2F]">
                {EXCUSES[selectedExcuse].comeback}
              </p>
            </div>
          </div>
        </section>

        {/* Smooth Closer / Museum Date Invite */}
        <section className="mx-auto max-w-3xl mt-16 text-center">
          <div className="rounded-[2rem] bg-white border border-amber-200 p-8 sm:p-10 shadow-sm">
            <p className="font-hand text-2xl text-rose-600">
              one quick question...
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2D1E2F]">
              Next Museum Trip — When Are We Going?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B465E]">
              Promise I&apos;ll try to look at the exhibits at least half the
              time.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setDateReply(
                    "Bold choice. Wear something crimson again—or don't, I'll still be distracted."
                  );
                  fireSparkles();
                }}
                className="rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:scale-[1.03] transition cursor-pointer"
              >
                Pick a museum &amp; time ✨
              </button>
              <button
                type="button"
                onClick={() => {
                  setDateReply(
                    "Fair enough. Let me know when the gallery lets you take a coffee break."
                  );
                  fireSparkles();
                }}
                className="rounded-full bg-rose-50 border border-rose-200 px-6 py-3 text-sm font-semibold text-rose-800 hover:bg-rose-100 transition cursor-pointer"
              >
                Still busy looking like art
              </button>
            </div>

            {dateReply && (
              <p className="animate-pop mt-5 font-display text-xl sm:text-2xl italic text-rose-700">
                &ldquo;{dateReply}&rdquo;
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

"use client";

import React from "react";

export interface PetalItem {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  shape: "petal" | "sparkle" | "heart";
}

const COLORS = [
  "#F43F5E", // rose
  "#F59E0B", // marigold
  "#EC4899", // pink
  "#8B5CF6", // lavender
  "#FB923C", // tangerine
  "#14B8A6", // teal
];

export function createPetalBurst(count = 26): PetalItem[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: Date.now() + idx + Math.random(),
    left: Math.random() * 96 + 2,
    delay: Math.random() * 0.45,
    duration: 2.6 + Math.random() * 1.8,
    color: COLORS[idx % COLORS.length],
    size: 12 + Math.floor(Math.random() * 12),
    shape: idx % 3 === 0 ? "sparkle" : idx % 3 === 1 ? "heart" : "petal",
  }));
}

export default function PetalBurst({ petals }: { petals: PetalItem[] }) {
  if (petals.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal absolute -top-8 block"
          style={
            {
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              "--fall-duration": `${p.duration}s`,
            } as React.CSSProperties
          }
        >
          {p.shape === "sparkle" ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
          ) : p.shape === "heart" ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span
              className="block rounded-full shadow-sm"
              style={{
                width: p.size,
                height: p.size * 0.65,
                backgroundColor: p.color,
                borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

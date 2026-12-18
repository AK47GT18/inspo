"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  {
    num: "01",
    label: "Distribution Centers",
    video: "https://motiveone.com/wp-content/uploads/2026/08/motive-1.mp4",
    poster: "https://motiveone.com/wp-content/uploads/2026/08/motive-poster.webp",
  },
  {
    num: "02",
    label: "Airports",
    video: "https://motiveone.com/wp-content/uploads/2026/09/airport-1.mp4",
    poster: "https://motiveone.com/wp-content/uploads/2026/09/airport-poster-1.webp",
  },
  {
    num: "03",
    label: "Ports",
    video: "https://motiveone.com/wp-content/uploads/2026/09/dock-1.mp4",
    poster: "https://motiveone.com/wp-content/uploads/2026/09/dock-poster.webp",
  },
  {
    num: "04",
    label: "Agriculture",
    video: "https://motiveone.com/wp-content/uploads/2026/09/agriculture-1.mp4",
    poster: "https://motiveone.com/wp-content/uploads/2026/09/agriculture-poster.webp",
  },
];

const SLIDE_DURATION_MS = 6500;

export function HomeHero() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIdx]);

  const current = SLIDES[activeIdx];

  return (
    <section className="relative bg-surface-dark text-ink-inverse min-h-[calc(100vh-4rem)] flex flex-col justify-end overflow-hidden border-b border-border-dark">
      {/* Full-bleed Background Video / Poster */}
      <div className="absolute inset-0 z-0">
        <video
          key={current.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={current.poster}
          className="w-full h-full object-cover opacity-75 transition-opacity duration-surface-enter"
        >
          <source src={current.video} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/30 to-surface-dark/45"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin pb-gutter-xl flex flex-col gap-gutter-md hero-enter">
        <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse max-w-4xl text-balance">
          One partner for
          <br />
          your industrial
          <br />
          operations
        </h1>
        <p className="font-label text-label-mono uppercase text-ink-inverse/80">
          Energy, connectivity &amp; intelligence
        </p>
      </div>

      {/* Bottom 4-Sector Progress Nav Bar */}
      <div className="relative z-10 border-t border-border-dark bg-surface-dark/70 backdrop-blur-sm">
        <div
          role="tablist"
          aria-label="Featured industry sectors"
          className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex items-stretch gap-gutter-md"
        >
          {SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={slide.num}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`relative py-gutter-md text-left flex flex-col justify-between gap-gutter-sm transition-all duration-surface-enter cursor-pointer ${
                  isSelected
                    ? "flex-1 text-ink-inverse"
                    : "px-gutter-sm text-ink-muted-dark hover:text-ink-inverse"
                }`}
              >
                <span className="flex items-center gap-gutter-xs whitespace-nowrap">
                  <span className="font-label text-label-mono tabular-nums">
                    {slide.num}
                  </span>
                  {isSelected && (
                    <span className="font-label text-label-sm uppercase hero-enter">
                      {slide.label}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="block w-full h-0.5 bg-border-dark overflow-hidden"
                >
                  {isSelected && (
                    <span
                      key={activeIdx}
                      className="block h-full bg-ink-inverse origin-left"
                      style={{
                        animation: `motive-progress-fill ${SLIDE_DURATION_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

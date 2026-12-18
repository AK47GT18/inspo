"use client";

import { useEffect, useRef, useState } from "react";

const REVENUE_POINTS = [
  { year: "2006", x: 0, y: 470, pct: 0 },
  { year: "2008", x: 100, y: 461, pct: 110 },
  { year: "2012", x: 330, y: 434, pct: 285 },
  { year: "2014", x: 450, y: 408, pct: 490 },
  { year: "2016", x: 560, y: 386, pct: 760 },
  { year: "2018", x: 660, y: 366, pct: 1140 },
  { year: "2022", x: 1005, y: 285, pct: 1790 },
  { year: "2024", x: 1215, y: 133, pct: 2210 },
  { year: "today", x: 1500, y: 16, pct: 2518 },
];

export function HomeRevenueChart() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayPct, setDisplayPct] = useState(0);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
          if (prefersReduced) {
            setDisplayPct(2518);
            setActiveIdx(REVENUE_POINTS.length - 1);
            return;
          }
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplayPct(Math.round(eased * 2518));
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              setActiveIdx(REVENUE_POINTS.length - 1);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentIdx = activeIdx ?? REVENUE_POINTS.length - 1;
  const active = REVENUE_POINTS[currentIdx];
  const shownPct =
    activeIdx === null ? displayPct : active.pct;

  return (
    <section
      ref={sectionRef}
      className="bg-surface-dark text-ink-inverse py-section border-b border-border-dark"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-mono uppercase text-ink-muted-dark">
              total revenue
              <br />
              from 2006 to now
            </span>
            <div className="flex items-baseline gap-gutter-md">
              <span className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse tabular-nums">
                {shownPct.toLocaleString()}%
              </span>
              <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                since 2006
              </span>
            </div>
          </div>

          <span className="font-display text-headline-lg text-ink-muted-dark tabular-nums">
            {activeIdx === null
              ? hasAnimated
                ? "2026"
                : "2006"
              : active.year === "today"
              ? "2026"
              : active.year}
          </span>
        </div>

        {/* Motive Revenue Curve SVG */}
        <div className="relative border-b border-border-dark pt-gutter-lg">
          <svg
            viewBox="0 0 1500 480"
            className="w-full h-56 sm:h-72 lg:h-80 overflow-visible"
            role="img"
            aria-label="Motive revenue growth curve from 2006 to 2026 showing 2,518% growth"
          >
            <defs>
              <linearGradient id="motive-rev-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F25C19" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F25C19" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 470 L 100 461 L 210 457 L 330 434 L 450 408 L 560 386 L 660 366 L 770 342 L 880 316 L 1005 285 L 1075 240 L 1150 185 L 1215 133 L 1270 110 L 1330 88 L 1395 67 L 1440 52 L 1500 16 L 1500 480 L 0 480 Z"
              fill="url(#motive-rev-glow)"
              className="transition-opacity duration-700"
              style={{ opacity: hasAnimated ? 1 : 0 }}
            />
            <path
              d="M 0 470 L 100 461 L 210 457 L 330 434 L 450 408 L 560 386 L 660 366 L 770 342 L 880 316 L 1005 285 L 1075 240 L 1150 185 L 1215 133 L 1270 110 L 1330 88 L 1395 67 L 1440 52 L 1500 16"
              fill="none"
              stroke="#F25C19"
              strokeWidth="3"
              pathLength={1000}
              vectorEffect="non-scaling-stroke"
              style={{
                strokeDasharray: 1000,
                strokeDashoffset: hasAnimated ? 0 : 1000,
                transition: "stroke-dashoffset 1400ms cubic-bezier(0.2, 0, 0, 1)",
              }}
            />
            <circle
              cx={active.x}
              cy={active.y}
              r="7"
              fill="#F25C19"
              stroke="#FFFFFF"
              strokeWidth="2"
              style={{ opacity: hasAnimated ? 1 : 0, transition: "opacity 300ms ease" }}
            />
          </svg>
        </div>

        {/* Year Axis Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          {REVENUE_POINTS.map((pt, idx) => {
            const isSelected = idx === currentIdx;
            return (
              <button
                key={pt.year}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`font-label text-label-mono uppercase tabular-nums transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? "text-ink-inverse"
                    : "text-ink-muted-dark hover:text-ink-inverse"
                }`}
              >
                {pt.year}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

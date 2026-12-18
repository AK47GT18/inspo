"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollExpandMediaProps {
  src?: string;
  alt?: string;
  caption?: string;
}

const REEL_ITEMS = [
  {
    num: "01",
    label: "Distribution Centers",
    src: "https://motiveone.com/wp-content/uploads/2026/07/environment-mobile-2560.webp",
    alt: "Distribution center energy and connectivity solutions",
  },
  {
    num: "02",
    label: "Airports",
    src: "https://motiveone.com/wp-content/uploads/2026/07/0000.webp",
    alt: "Airport ground support and infrastructure solutions",
  },
  {
    num: "03",
    label: "Ports",
    src: "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Shipping-Port-IndustriesPage2.webp",
    alt: "Shipping port microgrid and private wireless solutions",
  },
  {
    num: "04",
    label: "Agriculture",
    src: "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Agriculture-IndustriesPage3.webp",
    alt: "Agricultural solar and field telemetry solutions",
  },
];

export function ScrollExpandMedia({
  src,
  alt,
  caption,
}: ScrollExpandMediaProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const maxProgressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      maxProgressRef.current = 0.5;
      setProgress(0.5);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      // Reset when scrolled back above the section so it replays cleanly on next scroll down
      if (rect.top > window.innerHeight * 0.45) {
        if (maxProgressRef.current !== 0) {
          maxProgressRef.current = 0;
          setProgress(0);
        }
        return;
      }

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      if (raw > maxProgressRef.current) {
        maxProgressRef.current = raw;
        setProgress(raw);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const items = src
    ? [{ num: "01", label: caption ?? "", src, alt: alt ?? "" }, ...REEL_ITEMS.slice(1)]
    : REEL_ITEMS;

  // Phase 1 (0 -> 0.20): expand from tiny centered frame (0.18) to full section (1.0)
  // Phase 2 (0.20 -> 0.80): full-bleed 100vw x 100vh while cycling images
  // Phase 3 (0.80 -> 1.00): shrink back to tiny centered frame (0.18) with focus rounded corners
  const expandProgress =
    progress < 0.2
      ? progress / 0.2
      : progress > 0.8
      ? Math.max(0, (1 - progress) / 0.2)
      : 1;
  const frameScale = 0.18 + expandProgress * 0.82;
  const borderRadius = Math.round((1 - expandProgress) * 32);
  const bracketOpacity = 1 - expandProgress;

  const total = items.length;
  const activeIdx = Math.min(total - 1, Math.floor(progress * total));

  return (
    <div ref={trackRef} className="relative w-full h-[260vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Expanding Frame: starts tiny in center with soft rounded brackets, fills 100% of section */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transform: `scale(${frameScale})`,
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          {/* Outer Camera Focus Corner Brackets (all 4 corners) */}
          <span
            aria-hidden="true"
            className="absolute -top-4 -left-4 z-20 w-10 h-10 border-t-[3px] border-l-[3px] border-ink-primary rounded-tl-3xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute -top-4 -right-4 z-20 w-10 h-10 border-t-[3px] border-r-[3px] border-ink-primary rounded-tr-3xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 z-20 w-10 h-10 border-b-[3px] border-l-[3px] border-ink-primary rounded-bl-3xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 z-20 w-10 h-10 border-b-[3px] border-r-[3px] border-ink-primary rounded-br-3xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />

          {/* Inner Opposite-Corner Focus Brackets */}
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 z-20 w-6 h-6 border-t-2 border-l-2 border-ink-inverse/85 rounded-tl-2xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-20 w-6 h-6 border-t-2 border-r-2 border-ink-inverse/85 rounded-tr-2xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 z-20 w-6 h-6 border-b-2 border-l-2 border-ink-inverse/85 rounded-bl-2xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-20 w-6 h-6 border-b-2 border-r-2 border-ink-inverse/85 rounded-br-2xl transition-opacity duration-300"
            style={{ opacity: bracketOpacity }}
          />

          {/* Full-Section Y-Axis Zooming & Transitioning Images */}
          <div
            className="relative w-full h-full overflow-hidden bg-surface-dark-elevated"
            style={{ borderRadius: `${borderRadius}px` }}
          >
            {items.map((item, idx) => {
              const segmentStart = idx / total;
              const segmentEnd = (idx + 1) / total;
              const local = Math.min(
                1,
                Math.max(0, (progress - segmentStart) / (segmentEnd - segmentStart))
              );
              const isActive = idx === activeIdx;
              const imgScale = isActive
                ? 1 + local * 0.1
                : idx < activeIdx
                ? 1.12
                : 0.94;
              const translateY = isActive
                ? (1 - local) * 16 - 8
                : idx < activeIdx
                ? -28
                : 28;

              return (
                <div
                  key={item.num}
                  className="absolute inset-0 transition-opacity duration-500 ease-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: `translateY(${translateY}px) scale(${imgScale})`,
                    willChange: "transform, opacity",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-transparent to-transparent"
                  />
                </div>
              );
            })}

            {/* Active Frame Label */}
            <div
              className="absolute bottom-8 left-8 right-8 z-10 flex items-center justify-between gap-gutter-md transition-opacity duration-300"
              style={{ opacity: expandProgress > 0.3 ? 1 : 0 }}
            >
              <span className="font-label text-label-mono uppercase text-ink-inverse">
                {items[activeIdx].num} / 04 · {items[activeIdx].label}
              </span>
              <div className="flex items-center gap-1.5">
                {items.map((it, idx) => (
                  <span
                    key={it.num}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx === activeIdx ? "w-6 bg-motive-orange" : "w-2 bg-ink-inverse/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

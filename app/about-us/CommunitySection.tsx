"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const IMPACT_GALLERY = [
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/impact-gallery-1.webp",
    alt: "Motive Community Involvement and Giving Back",
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/impact-gallery-2.webp",
    alt: "Motive Team Volunteering",
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/impact-gallery-3.webp",
    alt: "Motive Community Partnership Event",
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/impact-gallery-5.webp",
    alt: "Motive Nonprofit Support",
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/impact-gallery-9.webp",
    alt: "Motive Community Outreach",
  },
];

export function CommunitySection() {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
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
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);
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

  const centerFloat = progress * (IMPACT_GALLERY.length - 1);

  return (
    <section
      id="community"
      ref={trackRef}
      className="relative bg-surface px-gutter-sm lg:px-gutter-md py-gutter-md lg:h-[220vh]"
    >
      <div
        className="lg:sticky lg:top-2 lg:h-[calc(100vh-1rem)] relative bg-[#111111] text-ink-inverse rounded-xl overflow-hidden py-gutter-lg lg:py-gutter-xl flex flex-col justify-between"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='33'%3E%3Cpath fill='none' stroke='rgba(255, 255, 255, 0.06)' stroke-dasharray='4 4' d='M0 .5h32M.5 0v33'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "32px 33px",
        }}
      >
        <div className="relative z-10 max-w-[1440px] w-full h-full mx-auto px-gutter-lg lg:px-page-margin flex flex-col items-center justify-between gap-gutter-md">
          {/* Heading */}
          <h2 className="font-display text-display-lg-mobile lg:text-[64px] lg:leading-[64px] lg:tracking-[-2px] text-ink-inverse text-center max-w-3xl text-balance">
            Giving back to our community.
          </h2>

          {/* 3D Arch Crosshair Frame (.b-impact__frame) */}
          <div
            className="relative w-full h-72 sm:h-80 lg:h-[340px] bg-[#111111] border border-white/[0.06] rounded-md overflow-hidden flex items-center justify-center"
            style={{ perspective: "1400px" }}
          >
            {/* 4 Corner Brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-30 w-4 h-4 border-t border-l border-white/25 rounded-tl-md" />
            <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 z-30 w-4 h-4 border-t border-r border-white/25 rounded-tr-md" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-30 w-4 h-4 border-b border-l border-white/25 rounded-bl-md" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 z-30 w-4 h-4 border-b border-r border-white/25 rounded-br-md" />

            {/* Horizontal & Vertical Dashed Crosshair Rules */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-1/2 h-px z-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, hsla(0,0%,100%,.12) 0 5px, transparent 5px 10px)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-px z-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, hsla(0,0%,100%,.12) 0 5px, transparent 5px 10px)",
              }}
            />

            {/* 3D Curved Carousel: Left dips under, Center is highest, Right rises up */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              {IMPACT_GALLERY.map((item, idx) => {
                const offset = idx - centerFloat;
                const absOffset = Math.abs(offset);
                const translateX = offset * 215;
                const translateY =
                  offset < 0 ? absOffset * 34 : offset * 20;
                const translateZ = -absOffset * 110;
                const rotateY = Math.max(-34, Math.min(34, offset * -13));
                const scale = Math.max(0.7, 1.04 - absOffset * 0.14);
                const opacity = Math.max(0.28, 1 - absOffset * 0.23);
                const zIndex = Math.round(30 - absOffset * 5);

                return (
                  <figure
                    key={item.src}
                    className="absolute w-40 sm:w-48 lg:w-52 aspect-[232/253] overflow-hidden rounded-xl border border-white/15 bg-surface-dark-elevated shadow-2xl"
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      willChange: "transform, opacity",
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                );
              })}
            </div>
          </div>

          {/* Footnote + READ MORE Button */}
          <div className="flex flex-col items-center text-center gap-gutter-sm max-w-xl">
            <p className="font-headline text-title-md text-ink-inverse text-balance">
              Through partnerships, fundraising, and charitable events, we are proud to work with nonprofit organizations that support our local community.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs border border-white/25 text-ink-inverse font-label text-label-sm uppercase hover:bg-surface hover:text-ink-primary transition-colors duration-state-change"
            >
              <span>READ MORE</span>
              <span
                className="material-symbols-outlined text-[15px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                north_east
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const STRIP_ITEMS = [
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/about-gallery-1.webp",
    alt: "Photo of two Motive construction employees",
    near: false,
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/about-gallery-2.webp",
    alt: "Photo of Motive industrial batteries and chargers in a warehouse",
    near: true,
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Hero-Image.webp",
    alt: "Photo of Motive equipment in an industrial warehouse",
    isCenter: true,
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/about-gallery-3.webp",
    alt: "Photo of a Motive employee in a distribution center",
    near: true,
  },
  {
    src: "https://motiveone.com/wp-content/uploads/2026/08/about-gallery-4.webp",
    alt: "Photo of a Motive employee checking the equipment",
    near: false,
  },
];

export function AboutHero() {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setProgress(1);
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

  const expand = Math.min(1, progress / 0.72);
  const sideOpacity = Math.max(0, 1 - expand * 1.6);
  const centerScale = 0.24 + expand * 0.76;

  return (
    <section
      ref={trackRef}
      className="relative bg-[#111111] text-ink-inverse lg:h-[220vh] border-b border-border-dark"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex flex-col justify-between py-gutter-xl">
        {/* Top Heading */}
        <div
          className="relative z-20 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin pt-gutter-xl flex flex-col items-center text-center gap-gutter-md"
          style={{
            opacity: Math.max(0, 1 - expand * 1.25),
            transform: `translateY(${-expand * 32}px)`,
          }}
        >
          <span className="font-label text-label-mono uppercase text-ink-muted-dark hero-enter">
            About Us
          </span>
          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse max-w-4xl text-balance hero-enter-delay-1">
            Industrial power with
            <br />
            human values.
          </h1>
        </div>

        {/* 5-Photo Horizontal Strip + Expanding Center Figure */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center">
          {/* 5-Photo Strip */}
          <div
            className="max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-center"
            style={{ opacity: sideOpacity }}
          >
            {STRIP_ITEMS.map((item, idx) => (
              <figure
                key={item.src}
                className={`overflow-hidden rounded-sm border border-white/10 aspect-[16/10] bg-surface-dark-elevated ${
                  idx === 4 ? "hidden lg:block" : ""
                } ${item.isCenter ? "opacity-0 lg:opacity-100" : ""}`}
                style={{
                  transform:
                    idx < 2
                      ? `translateX(${-expand * 90}px)`
                      : idx > 2
                      ? `translateX(${expand * 90}px)`
                      : undefined,
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </figure>
            ))}
          </div>

          {/* Center Hero Image Expanding Full-Bleed on Scroll */}
          <figure
            className="absolute inset-0 overflow-hidden bg-surface-dark-elevated pointer-events-none"
            style={{
              transform: `scale(${centerScale})`,
              borderRadius: `${Math.round((1 - expand) * 20)}px`,
              opacity: expand > 0.04 ? 1 : 0,
              willChange: "transform, opacity",
            }}
          >
            <img
              src="https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Hero-Image.webp"
              alt="Photo of Motive equipment in an industrial warehouse"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-[#111111]/40"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

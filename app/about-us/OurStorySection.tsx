"use client";

import { useEffect, useRef, useState } from "react";
import { MotiveMarkSmall } from "../components/MotiveMark";

const STORY_CARDS = [
  {
    id: "energy",
    logo: "https://motiveone.com/wp-content/uploads/2026/08/our-story-energy.webp",
    alt: "Motive Energy",
    desc: "Solar, industrial batteries & chargers, automotive batteries, energy credits, and maintenance.",
    // Desktop radial offsets around center (in % from center)
    pos: "lg:top-[12%] lg:left-[8%]",
    convergeX: 160,
    convergeY: 110,
  },
  {
    id: "infra",
    logo: "https://motiveone.com/wp-content/uploads/2026/08/our-story-infra.webp",
    alt: "Motive Infrastructure",
    desc: "Engineering, procurement, construction, telecom infrastructure, and field execution.",
    pos: "lg:top-[14%] lg:right-[8%]",
    convergeX: -160,
    convergeY: 110,
  },
  {
    id: "service",
    logo: "https://motiveone.com/wp-content/uploads/2026/08/our-story-service.svg",
    alt: "Motive Managed Services",
    desc: "Managed IT, cybersecurity, network operations, monitoring, and support.",
    pos: "lg:bottom-[14%] lg:left-[10%]",
    convergeX: 150,
    convergeY: -100,
  },
  {
    id: "act",
    logo: "https://motiveone.com/wp-content/uploads/2026/08/our-story-act.webp",
    alt: "ACT Chargers — Founded 2008",
    desc: "Industrial charging technology, battery intelligence, and fleet performance systems.",
    pos: "lg:bottom-[16%] lg:right-[24%]",
    convergeX: -70,
    convergeY: -110,
  },
  {
    id: "gxc",
    logo: "https://motiveone.com/wp-content/uploads/2026/08/our-story-gxc.webp",
    alt: "GXC — Acquired 2024",
    desc: "Private LTE and 5G connectivity for industrial and commercial environments.",
    pos: "lg:top-[44%] lg:right-[5%]",
    convergeX: -180,
    convergeY: 0,
  },
];

export function OurStorySection() {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setProgress(0);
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

  // Phase 1 (0 -> 0.34): floating cards converge all the way into the center Motive mark first
  const converge = Math.min(1, progress / 0.34);
  const cardsFade = Math.max(0, 1 - Math.max(0, (progress - 0.28) / 0.1));
  // Phase 2 (0.36 -> 0.56): One Motive reveal completes before Our Values rises over it (0.50 -> 1.00)
  const reveal = Math.min(1, Math.max(0, (progress - 0.36) / 0.2));

  return (
    <section
      ref={trackRef}
      className="relative z-10 bg-surface text-ink-primary lg:h-[300vh]"
    >
      <div
        className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex flex-col justify-center py-section lg:py-0"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='33'%3E%3Cpath fill='none' stroke='rgba(0, 0, 0, 0.06)' stroke-dasharray='4 4' d='M0 .5h32M.5 0v33'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "32px 33px",
        }}
      >
        <div className="relative max-w-[1440px] w-full h-full mx-auto px-gutter-lg lg:px-page-margin flex flex-col items-center justify-center gap-gutter-xl">
          {/* Center Intro Heading */}
          <div
            className="relative z-10 flex flex-col items-center text-center gap-gutter-sm max-w-2xl transition-opacity duration-300"
            style={{ opacity: cardsFade }}
          >
            <p className="font-label text-label-mono uppercase text-ink-muted">
              Our Story
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-ink-primary text-balance">
              {progress < 0.25 ? "One company." : "Countless capabilities."}
            </h2>
            <div className="pt-gutter-xs text-ink-primary opacity-80">
              <MotiveMarkSmall />
            </div>
          </div>

          {/* 5 Floating Logo Cards: join at center first before fading into the reveal */}
          <div
            className="relative z-20 w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:block lg:static"
            style={{ opacity: cardsFade }}
          >
            {STORY_CARDS.map((card) => (
              <div
                key={card.id}
                className={`lg:absolute ${card.pos} lg:w-64`}
                style={{
                  transform: `translate3d(${card.convergeX * 1.45 * converge}px, ${card.convergeY * 1.45 * converge}px, 0) scale(${1 - converge * 0.35})`,
                  willChange: "transform",
                }}
              >
                <article className="bg-surface border border-border-subtle rounded-xs p-4 shadow-[10px_24px_44px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-6">
                  <figure className="h-7 flex items-center">
                    <img
                      src={card.logo}
                      alt={card.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto object-contain object-left"
                    />
                  </figure>
                  <p className="font-label text-label-mono uppercase text-ink-muted text-[11px] leading-4">
                    {card.desc}
                  </p>
                </article>
              </div>
            ))}
          </div>

          {/* Phase 2: One Motive Full-Bleed Facility Reveal */}
          <div
            className="lg:absolute lg:inset-0 z-30 flex items-center justify-center overflow-hidden rounded-sm lg:rounded-none"
            style={{
              opacity: reveal,
              transform: `scale(${0.86 + reveal * 0.14})`,
              pointerEvents: reveal > 0.3 ? "auto" : "none",
              willChange: "transform, opacity",
            }}
          >
            <img
              src="https://motiveone.com/wp-content/uploads/2026/08/about-final.webp"
              alt="Aerial photograph of a Motive facility"
              className="w-full h-72 sm:h-96 lg:h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-surface-dark/35 to-surface-dark/45"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-gutter-lg gap-gutter-md">
              <p
                className="font-label text-label-mono uppercase text-ink-inverse/80 transition-all duration-500"
                style={{
                  opacity: reveal,
                  transform: `translateY(${(1 - reveal) * 20}px)`,
                }}
              >
                we are Motive
              </p>
              <h2
                className="font-display text-headline-md lg:text-display-lg text-ink-inverse max-w-4xl text-balance transition-all duration-500"
                style={{
                  opacity: reveal,
                  transform: `translateY(${(1 - reveal) * 32}px)`,
                }}
              >
                The expertise, talents, and passions of our teams come together as
              </h2>
              <span
                className="font-display text-display-lg-mobile lg:text-display-xl text-motive-orange transition-all duration-500"
                style={{
                  opacity: Math.min(1, Math.max(0, (reveal - 0.2) / 0.45)),
                  transform: `scale(${0.92 + Math.min(1, Math.max(0, (reveal - 0.2) / 0.45)) * 0.08})`,
                }}
              >
                One Motive.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

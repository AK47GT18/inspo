"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedCounter } from "./AnimatedCounter";

const IMPACT_METRICS = [
  {
    target: 1.1,
    decimals: 1,
    prefix: "",
    suffix: "B",
    label: "DATA EVENTS RECORDED",
    desc: "Our network of over 86,000 chargers delivers data to help inform your business decisions.",
  },
  {
    target: 235,
    decimals: 0,
    prefix: "",
    suffix: "M",
    label: "KWHRS TOTAL ENERGY SAVED",
    desc: "Avoid using energy from the grid and extend the life of your facilities.",
  },
  {
    target: 349,
    decimals: 0,
    prefix: "",
    suffix: "M",
    label: "LBS CO2 SAVED",
    desc: "Lower your carbon footprint and introduce greater sustainability to your operations.",
  },
  {
    target: 40,
    decimals: 0,
    prefix: "MWK ",
    suffix: "M+",
    label: "ENERGY SAVINGS EVERY YEAR",
    desc: "Reduce unnecessary costs and increase savings with more efficient energy solutions.",
  },
];

export function ImpactSection() {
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

  return (
    <section
      ref={trackRef}
      className="relative bg-[#111111] text-ink-inverse lg:h-[300vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Animated Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://motiveone.com/wp-content/uploads/2026/08/about_poster.webp"
            className="w-full h-full object-cover"
          >
            <source
              src="https://motiveone.com/wp-content/uploads/2026/08/about_x264_crf23.mp4"
              type="video/mp4"
            />
          </video>
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#111111]"
            aria-hidden="true"
          />
        </div>

        {/* Marquee Strip */}
        <div className="relative z-10 border-b border-white/10 overflow-hidden py-gutter-sm">
          <div className="flex whitespace-nowrap motive-marquee-track w-max">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                aria-hidden={i > 0}
                className="font-label text-label-mono uppercase text-ink-inverse/75 px-gutter-xl"
              >
                Our impact
              </span>
            ))}
          </div>
        </div>

        {/* Main Stuck Content: Left Heading + Right Staggered 2x2 Frosted Glass Cards */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl flex-1 flex flex-col lg:flex-row justify-between items-center gap-gutter-xl">
          <div className="lg:w-[41%] flex flex-col gap-gutter-md">
            <span className="font-label text-label-mono uppercase text-ink-inverse/80">
              Our impact
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse text-balance">
              Intelligence that produces actionable insights — that drive stronger business decisions.
            </h2>
          </div>

          <ul className="lg:w-[49.3%] grid grid-cols-1 sm:grid-cols-2 gap-3 auto-rows-fr w-full">
            {IMPACT_METRICS.map((metric, idx) => {
              const start = 0.08 + idx * 0.2;
              const local = Math.min(1, Math.max(0, (progress - start) / 0.3));
              const translateY = (1 - local) * 64;

              return (
                <li
                  key={metric.label}
                  className="rounded-md bg-white/[0.08] backdrop-blur-3xl p-gutter-lg flex flex-col justify-between gap-gutter-xl min-h-[210px] transition-all duration-700 ease-out"
                  style={{
                    opacity: local,
                    transform: `translateY(${translateY}px)`,
                    willChange: "transform, opacity",
                  }}
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-inverse tabular-nums">
                      <AnimatedCounter
                        target={metric.target}
                        decimals={metric.decimals}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                        duration={2200}
                        trigger={local > 0.12}
                      />
                    </h3>
                    <h4 className="font-label text-label-mono uppercase text-ink-inverse">
                      {metric.label}
                    </h4>
                  </div>
                  <p className="font-body text-body-sm text-ink-inverse/70 text-pretty">
                    {metric.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

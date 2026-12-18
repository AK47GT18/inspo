"use client";

import { useState } from "react";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2000",
    title: "Bob Istwan becomes owner and CEO of Motive Companies.",
    desc: "Motive brings together operators, engineers, technicians, service teams, and specialists across energy, connectivity, infrastructure, and managed operations.",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=1200&q=80",
    alt: "Motive executive leadership",
  },
  {
    year: "2008",
    title: "Advanced Charging Technologies is founded.",
    desc: "With a comprehensive suite of smart industrial products and services, ACT integrates data to maximize utility and streamline battery and charger management.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Timeline_ACT-1.webp",
    alt: "Advanced Charging Technologies industrial facility",
  },
  {
    year: "2020",
    title: "DS Energy Solutions joins Motive Energy Telecommunications.",
    desc: "Motive's acquisition of DS Energy Solutions allows Motive to offer its customers a turnkey power solution with greater depth and knowledge of solar energy storage solutions.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Timeline_DS-Energy-Solutions-1.webp",
    alt: "Solar energy storage installation",
  },
  {
    year: "2024",
    title: "Motive acquires GXC.",
    desc: "This allows Motive to enhance its connectivity solutions and deliver advanced 5G network services to a broad range of industrial customers.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Timeline_GXC-Private-Wireless-1.webp",
    alt: "GXC Private Wireless headquarters",
  },
  {
    year: "2025",
    title: "ACT acquires Resonant Link.",
    desc: "ACT expands its charging portfolio with Resonant Link's advanced wireless power technology, reinforcing efficiency, adaptability, and performance for Material Handling Equipment and Ground Support Equipment industries.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Industrial-Batteries-Chargers-ACTintelligent-Battview-III-Main.webp",
    alt: "Industrial wireless charging systems",
  },
];

const RULER_TICKS: { year: string; milestoneIndex?: number }[] = [
  { year: "2000", milestoneIndex: 0 },
  { year: "2002" },
  { year: "2004" },
  { year: "2006" },
  { year: "2008", milestoneIndex: 1 },
  { year: "2010" },
  { year: "2012" },
  { year: "2014" },
  { year: "2016" },
  { year: "2018" },
  { year: "2020", milestoneIndex: 2 },
  { year: "2022" },
  { year: "2024", milestoneIndex: 3 },
  { year: "2025", milestoneIndex: 4 },
];

export function HistoryTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);

  const select = (idx: number) => {
    setActiveIdx((idx + MILESTONES.length) % MILESTONES.length);
  };

  const current = MILESTONES[activeIdx];
  const next = MILESTONES[(activeIdx + 1) % MILESTONES.length];

  return (
    <section className="bg-surface-stone text-ink-primary py-section border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
        {/* Header & Steppers */}
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-title-lg text-ink-primary">
            The History of Motive
          </h2>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => select(activeIdx - 1)}
              aria-label="Previous milestone"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface text-ink-primary hover:bg-surface-pill-light transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => select(activeIdx + 1)}
              aria-label="Next milestone"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface text-ink-primary hover:bg-surface-pill-light transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Active Milestone Card + Preview Next Milestone */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <article
            key={current.year}
            className="lg:col-span-8 bg-surface border border-border-subtle rounded-sm p-gutter-lg lg:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch hero-enter"
          >
            <div className="md:col-span-6 flex flex-col justify-between gap-gutter-lg">
              <span className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary tabular-nums">
                {current.year}
              </span>
              <h3 className="font-headline text-headline-md text-ink-primary text-balance">
                {current.title}
              </h3>
            </div>
            <div className="md:col-span-6 flex flex-col justify-between gap-gutter-md">
              <img
                src={current.image}
                alt={current.alt}
                className="w-full h-56 object-cover rounded-sm"
              />
              <p className="font-body text-body-sm text-ink-muted text-pretty">
                {current.desc}
              </p>
            </div>
          </article>

          <button
            type="button"
            onClick={() => select(activeIdx + 1)}
            className="lg:col-span-4 text-left bg-surface-card-light border border-border-subtle rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg hover:bg-surface transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-display text-display-xl-mobile lg:text-display-xl text-ink-muted tabular-nums">
              {next.year}
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-ink-primary text-balance">
                {next.title}
              </h3>
              <span className="font-label text-label-mono uppercase text-ink-muted">
                Next Milestone →
              </span>
            </div>
          </button>
        </div>

        {/* Chronological Ruler Tabs */}
        <div className="border-t border-border-subtle pt-gutter-md">
          <div
            role="tablist"
            aria-label="History milestones"
            className="flex flex-wrap items-center justify-between gap-gutter-md"
          >
            {RULER_TICKS.map((tick) => {
              if (tick.milestoneIndex === undefined) {
                return (
                  <span
                    key={tick.year}
                    className="hidden sm:inline font-label text-label-sm text-ink-muted tabular-nums"
                  >
                    {tick.year}
                  </span>
                );
              }
              const isSelected = tick.milestoneIndex === activeIdx;
              return (
                <button
                  key={tick.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => select(tick.milestoneIndex!)}
                  className={`font-label text-label-sm pt-gutter-xs tabular-nums transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? "text-ink-primary border-t-2 border-primary"
                      : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {tick.year}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

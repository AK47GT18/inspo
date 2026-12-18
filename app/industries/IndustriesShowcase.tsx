"use client";

import Link from "next/link";
import { useState } from "react";

const SECTORS = [
  {
    num: "01",
    id: "distribution-centers",
    title: "Distribution Centers",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/environment-mobile-2560.webp",
    alt: "3D rendering of a warehouse, illustrating the range of distribution center energy and connectivity solutions that Motive offers",
  },
  {
    num: "02",
    id: "airports",
    title: "Airports",
    image: "https://motiveone.com/wp-content/uploads/2026/07/0000.webp",
    alt: "3D rendering of an airport operation, showcasing the range of industrial airport energy and connectivity solutions offered by Motive",
  },
  {
    num: "03",
    id: "ports",
    title: "Ports",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Shipping-Port-IndustriesPage2.webp",
    alt: "3D rendering of a shipping port, showcasing the port energy and connectivity solutions that Motive designs and deploys in maritime operations",
  },
  {
    num: "04",
    id: "agriculture",
    title: "Agriculture",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Agriculture-IndustriesPage3.webp",
    alt: "3D rendering of an agricultural operation, showcasing the agriculture energy and connectivity solutions designed, developed, and deployed by Motive",
  },
];

export function IndustriesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SECTORS[activeIdx];

  return (
    <section
      id={current.id}
      className="relative bg-surface-dark text-ink-inverse min-h-[82vh] flex flex-col justify-between overflow-hidden border-b border-border-dark"
    >
      {/* Full-bleed 3D Industry Render */}
      <div className="absolute inset-0 z-0">
        <img
          key={current.image}
          src={current.image}
          alt={current.alt}
          className="w-full h-full object-cover opacity-80 hero-enter"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/30 to-surface-dark/50"
        />
      </div>

      {/* Active Sector Title + Explore CTA */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin pt-section flex flex-col gap-gutter-md">
        <span className="font-label text-label-mono uppercase text-motive-orange tabular-nums">
          {current.num} / 04
        </span>
        <h2
          key={current.title}
          className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse max-w-2xl text-balance hero-enter"
        >
          {current.title}
        </h2>
        <div className="pt-gutter-xs">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase hover:bg-surface-stone transition-colors duration-state-change"
          >
            <span>explore more</span>
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              north_east
            </span>
          </Link>
        </div>
      </div>

      {/* Bottom 4-Sector Switcher */}
      <div className="relative z-10 border-t border-border-dark bg-surface-dark/75 backdrop-blur-sm">
        <div
          role="tablist"
          aria-label="Industries showcase"
          className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-2 lg:grid-cols-4 divide-x divide-border-dark"
        >
          {SECTORS.map((sector, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={sector.num}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`relative py-gutter-md px-gutter-md text-left flex items-center gap-gutter-sm transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? "text-ink-inverse"
                    : "text-ink-muted-dark hover:text-ink-inverse"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-0.5 transition-colors duration-state-change ${
                    isSelected ? "bg-ink-inverse" : "bg-transparent"
                  }`}
                />
                <span className="font-label text-label-mono tabular-nums text-motive-orange">
                  {sector.num}
                </span>
                <span className="font-label text-label-sm uppercase">
                  {sector.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

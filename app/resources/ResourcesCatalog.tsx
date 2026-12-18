"use client";

import Link from "next/link";
import { useState } from "react";

type ResourceType = "all" | "Case Study" | "News" | "Guide";

const ARTICLES = [
  {
    type: "Case Study" as const,
    date: "December 1, 2026",
    title:
      "How GXC's Private 5G Network Ensured Complete Coverage Across 450 Acres of Kraemer's Nursery",
    summary:
      "Eliminating outdoor wireless dead zones for real-time inventory, telemetry, and mobile handhelds across a 450-acre agricultural campus.",
    tag: "Agriculture · Private Wireless",
  },
  {
    type: "Case Study" as const,
    date: "November 14, 2026",
    title:
      "Driving Automation-Grade Wireless Reliability Inside High-Density Distribution Centers",
    summary:
      "Supporting AGVs, barcode scanners, and warehouse management systems with zero handoff drops using GXC Onyx private cellular.",
    tag: "Distribution Centers · Connectivity",
  },
  {
    type: "Guide" as const,
    date: "October 28, 2026",
    title:
      "Capturing Clean Energy Credits & Utility Rebates for Fleet Electrification",
    summary:
      "A practical framework for modeling SmartRebates, LCFS credits, and BESS + solar ROI across multi-site industrial portfolios.",
    tag: "Energy · Sustainable Solutions",
  },
  {
    type: "News" as const,
    date: "October 5, 2026",
    title:
      "ACT Expands Wireless Charging Portfolio with Resonant Link Acquisition",
    summary:
      "Bringing high-efficiency, maintenance-free wireless power to Material Handling Equipment and Airport Ground Support fleets.",
    tag: "ACT Chargers · Airports",
  },
];

export function ResourcesCatalog() {
  const [filter, setFilter] = useState<ResourceType>("all");

  const visible =
    filter === "all"
      ? ARTICLES
      : ARTICLES.filter((a) => a.type === filter);

  return (
    <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border-subtle pb-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {(["all", "Case Study", "News", "Guide"] as ResourceType[]).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
                className={`px-gutter-md py-gutter-xs rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change cursor-pointer ${
                  filter === t
                    ? "bg-primary text-on-primary"
                    : "bg-surface-pill-light text-ink-primary border border-border-subtle hover:bg-surface-stone"
                }`}
              >
                {t === "all" ? "All" : t === "Case Study" ? "Case Studies" : `${t}s`}
              </button>
            ))}
          </div>
          <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
            showing {visible.length} resources
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {visible.map((res) => (
            <article
              key={res.title}
              className="bg-surface-card-light border border-border-subtle rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-xl hover:border-primary/40 transition-colors duration-state-change hero-enter"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-mono uppercase text-motive-orange">
                    {res.type}
                  </span>
                  <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                    {res.date}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-ink-primary text-balance">
                  {res.title}
                </h2>
                <p className="font-body text-body-sm text-ink-muted text-pretty">
                  {res.summary}
                </p>
              </div>
              <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle">
                <span className="font-label text-label-mono uppercase text-ink-muted">
                  {res.tag}
                </span>
                <Link
                  href="/contact"
                  className="font-label text-label-sm uppercase text-ink-primary hover:underline"
                >
                  Read Article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

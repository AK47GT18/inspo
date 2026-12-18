"use client";

import Link from "next/link";
import { useState } from "react";

const CAPABILITIES = [
  {
    num: "01",
    name: "Energy",
    headline: "Powering more efficient processes.",
    cta: "explore Energy solutions",
    href: "/products-services#energy",
    accent: "bg-motive-orange",
    items: [
      "Sustainable Solutions (Solar, BESS + EMS, EVSE Level 2 & 3)",
      "Industrial Batteries & High-Frequency Fleet Chargers (ACT)",
      "Automotive & Commercial Batteries + Route Services",
      "Energy Credits & SmartRebates Capture",
    ],
  },
  {
    num: "02",
    name: "Connectivity",
    headline: "Connecting systems across your business.",
    cta: "explore Connectivity solutions",
    href: "/products-services#gxc",
    accent: "bg-motive-blue",
    items: [
      "Private Wireless Networks (GXC Onyx Private 5G & LTE)",
      "Managed IT Infrastructure & Cloud Productivity",
      "Cybersecurity Tools & EDR/MDR Monitoring",
      "24/7 U.S.-Based Network Operations Center (NOC)",
    ],
  },
  {
    num: "03",
    name: "Infrastructure",
    headline: "Building the backbone of your operations.",
    cta: "explore Infrastructure solutions",
    href: "/products-services#services",
    accent: "bg-primary",
    items: [
      "Pre-Construction Engineering & RF Site Surveys",
      "Permitting, Utility Coordination & Load Modeling",
      "Turnkey EPC Construction & Telecom Tower Builds",
      "Multi-Site Field Commissioning & Preventive Maintenance",
    ],
  },
];

export function SolutionsCapabilities() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAPABILITIES[activeIdx];

  return (
    <div className="flex flex-col gap-gutter-xl pt-gutter-lg border-t border-border-subtle">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-mono uppercase text-ink-muted">
            OUR CAPABILITIES
          </span>
          <p className="font-body text-body-md text-ink-muted text-pretty">
            We are an EPC that works with you to design and deploy turnkey energy, connectivity, and infrastructure solutions that increase efficiency and maximize your ROI.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Interactive 3-Pillar Selector */}
          <div
            role="tablist"
            aria-label="Motive solution capabilities"
            className="grid grid-cols-3 border border-border-subtle rounded-sm divide-x divide-border-subtle bg-surface-card-light"
          >
            {CAPABILITIES.map((cap, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={cap.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`p-gutter-md text-left flex items-center justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "text-ink-primary hover:bg-surface-stone"
                  }`}
                >
                  <span className="flex items-center gap-gutter-xs">
                    <span className="font-label text-label-mono tabular-nums">
                      {cap.num}
                    </span>
                    <span className="font-headline text-title-md">
                      {cap.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Capability Panel */}
          <div
            key={current.num}
            role="tabpanel"
            className="bg-surface-card-light border border-border-subtle rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg hero-enter"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-md">
              <span className="font-label text-label-mono tabular-nums text-ink-muted">
                {current.num} /03
              </span>
              <span className={`w-3 h-3 rounded-full ${current.accent}`} aria-hidden="true" />
            </div>

            <h2 className="font-headline text-headline-md text-ink-primary text-balance">
              {current.headline}
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {current.items.map((item) => (
                <li
                  key={item}
                  className="bg-surface border border-border-subtle rounded-xs p-gutter-md font-body text-body-sm text-ink-primary flex items-start gap-gutter-sm"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-motive-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <Link
                href={current.href}
                className="group inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change"
              >
                <span>{current.cta}</span>
                <span
                  className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

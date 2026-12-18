"use client";

import Link from "next/link";
import { useState } from "react";

type TypeFilter = "all" | "Product" | "Service";
type NeedFilter = "all" | "Energy" | "Connectivity" | "Infrastructure";
type IndustryFilter =
  | "all"
  | "Agriculture"
  | "Airports"
  | "Distribution Centers"
  | "Ports";
type SortOrder = "newest" | "oldest" | "az" | "za";

interface CatalogItem {
  id: string;
  order: number;
  type: Exclude<TypeFilter, "all">;
  need: Exclude<NeedFilter, "all">;
  industries: Exclude<IndustryFilter, "all">[];
  eyebrow: string;
  dotColor: string;
  title: string;
  image: string;
}

const ITEMS: CatalogItem[] = [
  {
    id: "surveillance",
    order: 1,
    type: "Product",
    need: "Connectivity",
    industries: ["Distribution Centers", "Ports", "Airports"],
    eyebrow: "Connectivity · Monitoring",
    dotColor: "bg-motive-blue",
    title: "Surveillance Systems",
    image: "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
  {
    id: "industrial-batteries",
    order: 2,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Airports"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Industrial Batteries",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Deka-Fast-Charge-2-min.webp",
  },
  {
    id: "act-quantum-3",
    order: 3,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Airports"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "ACT Quantum 3 Charger",
    image: "https://motiveone.com/wp-content/uploads/2026/07/SKECHERS-WAREHOUSE-9-1-scaled.webp",
  },
  {
    id: "act-quantum-2",
    order: 4,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Airports"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "ACT Quantum 2 Charger",
    image: "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Industrial-Batteries-Chargers-ACTintelligent-Battview-III-Main.webp",
  },
  {
    id: "cpo-batteries",
    order: 5,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Certified Pre-Owned Batteries",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Industrial-Batterial_Accessories-Parts.webp",
  },
  {
    id: "lithium-ion",
    order: 6,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Airports", "Ports"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Lithium Ion Batteries",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Industrial-Batterial_Battery-Handling-Equipment.webp",
  },
  {
    id: "monitoring",
    order: 7,
    type: "Service",
    need: "Energy",
    industries: ["Distribution Centers", "Agriculture", "Ports"],
    eyebrow: "Energy · Sustainable Solutions",
    dotColor: "bg-motive-orange",
    title: "Monitoring",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Motive_Sustainable-Solutions_Monitoring.webp",
  },
  {
    id: "smart-rebates",
    order: 8,
    type: "Service",
    need: "Energy",
    industries: ["Distribution Centers", "Ports", "Airports", "Agriculture"],
    eyebrow: "Energy · Energy Credits",
    dotColor: "bg-motive-orange",
    title: "Smart Rebates",
    image: "https://motiveone.com/wp-content/uploads/2026/09/bison-capital.webp",
  },
  {
    id: "shop-services",
    order: 9,
    type: "Service",
    need: "Energy",
    industries: ["Distribution Centers"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Shop Services",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Industrial-Batterial_Shop-Services.webp",
  },
  {
    id: "battery-recycling",
    order: 10,
    type: "Service",
    need: "Energy",
    industries: ["Distribution Centers", "Airports"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Industrial Battery Recycling",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Industrial-Batterial_Field-Services.webp",
  },
  {
    id: "battery-rentals",
    order: 11,
    type: "Service",
    need: "Energy",
    industries: ["Distribution Centers"],
    eyebrow: "Energy · Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    title: "Battery Rentals",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Industrial-Batterial_Maintenance-Services.webp",
  },
  {
    id: "cybersecurity-monitoring",
    order: 12,
    type: "Service",
    need: "Connectivity",
    industries: ["Distribution Centers", "Airports", "Ports"],
    eyebrow: "Connectivity · Monitoring",
    dotColor: "bg-motive-blue",
    title: "Cybersecurity Monitoring",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
  },
  {
    id: "bess",
    order: 13,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Ports", "Agriculture", "Airports"],
    eyebrow: "Energy · Sustainable Solutions",
    dotColor: "bg-motive-orange",
    title: "BESS",
    image: "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
  },
  {
    id: "solar",
    order: 14,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Agriculture"],
    eyebrow: "Energy · Sustainable Solutions",
    dotColor: "bg-motive-orange",
    title: "Solar",
    image: "https://motiveone.com/wp-content/uploads/2026/07/solar.webp",
  },
  {
    id: "evse",
    order: 15,
    type: "Product",
    need: "Energy",
    industries: ["Distribution Centers", "Airports", "Ports"],
    eyebrow: "Energy · Sustainable Solutions",
    dotColor: "bg-motive-orange",
    title: "EVSE Level 2 & 3",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_EVSE-Levels-2-3.webp",
  },
  {
    id: "wireless-design",
    order: 16,
    type: "Service",
    need: "Connectivity",
    industries: ["Distribution Centers", "Ports", "Agriculture", "Airports"],
    eyebrow: "Connectivity · Private Wireless",
    dotColor: "bg-motive-blue",
    title: "Wireless Assessment and Design",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_Sustainable-Solutions_OM.webp",
  },
];

export function ProductCatalog() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [needFilter, setNeedFilter] = useState<NeedFilter>("all");
  const [industryFilter, setIndustryFilter] = useState<IndustryFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const filtered = ITEMS.filter((item) => {
    const matchType = typeFilter === "all" || item.type === typeFilter;
    const matchNeed = needFilter === "all" || item.need === needFilter;
    const matchIndustry =
      industryFilter === "all" || item.industries.includes(industryFilter);
    return matchType && matchNeed && matchIndustry;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === "az") return a.title.localeCompare(b.title);
    if (sortOrder === "za") return b.title.localeCompare(a.title);
    if (sortOrder === "oldest") return b.order - a.order;
    return a.order - b.order;
  });

  return (
    <section id="energy" className="bg-surface text-ink-primary py-section border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md border-b border-border-subtle pb-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-md text-ink-primary">
              Browse products &amp; services
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                showing {sorted.length} products &amp; services
              </span>
              <select
                aria-label="Sort products and services"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="h-9 px-gutter-sm rounded-xs border border-border-subtle bg-surface text-body-sm text-ink-primary"
              >
                <option value="newest">sort by: Newest</option>
                <option value="oldest">sort by: Oldest</option>
                <option value="az">sort by: A-Z</option>
                <option value="za">sort by: Z-A</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            {/* All / Products / Services */}
            <div className="flex flex-wrap items-center gap-gutter-xs">
              {(["all", "Product", "Service"] as TypeFilter[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={typeFilter === t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-gutter-md py-gutter-xs rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change cursor-pointer ${
                    typeFilter === t
                      ? "bg-primary text-on-primary"
                      : "bg-surface-pill-light text-ink-primary border border-border-subtle hover:bg-surface-stone"
                  }`}
                >
                  {t === "all" ? "All" : `${t}s`}
                </button>
              ))}
            </div>

            {/* Filter by needs */}
            <select
              aria-label="Filter by needs"
              value={needFilter}
              onChange={(e) => setNeedFilter(e.target.value as NeedFilter)}
              className="h-9 px-gutter-md rounded-xs border border-border-subtle bg-surface text-body-sm text-ink-primary"
            >
              <option value="all">Filter by needs: All</option>
              <option value="Energy">Energy</option>
              <option value="Connectivity">Connectivity</option>
              <option value="Infrastructure">Infrastructure</option>
            </select>

            {/* Filter by industry */}
            <select
              aria-label="Filter by industry"
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value as IndustryFilter)}
              className="h-9 px-gutter-md rounded-xs border border-border-subtle bg-surface text-body-sm text-ink-primary"
            >
              <option value="all">Filter by industry: All</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Airports">Airports</option>
              <option value="Distribution Centers">Distribution Centers</option>
              <option value="Ports">Ports</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {sorted.map((item) => (
            <Link
              key={item.id}
              id={item.id}
              href="/contact"
              className="group bg-surface border border-border-subtle rounded-sm overflow-hidden flex flex-col justify-between h-full hover:border-primary transition-colors duration-state-change hero-enter"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-xs bg-surface text-ink-primary font-label text-label-mono uppercase">
                    <span className={`w-2 h-2 rounded-full ${item.dotColor}`} aria-hidden="true" />
                    {item.type}
                  </span>
                </div>
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono uppercase text-ink-muted">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-headline text-title-lg text-ink-primary">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="px-gutter-md pb-gutter-md pt-gutter-xs flex items-center justify-between font-label text-label-mono uppercase text-ink-muted group-hover:text-ink-primary transition-colors duration-state-change">
                <span>explore {item.title}</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  north_east
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

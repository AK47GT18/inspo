"use client";

import { useState } from "react";
import {
  CatalogCard,
  CatalogFilterSidebar,
  NEED_GROUPS,
  type NeedGroup,
} from "../components/CatalogUI";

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

const PRODUCT_INDUSTRIES = [
  "Agriculture",
  "Airports",
  "Distribution Centers",
  "Ports",
];

export function ProductCatalog() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  const toggleNeedGroup = (group: NeedGroup) => {
    const isParentSelected = selectedNeeds.includes(group.parent);
    const allChildrenSelected = group.children.every((c) =>
      selectedNeeds.includes(c)
    );
    if (isParentSelected || allChildrenSelected) {
      setSelectedNeeds((prev) =>
        prev.filter((n) => n !== group.parent && !group.children.includes(n))
      );
    } else {
      setSelectedNeeds((prev) => [
        ...prev.filter((n) => !group.children.includes(n)),
        group.parent,
      ]);
    }
  };

  const toggleIndustry = (industry: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    );
  };

  const clearAll = () => {
    setTypeFilter("all");
    setSelectedNeeds([]);
    setSelectedIndustries([]);
  };

  const hasActiveFilters =
    typeFilter !== "all" ||
    selectedNeeds.length > 0 ||
    selectedIndustries.length > 0;

  const filtered = ITEMS.filter((item) => {
    const matchType = typeFilter === "all" || item.type === typeFilter;
    const subNeed = item.eyebrow.split(" · ")[1] ?? "";
    const matchNeed =
      selectedNeeds.length === 0 ||
      selectedNeeds.includes(item.need) ||
      selectedNeeds.includes(subNeed) ||
      NEED_GROUPS.some(
        (g) => selectedNeeds.includes(g.parent) && g.parent === item.need
      );
    const matchIndustry =
      selectedIndustries.length === 0 ||
      selectedIndustries.some((ind) =>
        item.industries.includes(ind as Exclude<IndustryFilter, "all">)
      );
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
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-ink-primary">
          Browse products &amp; services
        </h2>

        {/* Left Sidebar (280px) + Right Catalog Grid */}
        <div className="border-t border-border-subtle grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter-xl lg:gap-10 items-start">
          <CatalogFilterSidebar
            tabs={[
              { value: "all", label: "All" },
              { value: "Product", label: "Products" },
              { value: "Service", label: "Services" },
            ]}
            activeTab={typeFilter}
            onTabChange={setTypeFilter}
            selectedNeeds={selectedNeeds}
            onToggleNeed={toggleNeed}
            onToggleNeedGroup={toggleNeedGroup}
            industries={PRODUCT_INDUSTRIES}
            selectedIndustries={selectedIndustries}
            onToggleIndustry={toggleIndustry}
            onClearAll={clearAll}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Right Catalog Grid */}
          <div className="flex flex-col gap-gutter-lg lg:border-l lg:border-border-subtle lg:pl-8 pt-6 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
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

            {sorted.length === 0 ? (
              <div className="p-gutter-xl border border-border-subtle rounded-sm bg-surface-card-light text-center flex flex-col items-center gap-gutter-md">
                <p className="font-body text-body-md text-ink-muted">
                  No products or services match the selected filters.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-gutter-md py-gutter-xs rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-12 items-start">
                {sorted.map((item) => (
                  <CatalogCard
                    key={item.id}
                    id={item.id}
                    href="/contact"
                    image={item.image}
                    alt={item.title}
                    pillText={item.eyebrow.replace(" · ", " > ")}
                    pillDotColor={item.dotColor}
                    eyebrow={item.type}
                    title={item.title}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

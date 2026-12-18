"use client";

import { useState } from "react";
import {
  CatalogCard,
  CatalogFilterSidebar,
  NEED_GROUPS,
  type NeedGroup,
} from "../components/CatalogUI";

type ResourceType = "all" | "Case Study" | "News" | "Products & Services" | "Tools";
type NeedCategory = "Connectivity" | "Energy" | "Infrastructure";
type SortOrder = "newest" | "oldest" | "az" | "za";

interface ResourceArticle {
  order: number;
  type: Exclude<ResourceType, "all">;
  need: NeedCategory;
  subNeed: string;
  industry: string;
  date: string;
  title: string;
  image: string;
}

const ARTICLES: ResourceArticle[] = [
  {
    order: 1,
    type: "Products & Services",
    need: "Connectivity",
    subNeed: "Monitoring",
    industry: "Distribution Centers",
    date: "December 17, 2026",
    title: "Surveillance Systems: Keep Your Worksites Secure 24/7",
    image: "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
  {
    order: 2,
    type: "Case Study",
    need: "Connectivity",
    subNeed: "Private Wireless",
    industry: "Agriculture",
    date: "December 1, 2026",
    title:
      "How GXC's Private 5G Network Delivered Full Coverage Across Salima & Lilongwe Estates",
    image:
      "https://motiveone.com/wp-content/uploads/2026/11/GXC-Motive-Kraemers-Nursery-Network-scaled.webp",
  },
  {
    order: 3,
    type: "News",
    need: "Infrastructure",
    subNeed: "Pre-Construction",
    industry: "Other Resources",
    date: "September 9, 2026",
    title:
      "Motive Companies Launches Motiveone.com, Completing its Brand Refresh to Motive",
    image: "https://motiveone.com/wp-content/uploads/2026/08/about-final.webp",
  },
  {
    order: 4,
    type: "Case Study",
    need: "Infrastructure",
    subNeed: "Construction",
    industry: "Distribution Centers",
    date: "August 24, 2026",
    title: "Constructing a Citywide Fiber Optic Network",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
  },
  {
    order: 5,
    type: "Case Study",
    need: "Energy",
    subNeed: "Sustainable Solutions",
    industry: "Distribution Centers",
    date: "August 24, 2026",
    title: "Commercial Energy Infrastructure Deployment",
    image: "https://motiveone.com/wp-content/uploads/2026/07/ss-step4.webp",
  },
  {
    order: 6,
    type: "Case Study",
    need: "Energy",
    subNeed: "Sustainable Solutions",
    industry: "Agriculture",
    date: "August 6, 2026",
    title: "AgTech Meets Innovation Across Commercial Farming Corridors",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Agriculture-IndustriesPage3.webp",
  },
  {
    order: 7,
    type: "Case Study",
    need: "Energy",
    subNeed: "Industrial Batteries & Chargers",
    industry: "Ports",
    date: "July 6, 2026",
    title: "Powering Electric Tugs at Busy Maritime & Lake Terminals",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Tiger-C-Electric-Harbor-Tug.webp",
  },
  {
    order: 8,
    type: "Case Study",
    need: "Energy",
    subNeed: "Sustainable Solutions",
    industry: "Ports",
    date: "June 12, 2026",
    title: "Turning Sustainable Ambitions into Electric Marine Solutions",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Shipping-Port-IndustriesPage2.webp",
  },
  {
    order: 9,
    type: "Case Study",
    need: "Connectivity",
    subNeed: "Managed IT",
    industry: "Distribution Centers",
    date: "April 25, 2026",
    title:
      "Driving Automation-Grade Connectivity Across a 200,000-Square-Foot Facility",
    image: "https://motiveone.com/wp-content/uploads/2026/08/case-study-bg.webp",
  },
  {
    order: 10,
    type: "Case Study",
    need: "Energy",
    subNeed: "Industrial Batteries & Chargers",
    industry: "Airports",
    date: "March 26, 2026",
    title: "Boosting Fleet Efficiency with Common-Use GSE Charging Systems",
    image:
      "https://motiveone.com/wp-content/uploads/2026/08/Motive_Brisbane-Airport-Outdoor-Charging-System.webp",
  },
  {
    order: 11,
    type: "Tools",
    need: "Energy",
    subNeed: "Sustainable Solutions",
    industry: "Distribution Centers",
    date: "March 11, 2026",
    title: "Modeling BESS + Solar ROI for Uninterrupted Facility Power",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
  },
  {
    order: 12,
    type: "News",
    need: "Energy",
    subNeed: "Sustainable Solutions",
    industry: "Agriculture",
    date: "March 5, 2026",
    title: "Completing 1.73 MW Commercial Solar & Irrigation Microgrid Deployment",
    image: "https://motiveone.com/wp-content/uploads/2026/07/solar.webp",
  },
];

const RESOURCE_INDUSTRIES = [
  "Agriculture",
  "Airports",
  "Distribution Centers",
  "Ports",
  "Other Resources",
];

export function ResourcesCatalog() {
  const [typeFilter, setTypeFilter] = useState<ResourceType>("all");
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

  const filtered = ARTICLES.filter((a) => {
    const matchType = typeFilter === "all" || a.type === typeFilter;
    const matchNeed =
      selectedNeeds.length === 0 ||
      selectedNeeds.includes(a.need) ||
      selectedNeeds.includes(a.subNeed) ||
      NEED_GROUPS.some(
        (g) =>
          selectedNeeds.includes(g.parent) &&
          g.parent === a.need
      );
    const matchInd =
      selectedIndustries.length === 0 ||
      selectedIndustries.includes(a.industry);
    return matchType && matchNeed && matchInd;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === "az") return a.title.localeCompare(b.title);
    if (sortOrder === "za") return b.title.localeCompare(a.title);
    if (sortOrder === "oldest") return b.order - a.order;
    return a.order - b.order;
  });

  return (
    <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-ink-primary">
          Explore all articles &amp; resources
        </h2>

        {/* Left Sidebar (280px) + Right Articles Grid */}
        <div className="border-t border-border-subtle grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter-xl lg:gap-10 items-start">
          <CatalogFilterSidebar
            tabs={[
              { value: "all", label: "All" },
              { value: "Case Study", label: "Case Studies" },
              { value: "News", label: "News" },
              { value: "Products & Services", label: "Products & Services" },
              { value: "Tools", label: "Tools" },
            ]}
            activeTab={typeFilter}
            onTabChange={setTypeFilter}
            selectedNeeds={selectedNeeds}
            onToggleNeed={toggleNeed}
            onToggleNeedGroup={toggleNeedGroup}
            industries={RESOURCE_INDUSTRIES}
            selectedIndustries={selectedIndustries}
            onToggleIndustry={toggleIndustry}
            onClearAll={clearAll}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Right Articles Grid */}
          <div className="flex flex-col gap-gutter-lg lg:border-l lg:border-border-subtle lg:pl-8 pt-6 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                showing {sorted.length} resources
              </span>
              <select
                aria-label="Sort resources"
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
                  No resources match the selected filters.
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
                {sorted.map((res) => (
                  <CatalogCard
                    key={res.order}
                    href="/contact"
                    image={res.image}
                    alt={res.title}
                    pillText={res.type}
                    eyebrow={res.date}
                    title={res.title}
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

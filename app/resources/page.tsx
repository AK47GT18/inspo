import type { Metadata } from "next";
import { ResourcesCatalog } from "./ResourcesCatalog";
import { CtaSection } from "../components/CtaSection";
import { CatalogCard } from "../components/CatalogUI";

export const metadata: Metadata = {
  title: "Resources | Insights & Case Studies",
  description: "Insights and resources for today's industry leaders.",
};

const FEATURED_RESOURCES = [
  {
    type: "Case Study",
    date: "December 1, 2026",
    title:
      "How GXC's Private 5G Network Delivered Full Coverage Across Salima & Lilongwe Estates",
    image:
      "https://motiveone.com/wp-content/uploads/2026/11/GXC-Motive-Kraemers-Nursery-Network-scaled.webp",
  },
  {
    type: "Case Study",
    date: "April 25, 2026",
    title:
      "Driving Automation-Grade Connectivity Across a 200,000-Square-Foot Facility",
    image: "https://motiveone.com/wp-content/uploads/2026/08/case-study-bg.webp",
  },
  {
    type: "Case Study",
    date: "July 6, 2026",
    title: "Powering Electric Tugs at Busy Maritime & Lake Terminals",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Tiger-C-Electric-Harbor-Tug.webp",
  },
  {
    type: "Case Study",
    date: "November 12, 2024",
    title: "Boosting Fleet Efficiency with Common-Use GSE Charging Systems",
    image:
      "https://motiveone.com/wp-content/uploads/2026/08/Motive_Brisbane-Airport-Outdoor-Charging-System.webp",
  },
  {
    type: "Case Study",
    date: "August 24, 2026",
    title: "Commercial Energy Infrastructure Deployment",
    image: "https://motiveone.com/wp-content/uploads/2026/07/ss-step4.webp",
  },
  {
    type: "Case Study",
    date: "August 24, 2026",
    title: "Constructing a Citywide Fiber Optic Network",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
];

export default function ResourcesPage() {
  return (
    <>
      {/* 1. Hero + 6 Featured Resources (b-hero_catalog bg-white) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-4xl hero-enter">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Resources
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary text-balance">
              Insights and resources for today&apos;s industry leaders.
            </h1>
          </div>

          <div className="pt-gutter-lg border-t border-border-subtle flex flex-col gap-gutter-md">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Featured Resources
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
              {FEATURED_RESOURCES.map((item) => (
                <CatalogCard
                  key={item.title}
                  featured
                  href="/contact"
                  image={item.image}
                  alt={item.title}
                  pillText={item.type}
                  eyebrow={`featured ${item.date}`}
                  title={item.title}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore all articles & resources */}
      <ResourcesCatalog />

      {/* 3. CTA (b-cta) */}
      <CtaSection />
    </>
  );
}

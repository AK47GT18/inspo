import type { Metadata } from "next";
import { LocationsDirectory } from "./LocationsDirectory";
import { CtaSection } from "../components/CtaSection";

export const metadata: Metadata = {
  title: "Motive Locations | Serving Customers Nationwide",
  description:
    "Regional branches, battery service centers, and engineering hubs supporting commercial and industrial operations across the United States.",
};

export default function LocationsPage() {
  return (
    <>
      {/* 1. Hero Header (b-locations bg-white) */}
      <section className="bg-surface text-ink-primary pt-section pb-gutter-xl border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md hero-enter">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Locations
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary">
              Our Locations
            </h1>
          </div>
          <div className="lg:col-span-5 hero-enter-delay-1">
            <p className="font-body text-body-lg text-ink-muted text-pretty">
              Regional branches, battery service centers, and engineering hubs supporting commercial and industrial operations across the United States.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar & Locations Directory */}
      <LocationsDirectory />

      {/* 3. CTA (b-cta) */}
      <CtaSection />
    </>
  );
}

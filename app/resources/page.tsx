import type { Metadata } from "next";
import Link from "next/link";
import { ResourcesCatalog } from "./ResourcesCatalog";
import { CtaSection } from "../components/CtaSection";

export const metadata: Metadata = {
  title: "Resources | Insights & Case Studies",
  description:
    "Insights and resources for today's industry leaders.",
};

export default function ResourcesPage() {
  return (
    <>
      {/* 1. Hero + Featured Resource (b-hero_catalog bg-white) */}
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
            <Link
              href="/contact"
              className="group bg-surface-stone border border-border-subtle rounded-sm p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center hover:border-primary transition-colors duration-state-change"
            >
              <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-md">
                  <span className="font-label text-label-mono uppercase text-motive-orange">
                    Case Study · featured
                  </span>
                  <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                    December 1, 2026
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-ink-primary text-balance">
                  How GXC&apos;s Private 5G Network Delivered Full Coverage Across Salima &amp; Lilongwe Agro-Processing Estates
                </h2>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase">
                  <span>Explore Case Study</span>
                  <span
                    className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. All Resources */}
      <ResourcesCatalog />

      {/* 3. CTA (b-cta) */}
      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ProductCatalog } from "./ProductCatalog";
import { CtaSection } from "../components/CtaSection";

export const metadata: Metadata = {
  title: "Industrial Products & Services | Motive",
  description:
    "Products & services to power your operation's performance.",
};

const FEATURED = [
  {
    eyebrow: "Energy · Sustainable Solutions",
    tag: "featured Product",
    title: "BESS",
    href: "#bess",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
  },
  {
    eyebrow: "Connectivity · Private Wireless",
    tag: "featured Service",
    title: "Wireless Assessment and Design",
    href: "#wireless-design",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
  {
    eyebrow: "Connectivity · Managed IT",
    tag: "featured Product",
    title: "Cybersecurity Tools",
    href: "#cybersecurity",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
  },
];

export default function ProductsServicesPage() {
  return (
    <>
      {/* 1. Hero + Featured (b-hero_catalog bg-white) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-4xl hero-enter">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Products &amp; Services
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary text-balance">
              Products &amp; services to power your operation&apos;s performance.
            </h1>
          </div>

          <div className="pt-gutter-lg border-t border-border-subtle flex flex-col gap-gutter-md">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Featured
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {FEATURED.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative overflow-hidden rounded-sm border border-border-subtle min-h-72 p-gutter-lg flex flex-col justify-between gap-gutter-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/45 to-surface-dark/55"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-mono uppercase text-ink-inverse/80">
                      {item.eyebrow}
                    </span>
                    <span className="font-label text-label-mono uppercase text-motive-orange">
                      {item.tag}
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
                    <h2 className="font-headline text-title-lg text-ink-inverse">
                      {item.title}
                    </h2>
                    <span
                      className="material-symbols-outlined text-[18px] text-ink-inverse transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Catalog (b-catalog) */}
      <ProductCatalog />

      {/* 3. CTA (b-cta) */}
      <CtaSection buttonLabel="GET STARTED" />
    </>
  );
}

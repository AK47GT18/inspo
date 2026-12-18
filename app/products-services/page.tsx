import type { Metadata } from "next";
import { ProductCatalog } from "./ProductCatalog";
import { CtaSection } from "../components/CtaSection";
import { CatalogCard } from "../components/CatalogUI";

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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-10">
              {FEATURED.map((item) => (
                <CatalogCard
                  key={item.title}
                  featured
                  href={item.href}
                  image={item.image}
                  alt={item.title}
                  pillText={item.eyebrow.replace(" · ", " > ")}
                  pillDotColor={
                    item.eyebrow.startsWith("Energy")
                      ? "bg-motive-orange"
                      : "bg-motive-blue"
                  }
                  eyebrow={item.tag}
                  title={item.title}
                />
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

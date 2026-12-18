import type { Metadata } from "next";
import { IndustriesShowcase } from "./IndustriesShowcase";
import { CtaSection } from "../components/CtaSection";
import { ScrollExpandMedia } from "../components/ScrollExpandMedia";

export const metadata: Metadata = {
  title: "Industries We Serve | Energy & Connectivity Solutions",
  description:
    "We design and build end-to-end energy and connectivity solutions, personalized to meet the unique needs of each business.",
};

const WHAT_WE_BRING = [
  {
    title: "Greater power than the grid can give",
    desc: "Our expertise in energy solutions can help you find an efficient and effective way to power your operation's equipment, charging, automation, and more.",
  },
  {
    title: "Connectivity across the full scope of your business",
    desc: "We can design and deploy connectivity solutions across a range of industrial environments, and offer managed services to secure and monitor operations.",
  },
  {
    title: "One central partner",
    desc: "Reduce your risk of miscommunications and mistakes by working with one close partner across the full project, rather than spreading the work across different vendors with different working styles.",
  },
  {
    title: "Opportunities to expand and innovate",
    desc: "As electrification and automation grow increasingly critical, we can support you in building the infrastructure to make these new initiatives a success.",
  },
];

const ADDITIONAL_INDUSTRIES = [
  {
    title: "Telecommunications",
    desc: "Access the power and high-capacity connectivity to function without delays, while minimizing your carbon footprint.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/telecommunications.webp",
    alt: "Photograph of a cell tower, an example of one of Motive's industrial energy and connectivity solutions for the telecommunications industry",
  },
  {
    title: "Oil & Gas",
    desc: "Maximize your team’s safety and efficiency with an extensive infrastructure that can monitor and communicate in real time.",
    image: "https://motiveone.com/wp-content/uploads/2026/09/oil-and-gas.webp",
    alt: "Photograph of a petroleum tank farm an example of one of Motive's industrial energy and connectivity solutions for the oil and gas industry",
  },
  {
    title: "Industrial Manufacturing",
    desc: "Improve efficiency, enhance production quality, and utilize real-time monitoring to maintain production timelines and process control.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/logistics-and-fleet-1-01.webp",
    alt: "Photograph of a cargo fleet, an example of one of Motive's industrial energy and connectivity solutions for the industrial manufacturing industry",
  },
  {
    title: "Construction",
    desc: "Keep your projects on schedule and transparent with an expanded power structure and resilient on-site connectivity.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/construction.webp",
    alt: "Photograph of two construction workers in Motive's Infrastructure team, providing industrial energy and connectivity solutions",
  },
  {
    title: "Healthcare",
    desc: "Resilient campus microgrids, managed cybersecurity, and 24/7 network operations to protect critical care environments.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive_Additional-Industries_Healthcare.webp",
    alt: "Photograph of healthcare employees entering a hospital, an example of one of Motive's industrial energy and connectivity solutions for the healthcare industry",
  },
  {
    title: "Entertainment & Venues",
    desc: "High-density wireless, EV charging hubs, and perimeter monitoring for large-scale venues and live events.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive_Additional-Industries_Events.webp",
    alt: "Aerial photograph of a large outdoor concert venue, an example of how Motive deploys industrial energy and connectivity solutions for the entertainment industry",
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* 1. Hero Section (b-hero_industries bg-white) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md hero-enter">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                Industries
              </span>
              <span className="font-label text-label-mono uppercase text-ink-muted">
                scroll to explore
              </span>
            </div>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary text-balance">
              Built for businesses
              <br />
              in every industry.
            </h1>
          </div>
          <div className="lg:col-span-4 hero-enter-delay-1">
            <p className="font-body text-body-lg text-ink-muted text-pretty">
              We design and build end-to-end energy and connectivity solutions, personalized to meet the unique needs of each business.
            </p>
          </div>
        </div>

        <div className="w-full pt-gutter-xl">
          <ScrollExpandMedia
            src="https://motiveone.com/wp-content/uploads/2026/07/environment-mobile-2560.webp"
            alt="3D rendering of industrial energy and connectivity operations"
            caption="Energy · Connectivity · Intelligence"
          />
        </div>
      </section>

      {/* 2. Interactive 4-Sector Showcase (b-industries) */}
      <IndustriesShowcase />

      {/* 3. Made for Your Operations (b-operations bg-white) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start reveal-on-scroll">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              MADE FOR YOUR OPERATIONS
            </span>
            <h2 className="font-headline text-headline-md text-ink-primary text-balance">
              Motive combines energy and connectivity capabilities to deliver one seamless solution that brings new life and power to every segment of your business, at every stage.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-border-subtle lg:pl-gutter-xl flex flex-col gap-gutter-lg">
            <span className="font-label text-label-mono uppercase text-motive-orange">
              What We Bring You
            </span>
            <div className="flex flex-col divide-y divide-border-subtle">
              {WHAT_WE_BRING.map((item) => (
                <div
                  key={item.title}
                  className="py-gutter-lg first:pt-0 last:pb-0 flex flex-col gap-gutter-xs"
                >
                  <h3 className="font-headline text-title-lg text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-ink-muted text-pretty">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Additional Industries Served with Photos (b-additional_industries) */}
      <section className="bg-surface-dark text-ink-inverse py-section border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-mono uppercase text-ink-muted-dark">
              Expanding Reach
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse">
              Additional Industries Served
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ADDITIONAL_INDUSTRIES.map((item) => (
              <article
                key={item.title}
                className="group bg-surface-dark-elevated border border-border-dark rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="h-52 overflow-hidden border-b border-border-dark">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-headline text-title-lg text-ink-inverse">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA (b-cta) */}
      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { MotiveMarkHero } from "../components/MotiveMark";
import { HistoryTimeline } from "./HistoryTimeline";

export const metadata: Metadata = {
  title: "About Motive | (Energy + Connectivity) ^ Intelligence",
  description:
    "Industrial power with human values. Motive connects energy, connectivity, and intelligence under one roof.",
};

const FEATURED_LOCATIONS = [
  {
    state: "MW · LL",
    city: "Lilongwe (HQ)",
    division: "Energy",
    dotColor: "bg-motive-orange",
    address1: "Plot 42, Area 3, Kamuzu Procession Rd.",
    address2: "Lilongwe, Malawi",
    phone: "+265 1 755 250",
    image:
      "https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp",
  },
  {
    state: "MW · BT",
    city: "Blantyre",
    division: "Connectivity",
    dotColor: "bg-motive-blue",
    address1: "Ginnery Corner, Masauko Chipembere Hwy",
    address2: "Blantyre, Malawi",
    phone: "+265 1 871 420",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
  {
    state: "MW · MZ",
    city: "Mzuzu",
    division: "Infrastructure",
    dotColor: "bg-primary",
    address1: "Orton Chirwa Ave, Plot 18",
    address2: "Mzuzu, Malawi",
    phone: "+265 1 310 845",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
  },
  {
    state: "MW · SA",
    city: "Salima",
    division: "Energy",
    dotColor: "bg-motive-orange",
    address1: "Senga Bay Rd, Solar Park 2",
    address2: "Salima, Malawi",
    phone: "+265 1 262 390",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/solar.webp",
  },
];

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Hero Section (Dark) */}
      <section className="bg-surface-dark text-ink-inverse py-section lg:py-section-lg border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col items-center text-center gap-gutter-xl">
          <div className="py-gutter-lg hero-enter">
            <MotiveMarkHero />
          </div>

          <div className="flex flex-col items-center gap-gutter-md max-w-4xl hero-enter-delay-1">
            <span className="font-label text-label-mono uppercase text-ink-muted-dark">
              About Us
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse text-balance">
              Industrial power with human values.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Who We Are + Mission & Vision (White) */}
      <section id="about" className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="flex flex-col items-center text-center gap-gutter-md max-w-4xl mx-auto">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Who we are
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-primary text-balance">
              Motive is the integrated solutions partner that connects energy, connectivity, and intelligence{" "}
              <span className="text-ink-muted">under one roof.</span>
            </h2>
          </div>

          <div className="border-t border-border-subtle pt-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Left Photo */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <img
                src="https://motiveone.com/wp-content/uploads/2026/07/solar.webp"
                alt="Photograph of Motive solar panels and industrial distribution facility"
                className="w-full h-64 lg:h-80 object-cover rounded-sm border border-border-subtle"
              />
            </div>

            {/* Right Mission & Vision Stack */}
            <div className="lg:col-span-7 lg:border-l lg:border-border-subtle lg:pl-gutter-xl flex flex-col justify-between gap-gutter-xl">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md pb-gutter-lg border-b border-border-subtle">
                <div className="sm:col-span-3">
                  <span className="font-label text-label-mono uppercase text-ink-muted">
                    Mission
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <p className="font-body text-body-lg text-ink-primary text-pretty">
                    To help organizations take greater control of the systems that power, connect, and inform their operations.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
                <div className="sm:col-span-3">
                  <span className="font-label text-label-mono uppercase text-ink-muted">
                    Vision
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <p className="font-body text-body-lg text-ink-primary text-pretty">
                    Motive brings the capabilities, accountability, and practical intelligence to move complex operational challenges toward measurable outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The History of Motive — Interactive Timeline (Warm Stone) */}
      <HistoryTimeline />

      {/* 4. Our Story — One company. Countless capabilities. (White) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              Our Story
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-primary">
              One company. Countless capabilities.
            </h2>
          </div>

          {/* 5-Division Architectural Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            <article className="border border-border-subtle rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-surface-card-light hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 rounded-full bg-motive-orange" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-ink-primary">
                  Motive Energy
                </h3>
              </div>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Solar, industrial batteries &amp; chargers, automotive batteries, energy credits, and maintenance.
              </p>
            </article>

            <article className="border border-border-subtle rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-surface-card-light hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 rounded-full bg-primary" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-ink-primary">
                  Motive Infrastructure
                </h3>
              </div>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Engineering, procurement, construction, telecom infrastructure, and field execution.
              </p>
            </article>

            <article className="border border-border-subtle rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-surface-card-light hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 rounded-full bg-motive-blue" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-ink-primary">
                  Motive Managed Services
                </h3>
              </div>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Managed IT, cybersecurity, network operations, monitoring, and support.
              </p>
            </article>

            <article className="border border-border-subtle rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-surface-card-light hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-ink-primary">
                  ACT Chargers
                </h3>
                <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                  Founded 2008
                </span>
              </div>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Industrial charging technology, battery intelligence, and fleet performance systems.
              </p>
            </article>

            <article className="border border-border-subtle rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-surface-card-light md:col-span-2 lg:col-span-2 hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-ink-primary">
                  GXC Private Wireless
                </h3>
                <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                  Acquired 2024
                </span>
              </div>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                Private LTE and 5G connectivity for industrial and commercial environments.
              </p>
            </article>
          </div>

          {/* One Motive Closing Statement */}
          <div className="pt-gutter-xl border-t border-border-subtle flex flex-col items-center text-center gap-gutter-md max-w-4xl mx-auto">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              We are Motive
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary text-balance">
              The expertise, talents, and passions of our teams come together as One Motive.
            </h2>
          </div>
        </div>
      </section>

      {/* 5. Dark Editorial Block: Values + Safety + Community (Dark) */}
      <section className="bg-surface-dark text-ink-inverse py-section">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section">
          {/* Our Values */}
          <div className="flex flex-col gap-gutter-xl reveal-on-scroll">
            <div className="flex flex-col gap-gutter-sm max-w-xl">
              <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                Our Values
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse">
                The values behind the work.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border-dark rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-border-dark">
              <article className="p-gutter-lg flex flex-col justify-between gap-gutter-xl">
                <span className="material-symbols-outlined text-[24px] text-ink-inverse" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-ink-inverse">
                    Entrepreneurial
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                    We pursue forward-looking solutions that create practical value for the world and our customers.
                  </p>
                </div>
              </article>

              <article className="p-gutter-lg flex flex-col justify-between gap-gutter-xl">
                <span className="material-symbols-outlined text-[24px] text-ink-inverse" aria-hidden="true">
                  groups
                </span>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-ink-inverse">
                    Nimble
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                    We approach difficult challenges with practical thinking, adaptability, and ingenuity to meet the needs of each business and industry segment.
                  </p>
                </div>
              </article>

              <article className="p-gutter-lg flex flex-col justify-between gap-gutter-xl">
                <span className="material-symbols-outlined text-[24px] text-ink-inverse" aria-hidden="true">
                  trending_up
                </span>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-ink-inverse">
                    Results-Oriented
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                    We earn trust through consistent performance, disciplined execution, and promises grounded in reality, with a commitment to success for our customers.
                  </p>
                </div>
              </article>

              <article className="p-gutter-lg flex flex-col justify-between gap-gutter-xl">
                <span className="material-symbols-outlined text-[24px] text-ink-inverse" aria-hidden="true">
                  layers
                </span>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-ink-inverse">
                    Responsible
                  </h3>
                  <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                    We communicate with honesty and specificity, including about constraints, tradeoffs, and expectations.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* Safety */}
          <div className="border-t border-border-dark pt-gutter-xl flex flex-col gap-gutter-xl reveal-on-scroll">
            <div className="flex flex-col gap-gutter-sm max-w-4xl">
              <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                Safety
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse text-balance">
                Our field employees are the driving force behind our success, and we are committed to protecting their health and safety.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                <p className="font-body text-body-md text-ink-inverse text-pretty">
                  None of our projects would be possible without our team members&apos; hard work and dedication.
                </p>
                <p className="font-body text-body-md text-ink-muted-dark text-pretty">
                  Our employees&apos; safety is our top priority, and we ensure we are providing the training, practice, and equipment necessary for their constant protection.
                </p>
              </div>
              <div className="lg:col-span-7">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                  alt="Field technician in Motive's Infrastructure division wearing protective equipment"
                  className="w-full h-72 lg:h-96 object-cover rounded-sm border border-border-dark"
                />
              </div>
            </div>
          </div>

          {/* Giving back to our community */}
          <div
            id="community"
            className="border-t border-border-dark pt-gutter-xl flex flex-col items-center text-center gap-gutter-xl reveal-on-scroll"
          >
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-inverse text-balance max-w-2xl">
              Giving back to our community.
            </h2>

            <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-center">
              <div className="hidden sm:block border border-border-dark rounded-sm p-gutter-md text-left bg-surface-dark-elevated">
                <span className="font-label text-label-mono uppercase text-motive-orange">
                  01 · Partnerships
                </span>
                <p className="font-body text-body-sm text-ink-muted-dark mt-gutter-sm">
                  Supporting local STEM education and workforce readiness programs.
                </p>
              </div>
              <img
                src="https://motiveone.com/wp-content/uploads/2026/08/community-bg1.webp"
                alt="Motive team members volunteering at a community outreach event"
                className="w-full h-56 object-cover rounded-sm border border-border-dark"
              />
              <div className="hidden sm:block border border-border-dark rounded-sm p-gutter-md text-left bg-surface-dark-elevated">
                <span className="font-label text-label-mono uppercase text-motive-blue">
                  02 · Outreach
                </span>
                <p className="font-body text-body-sm text-ink-muted-dark mt-gutter-sm">
                  Annual charitable drives and volunteer days across regional branches.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-gutter-md max-w-xl">
              <p className="font-body text-body-md text-ink-muted-dark text-pretty">
                Through partnerships, fundraising, and charitable events, we are proud to work with nonprofit organizations that support our local community.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase hover:bg-surface-stone transition-colors duration-state-change"
              >
                <span>Read More</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  add
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Serving customers across the country / Our Locations (White) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary max-w-xl text-balance">
            Serving customers across Malawi.
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border-subtle pb-gutter-md">
            <h3 className="font-headline text-title-lg text-ink-primary">
              Our Locations
            </h3>
            <div className="flex items-center gap-gutter-sm">
              <Link
                href="/locations"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs bg-surface-pill-light text-ink-primary border border-border-subtle font-label text-label-sm uppercase hover:bg-surface-stone transition-colors duration-state-change"
              >
                View All Locations +
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {FEATURED_LOCATIONS.map((loc) => (
              <article
                key={loc.city}
                className="bg-surface border border-border-subtle rounded-sm overflow-hidden flex flex-col justify-between h-full hover:border-primary/40 transition-colors duration-state-change"
              >
                <div>
                  <div className="relative">
                    <img
                      src={loc.image}
                      alt={`${loc.city}, ${loc.state}`}
                      className="w-full h-44 object-cover"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-xs bg-surface text-ink-primary font-label text-label-mono uppercase">
                      <span className={`w-2 h-2 rounded-full ${loc.dotColor}`} aria-hidden="true" />
                      {loc.division}
                    </span>
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono uppercase text-ink-muted">
                      {loc.state}
                    </span>
                    <h4 className="font-headline text-title-lg text-ink-primary">
                      {loc.city}
                    </h4>
                    <p className="font-body text-body-sm text-ink-muted tabular-nums">
                      {loc.address1}
                      <br />
                      {loc.address2}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-md pb-gutter-md pt-gutter-xs">
                  <span className="font-label text-label-sm text-ink-primary tabular-nums">
                    {loc.phone}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Explore Grid: Locations / Community / Careers (White) */}
      <section id="careers" className="bg-surface text-ink-primary py-section">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-lg reveal-on-scroll">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {/* Explore Locations */}
            <Link
              href="/locations"
              className="group relative overflow-hidden rounded-sm min-h-80 flex flex-col justify-between p-gutter-xl"
            >
              <img
                src="https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp"
                alt="Fountain Valley, California at sunset"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-surface-dark/70 via-surface-dark/30 to-surface-dark/70"
                aria-hidden="true"
              />
              <h3 className="relative z-10 font-headline text-headline-md text-ink-inverse max-w-xs text-balance">
                Explore our locations
              </h3>
              <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase group-hover:bg-surface-stone transition-colors duration-state-change">
                Explore Locations +
              </span>
            </Link>

            {/* Explore Community */}
            <Link
              href="/about-us#community"
              className="group relative overflow-hidden rounded-sm min-h-80 flex flex-col justify-between p-gutter-xl"
            >
              <img
                src="https://motiveone.com/wp-content/uploads/2026/08/community-bg1.webp"
                alt="Motive partners collaborating in the field"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-surface-dark/70 via-surface-dark/30 to-surface-dark/70"
                aria-hidden="true"
              />
              <h3 className="relative z-10 font-headline text-headline-md text-ink-inverse max-w-xs text-balance">
                Creating stronger futures with our partners.
              </h3>
              <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase group-hover:bg-surface-stone transition-colors duration-state-change">
                Explore Community +
              </span>
            </Link>
          </div>

          {/* Full-width Careers Card */}
          <Link
            href="/contact"
            className="group relative overflow-hidden rounded-sm min-h-96 flex flex-col justify-between p-gutter-xl"
          >
            <img
              src="https://motiveone.com/wp-content/uploads/2026/08/explore-bg.webp"
              alt="Motive technicians on an industrial rooftop"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-surface-dark/80 via-surface-dark/40 to-transparent"
              aria-hidden="true"
            />
            <h3 className="relative z-10 font-display text-display-lg-mobile lg:text-display-lg text-ink-inverse max-w-xl text-balance">
              Find your next opportunity with Motive.
            </h3>
            <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase group-hover:bg-surface-stone transition-colors duration-state-change">
              Explore Careers +
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

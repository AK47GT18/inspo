import type { Metadata } from "next";
import Link from "next/link";
import { AboutHero } from "./AboutHero";
import { HistoryTimeline } from "./HistoryTimeline";
import { OurStorySection } from "./OurStorySection";
import { CommunitySection } from "./CommunitySection";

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
    sub: "Sustainable Solutions & Storage",
    dotColor: "bg-motive-orange",
    address1: "Plot 42, Area 3, Kamuzu Procession Rd.",
    address2: "Lilongwe, Malawi",
    phone: "+265 1 755 250",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Sparks-NV-scaled.webp",
  },
  {
    state: "MW · BT",
    city: "Blantyre",
    division: "Connectivity",
    sub: "Private Wireless",
    dotColor: "bg-motive-blue",
    address1: "Ginnery Corner, Masauko Chipembere Hwy",
    address2: "Blantyre, Malawi",
    phone: "+265 1 871 420",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Motive_Locations_Austin-Texas-Metric.webp",
  },
  {
    state: "MW · MZ",
    city: "Mzuzu",
    division: "Energy",
    sub: "Industrial Batteries & Chargers",
    dotColor: "bg-motive-orange",
    address1: "Orton Chirwa Ave, Plot 18",
    address2: "Mzuzu, Malawi",
    phone: "+265 1 310 845",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Houston-TX.webp",
  },
  {
    state: "MW · SA",
    city: "Salima",
    division: "Energy",
    sub: "Solar & Microgrids",
    dotColor: "bg-motive-orange",
    address1: "Senga Bay Rd, Solar Park 2",
    address2: "Salima, Malawi",
    phone: "+265 1 262 390",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Mesa-AZ-2.webp",
  },
];

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Hero Section with Photo Grid -> Full-Section Scroll Expand (b-hero_about) */}
      <AboutHero />

      {/* 2. Who We Are + Mission & Vision (b-experience bg-white) */}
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
            <div className="lg:col-span-5">
              <img
                src="https://motiveone.com/wp-content/uploads/2026/09/Motive_About-Us_Inset-Image.webp"
                alt="Photograph of Motive solar panels and industrial distribution facility"
                className="w-full h-64 lg:h-80 object-cover rounded-sm border border-border-subtle"
              />
            </div>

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

      {/* 3. The History of Motive — Interactive Timeline (b-timeline) */}
      <HistoryTimeline />

      {/* 4. Our Story — Dotted Grid, Floating Logo Cards & One Motive Reveal (b-our_story) */}
      <OurStorySection />

      {/* 5. Our Values + Safety — Rises over pinned One Motive screen (b-values) */}
      <section className="relative z-30 lg:-mt-[100vh] bg-surface rounded-t-2xl pt-2.5 px-gutter-sm lg:px-gutter-md shadow-[0_-24px_60px_rgba(0,0,0,0.35)]">
        <div
          className="relative bg-[#111111] text-ink-inverse rounded-xl overflow-hidden py-section border border-white/[0.08]"
          style={{
            backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='33'%3E%3Cpath fill='none' stroke='rgba(255, 255, 255, 0.06)' stroke-dasharray='4 4' d='M0 .5h32M.5 0v33'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "32px 33px",
          }}
        >
          <div className="absolute inset-0 z-0 opacity-40">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="https://motiveone.com/wp-content/uploads/2026/09/about-values-1.webp"
              className="w-full h-full object-cover"
            >
              <source
                src="https://motiveone.com/wp-content/uploads/2026/07/cta-connectivity.mp4"
                type="video/mp4"
              />
            </video>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#111111]/70 via-[#111111]/55 to-[#111111]"
            />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-section">
            {/* Our Values */}
            <div className="flex flex-col gap-gutter-xl reveal-on-scroll">
              <div className="flex flex-col gap-gutter-sm max-w-md">
                <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                  Our Values
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse">
                  The values behind the work.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/[0.16] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.16]">
                <article className="py-gutter-lg sm:px-gutter-lg first:sm:pl-0 flex flex-col justify-between gap-gutter-xl">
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

                <article className="py-gutter-lg sm:px-gutter-lg flex flex-col justify-between gap-gutter-xl">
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

                <article className="py-gutter-lg sm:px-gutter-lg flex flex-col justify-between gap-gutter-xl">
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

                <article className="py-gutter-lg sm:px-gutter-lg last:sm:pr-0 flex flex-col justify-between gap-gutter-xl">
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

            {/* SAFETY */}
            <div className="pt-gutter-xl flex flex-col gap-gutter-xl reveal-on-scroll">
              <div className="flex flex-col gap-gutter-sm max-w-4xl">
                <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                  SAFETY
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
                    className="w-full h-72 lg:h-96 object-cover rounded-sm border border-white/15"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Giving back to our community — Scroll-Animated Gallery (b-impact) */}
      <CommunitySection />

      {/* 7. Serving customers across Malawi / Our Locations (b-locations_about) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary max-w-xl text-balance">
            Serving customers across Malawi.
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border-subtle pb-gutter-md">
            <h3 className="font-headline text-title-lg text-ink-primary">
              Our Locations
            </h3>
            <Link
              href="/locations"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs bg-surface-pill-light text-ink-primary border border-border-subtle font-label text-label-sm uppercase hover:bg-surface-stone transition-colors duration-state-change"
            >
              View all locations +
            </Link>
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
                      {loc.sub}
                    </span>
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
                <footer className="px-gutter-md pb-gutter-md pt-gutter-xs flex items-center justify-between">
                  <span className="font-label text-label-sm text-ink-primary tabular-nums">
                    {loc.phone}
                  </span>
                  <Link
                    href="/locations"
                    className="font-label text-label-mono uppercase text-ink-muted hover:text-ink-primary"
                  >
                    Find on map →
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Explore Grid: Locations / Community / Careers (b-explore) */}
      <section id="careers" className="bg-surface text-ink-primary py-gutter-lg">
        <div className="max-w-[1440px] mx-auto px-gutter-sm lg:px-gutter-md flex flex-col gap-gutter-md reveal-on-scroll">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <Link
              href="/locations"
              className="group relative overflow-hidden rounded-xl min-h-[460px] flex flex-col justify-between p-gutter-xl"
            >
              <img
                src="https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp"
                alt="Motive regional hub"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-black/25"
                aria-hidden="true"
              />
              <h3 className="relative z-10 font-headline text-headline-md text-ink-inverse max-w-sm text-balance">
                Explore our locations
              </h3>
              <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs border border-white/30 bg-black/30 backdrop-blur-sm text-ink-inverse font-label text-label-sm uppercase group-hover:bg-surface group-hover:text-ink-primary transition-colors duration-state-change">
                <span>explore Locations</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  north_east
                </span>
              </span>
            </Link>

            <Link
              href="/about-us#community"
              className="group relative overflow-hidden rounded-xl min-h-[460px] flex flex-col justify-between p-gutter-xl"
            >
              <img
                src="https://motiveone.com/wp-content/uploads/2026/08/community-bg1.webp"
                alt="Motive partners collaborating in the field"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-black/25"
                aria-hidden="true"
              />
              <h3 className="relative z-10 font-headline text-headline-md text-ink-inverse max-w-sm text-balance">
                Creating stronger futures with our partners.
              </h3>
              <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs border border-white/30 bg-black/30 backdrop-blur-sm text-ink-inverse font-label text-label-sm uppercase group-hover:bg-surface group-hover:text-ink-primary transition-colors duration-state-change">
                <span>explore Community</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  north_east
                </span>
              </span>
            </Link>
          </div>

          <Link
            href="/contact"
            className="group relative overflow-hidden rounded-xl min-h-[600px] flex flex-col justify-between p-gutter-xl"
          >
            <img
              src="https://motiveone.com/wp-content/uploads/2026/08/explore-bg.webp"
              alt="Motive technicians on an industrial rooftop"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-black/25"
              aria-hidden="true"
            />
            <h3 className="relative z-10 font-display text-display-lg-mobile lg:text-[74px] lg:leading-[72px] lg:tracking-[-2px] text-ink-inverse max-w-2xl text-balance">
              Find your next opportunity with Motive.
            </h3>
            <span className="relative z-10 self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs border border-white/30 bg-black/30 backdrop-blur-sm text-ink-inverse font-label text-label-sm uppercase group-hover:bg-surface group-hover:text-ink-primary transition-colors duration-state-change">
              <span>explore Careers</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                north_east
              </span>
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

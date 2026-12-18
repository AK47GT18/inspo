import { HomeHero } from "./components/HomeHero";
import { HomeSequence } from "./components/HomeSequence";
import { HomeRevenueChart } from "./components/HomeRevenueChart";
import { CtaSection } from "./components/CtaSection";
import { PartnerMarquee } from "./components/PartnerMarquee";
import { AnimatedCounter } from "./components/AnimatedCounter";

const IMPACT_METRICS = [
  {
    target: 1.1,
    decimals: 1,
    suffix: "B",
    label: "DATA EVENTS RECORDED",
    desc: "Our network of over 86,000 chargers delivers data to help inform your business decisions.",
  },
  {
    target: 235,
    decimals: 0,
    suffix: "M",
    label: "KWHRS TOTAL ENERGY SAVED",
    desc: "Avoid using energy from the grid and extend the life of your facilities.",
  },
  {
    target: 349,
    decimals: 0,
    suffix: "M",
    label: "LBS CO2 SAVED",
    desc: "Lower your carbon footprint and introduce greater sustainability to your operations.",
  },
  {
    target: 40,
    decimals: 0,
    prefix: "$",
    suffix: "M+",
    label: "ENERGY SAVINGS EVERY YEAR",
    desc: "Reduce unnecessary costs and increase savings with more efficient energy solutions.",
  },
];

const TEAM_GOALS = [
  {
    index: "01",
    total: "/04",
    eyebrow: "Years of experience",
    subEyebrow: "from 1979 to now",
    target: 40,
    decimals: 0,
    suffix: "+",
    title: "Decades of execution behind the future of industrial infrastructure.",
    desc: "Motive has been a leader in the industry for decades, and we continue to grow and innovate with each passing year.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Years-of-Experince-300x184-01-01.webp",
    alt: "Image of a Motive employee using a tablet to design energy and solutions for industrial operations",
  },
  {
    index: "02",
    total: "/04",
    eyebrow: "locations / operational coverage",
    subEyebrow: "Motive locations",
    target: 42,
    decimals: 0,
    suffix: "",
    title: "Coverage to support operations across the country",
    desc: "Our network helps Motive deliver, support, and grow across the markets where industrial customers operate.",
    image: "https://motiveone.com/wp-content/uploads/2026/07/goals-2.webp",
    alt: "Aerial photograph of Motive's California headquarters for industrial operations solutions",
  },
  {
    index: "03",
    total: "/04",
    eyebrow: "Number of Employees",
    subEyebrow: "team members",
    target: 1.2,
    decimals: 1,
    suffix: "k",
    title: "Driven by the knowledge and expertise of our team members.",
    desc: "Motive brings together operators, engineers, technicians, service teams, and specialists across energy, connectivity, infrastructure, and managed operations.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/ESS-Batteries-1-300x184-01-01-01.webp",
    alt: "Photograph of a Motive employee working with industrial batteries in an Energy Storage Systems solution for industrial operations",
  },
  {
    index: "04",
    total: "/04",
    eyebrow: "Operational coverage",
    subEyebrow: "states covered",
    target: 50,
    decimals: 0,
    suffix: "",
    title: "Serving customers in every state of the US.",
    desc: "Motive offers coverage in all 50 states in the US, ensuring our customers can access our service no matter where they're located.",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Coverage-50-States-1-300x184-01.webp",
    alt: "Photograph of an infrastructure tower on a rugged wilderness trail, showcasing Motive's industrial operations solutions offering coverage in all 50 US states",
  },
];

const PARTNER_LOGOS = [
  { name: "Albertsons", src: "https://motiveone.com/wp-content/uploads/2026/07/albertsons.webp" },
  { name: "Amazon", src: "https://motiveone.com/wp-content/uploads/2026/07/amazon.webp" },
  { name: "Boost Mobile", src: "https://motiveone.com/wp-content/uploads/2026/07/boost-mobile.webp" },
  { name: "Amazon Prime Air", src: "https://motiveone.com/wp-content/uploads/2026/07/amazon-prime-air.webp" },
  { name: "Brisbane Airport", src: "https://motiveone.com/wp-content/uploads/2026/07/brisbane-airport.webp" },
  { name: "British Airways", src: "https://motiveone.com/wp-content/uploads/2026/07/british-airways.webp" },
  { name: "Crown Castle", src: "https://motiveone.com/wp-content/uploads/2026/07/crown-castle.webp" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (b-hero) */}
      <HomeHero />

      {/* 2. Interactive Warehouse Sequence (b-sequence) */}
      <HomeSequence />

      {/* 3. Our Impact (b-about) */}
      <section className="relative bg-surface-dark text-ink-inverse py-section border-b border-border-dark overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://motiveone.com/wp-content/uploads/2026/08/about_poster.webp"
            alt="Glow-in-the-dark overlay signifying Motive's interconnected solutions"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-surface-dark/70 via-surface-dark/55 to-surface-dark"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 border-b border-border-dark overflow-hidden py-gutter-sm mb-gutter-xl">
          <div className="flex whitespace-nowrap motive-marquee-track w-max">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                aria-hidden={i > 0}
                className="font-label text-label-mono uppercase text-ink-inverse/70 px-gutter-xl"
              >
                Our impact
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <span className="font-label text-label-mono uppercase text-ink-muted-dark">
              Our impact
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse text-balance">
              Intelligence that produces actionable insights — that drive stronger business decisions.
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border-dark rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-border-dark bg-surface-dark/80 backdrop-blur-sm">
            {IMPACT_METRICS.map((metric) => (
              <li
                key={metric.label}
                className="p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-inverse tabular-nums">
                    <AnimatedCounter
                      target={metric.target}
                      decimals={metric.decimals}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </h3>
                  <h4 className="font-label text-label-mono uppercase text-ink-inverse">
                    {metric.label}
                  </h4>
                </div>
                <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                  {metric.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Our Team (b-goals) */}
      <section className="bg-surface-dark text-ink-inverse py-section border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <p className="font-label text-label-mono uppercase text-ink-muted-dark">
              our team
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-inverse text-balance">
              Innovation is made possible by the people of Motive. Behind each solution, technology, and service is a{" "}
              <span className="text-ink-muted-dark">
                passion for helping our partners achieve their goals.
              </span>
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {TEAM_GOALS.map((goal) => (
              <li
                key={goal.index}
                className="bg-surface-dark-elevated border border-border-dark rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl"
              >
                <div className="flex items-start justify-between gap-gutter-md border-b border-border-dark pb-gutter-md">
                  <div className="flex items-baseline gap-0.5 font-label text-label-mono tabular-nums">
                    <span className="text-ink-inverse">{goal.index}</span>
                    <span className="text-ink-muted-dark">{goal.total}</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-label text-label-mono uppercase text-ink-inverse">
                      {goal.eyebrow}
                    </span>
                    <span className="block font-label text-label-mono uppercase text-ink-muted-dark">
                      {goal.subEyebrow}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-end">
                  <div className="sm:col-span-7 flex flex-col gap-gutter-md">
                    <span className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse tabular-nums">
                      <AnimatedCounter
                        target={goal.target}
                        decimals={goal.decimals}
                        suffix={goal.suffix}
                      />
                    </span>
                    <h3 className="font-headline text-title-lg text-ink-inverse text-balance">
                      {goal.title}
                    </h3>
                    <p className="font-body text-body-sm text-ink-muted-dark text-pretty">
                      {goal.desc}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <img
                      src={goal.image}
                      alt={goal.alt}
                      className="w-full h-36 object-cover rounded-sm border border-border-dark"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Total Revenue Growth (b-revenue) */}
      <HomeRevenueChart />

      {/* 6. Trusted by the best + Bob's Vision (b-testimonials) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-ink-primary max-w-2xl text-balance">
            Trusted by the best in every industry we serve.
          </h2>
        </div>

        {/* Full-Width Partner Logos Panning Marquee */}
        <div className="my-gutter-xl">
          <PartnerMarquee />
        </div>

        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin reveal-on-scroll">
          {/* Bob Istwan Quote */}
          <div className="pt-gutter-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <img
                src="https://motiveone.com/wp-content/uploads/2026/07/bob-istwan.webp"
                alt="Bob Istwan, CEO of Motive"
                className="w-full h-80 lg:h-[420px] object-cover rounded-sm border border-border-subtle"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                BOB&apos;S VISION
              </span>
              <blockquote className="font-headline text-headline-md text-ink-primary text-balance">
                Most organizations still manage energy, connectivity, and intelligence as separate conversations with separate vendors. Customers need one accountable partner that understands how they work together and connects them around the same solution.
              </blockquote>
              <div className="pt-gutter-sm border-t border-border-subtle flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg text-ink-primary">
                  Bob Istwan
                </span>
                <span className="font-label text-label-mono uppercase text-ink-muted">
                  CEO, Motive
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ready to partner with us? CTA (b-cta) */}
      <CtaSection />
    </>
  );
}

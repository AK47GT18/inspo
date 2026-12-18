"use client";

import { AnimatedCounter } from "./AnimatedCounter";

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
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    alt: "Motive engineer using a tablet to design energy and solutions for industrial operations",
  },
  {
    index: "02",
    total: "/04",
    eyebrow: "locations / operational coverage",
    subEyebrow: "Motive Malawi hubs",
    target: 8,
    decimals: 0,
    suffix: "",
    title: "Coverage to support operations across Malawi",
    desc: "Our regional network from Lilongwe and Blantyre to Mzuzu helps Motive deliver, support, and grow across Malawi's industrial corridors.",
    image: "https://motiveone.com/wp-content/uploads/2026/07/goals-2.webp",
    alt: "Aerial photograph of Motive's regional operations hub",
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
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    alt: "Motive technician working with industrial systems and infrastructure",
  },
  {
    index: "04",
    total: "/04",
    eyebrow: "Operational coverage",
    subEyebrow: "districts covered",
    target: 28,
    decimals: 0,
    suffix: "",
    title: "Serving customers in all 28 districts of Malawi.",
    desc: "Motive offers coverage across every district in Malawi — Northern, Central, and Southern regions — ensuring reliable service wherever you operate.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
    alt: "Motive operations leadership supporting all 28 districts of Malawi",
  },
];

export function TeamGoalsStack() {
  return (
    <section className="bg-[#111111] text-ink-inverse py-section border-b border-border-dark">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md max-w-4xl reveal-on-scroll">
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

        {/* Full-Height Single-Slot Sticky Cards: each card completely covers the previous one */}
        <ul className="relative flex flex-col gap-gutter-xl">
          {TEAM_GOALS.map((goal, idx) => (
            <li
              key={goal.index}
              className="sticky top-20 min-h-[78vh] bg-[#181818] border border-white/[0.08] rounded-md p-gutter-lg lg:p-gutter-xl shadow-2xl overflow-hidden flex items-center"
              style={{ zIndex: idx + 1 }}
            >
              {/* Subtle Corner Brackets (.b-goals__stack__corners) */}
              <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#E0E0E0]/40 rounded-tl-xs" />
              <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#E0E0E0]/40 rounded-tr-xs" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#E0E0E0]/40 rounded-bl-xs" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#E0E0E0]/40 rounded-br-xs" />

              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
                {/* Left Column: Index + Giant Stat */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-xl border-b lg:border-b-0 lg:border-r border-white/[0.08] pb-gutter-lg lg:pb-0 lg:pr-gutter-xl min-h-[340px] lg:min-h-[54vh]">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex items-baseline gap-0.5 font-label text-label-mono tabular-nums">
                      <span className="text-ink-inverse">{goal.index}</span>
                      <span className="text-white/25">{goal.total}</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-label text-label-mono uppercase text-ink-inverse">
                        {goal.eyebrow}
                      </span>
                      <span className="block font-label text-label-mono uppercase text-white/45">
                        {goal.subEyebrow}
                      </span>
                    </div>
                  </div>

                  <span className="font-display text-[84px] leading-[86px] lg:text-[136px] lg:leading-[132px] tracking-[-3px] text-ink-inverse tabular-nums">
                    <AnimatedCounter
                      target={goal.target}
                      decimals={goal.decimals}
                      suffix={goal.suffix}
                    />
                  </span>
                </div>

                {/* Right Column: Title, Large Image, Description */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg">
                  <h3 className="font-headline text-headline-md lg:text-headline-lg text-ink-inverse text-balance">
                    {goal.title}
                  </h3>
                  <img
                    src={goal.image}
                    alt={goal.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-56 sm:h-72 object-cover rounded-sm border border-white/10"
                  />
                  <p className="font-body text-body-md text-ink-muted-dark text-pretty">
                    {goal.desc}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

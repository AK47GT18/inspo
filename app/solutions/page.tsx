import type { Metadata } from "next";
import { SolutionsCapabilities } from "./SolutionsCapabilities";
import { CtaSection } from "../components/CtaSection";
import { MotiveMotionMark } from "../components/MotiveMark";

export const metadata: Metadata = {
  title: "End-to-End Energy & Connectivity Solutions",
  description:
    "Custom end-to-end solutions across Energy, Connectivity, and Infrastructure that give you power over today and tomorrow.",
};

const PROCESS_STEPS = [
  {
    icon: "https://motiveone.com/wp-content/uploads/2026/08/Motive-Solutions-Explore-All-Solutions-Icons-Graph.svg",
    title: "Assessment",
    desc: "We start by gaining an understanding of your site, existing equipment, and operating needs.",
  },
  {
    icon: "https://motiveone.com/wp-content/uploads/2026/08/Motive-Solutions-Explore-All-Solutions-Icons-Puzzle.svg",
    title: "Planning",
    desc: "We work with you to develop a tailored solution based on your site, infrastructure, current needs, and long-term requirements.",
  },
  {
    icon: "https://motiveone.com/wp-content/uploads/2026/08/Motive-Solutions-Explore-All-Solutions-Icons-Papers.svg",
    title: "Deployment",
    desc: "We will be there to coordinate each phase of the project, including implementing it on your site or in your facility.",
  },
  {
    icon: "https://motiveone.com/wp-content/uploads/2026/08/Motive-Solutions-Explore-All-Solutions-Icons-Eye.svg",
    title: "Management",
    desc: "After deployment, our team will work with you to ensure you continue to receive your desired results.",
  },
  {
    icon: "https://motiveone.com/wp-content/uploads/2026/08/Motive-Solutions-Explore-All-Solutions-Icons-Headphones.svg",
    title: "Maintenance",
    desc: "We'll be there to monitor your solutions and provide assistance whenever you need it.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* 1. Solutions Hero (b-hero_solutions bg-white) */}
      <section className="relative bg-surface text-ink-primary min-h-[calc(100vh-48px)] pt-10 lg:pt-14 pb-4 lg:pb-6 flex flex-col overflow-hidden">
        <div className="max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin flex-1 flex flex-col relative">
          {/* Animated Background Motive M Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center my-6 lg:my-0"
          >
            <div className="w-[74%] lg:w-[78%] max-w-[1040px] mx-auto">
              <MotiveMotionMark variant="light" className="w-full h-auto" />
            </div>
          </div>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="relative z-10 inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-tight text-ink-primary mb-3 hero-enter"
          >
            <svg
              aria-hidden="true"
              width="9"
              height="12"
              viewBox="0 0 9 12"
              fill="none"
            >
              <path
                d="M0.599609 0V8H8.09961M5.09961 11L8.09961 8L5.09961 5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <span aria-current="page">Solutions</span>
          </nav>

          {/* Hero Title */}
          <h1 className="relative z-10 font-display text-[38px] leading-[42px] tracking-[-0.02em] lg:text-[74px] lg:leading-[71px] lg:tracking-[-0.03em] text-ink-primary lg:max-w-[74.5%] mb-6 lg:mb-3 text-balance hero-enter">
            Custom end-to-end solutions that give you power over today and
            tomorrow.
          </h1>

          {/* Bottom Capabilities Strip */}
          <SolutionsCapabilities />
        </div>
      </section>

      {/* 2. How We Work — Process + One Trusted Partner (b-how_we_work) */}
      <section className="bg-surface text-ink-primary py-24 lg:py-36">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
          {/* Centered Header */}
          <div className="flex flex-col items-center text-center gap-3 mb-20 lg:mb-32 reveal-on-scroll">
            <span className="font-label text-[11px] leading-none uppercase tracking-tight text-ink-primary">
              HOW WE WORK
            </span>
            <h2 className="font-display text-[38px] leading-[42px] tracking-[-0.02em] lg:text-[74px] lg:leading-[71px] lg:tracking-[-0.03em] text-ink-primary">
              With you at
              <br />
              every step.
            </h2>
          </div>

          {/* 50/50 Split: OUR PROCESS on Left, 2-Column 5 Steps on Right */}
          <div className="border-t border-black/10 flex flex-col lg:flex-row reveal-on-scroll">
            <div className="lg:flex-1 pt-5 mb-12 lg:mb-0">
              <h4 className="font-label text-[11px] leading-none uppercase tracking-tight text-ink-primary">
                OUR PROCESS
              </h4>
            </div>

            <div className="lg:flex-1 lg:border-l lg:border-black/10 lg:px-5 pt-5 relative grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {PROCESS_STEPS.map((item) => (
                <article key={item.title} className="flex flex-col">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 object-contain mb-3"
                  />
                  <h5 className="font-headline text-[17px] leading-[21px] text-ink-primary mb-3">
                    {item.title}
                  </h5>
                  <p className="font-body text-[15px] leading-[20px] text-ink-primary/45 text-pretty">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom Split: One Trusted Partner + Photo */}
          <div className="mt-24 lg:mt-40 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal-on-scroll">
            <div className="lg:pl-24 flex flex-col justify-center">
              <span className="font-label text-[11px] leading-none uppercase tracking-tight text-ink-primary mb-3.5">
                HOW WE WORK
              </span>
              <h2 className="font-display text-[30px] leading-[33px] tracking-[-0.01em] lg:text-[34px] lg:leading-[37px] lg:tracking-[-0.02em] text-ink-primary lg:max-w-[65%] mb-6">
                One trusted partner
                <br />
                for your business.
              </h2>
              <p className="font-body text-[17px] leading-[22px] text-ink-primary/45 lg:max-w-[65%] text-pretty">
                Rather than balancing communications across multiple vendors,
                you can stay connected with just one trusted point of contact
                who ensures you never miss a step.
              </p>
            </div>

            <div className="rounded-[12px] overflow-hidden">
              <img
                src="https://motiveone.com/wp-content/uploads/2026/07/how-we-work.webp"
                alt="Motive team collaborating on an integrated energy and connectivity deployment"
                className="w-full h-auto object-cover rounded-[12px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA (b-cta) */}
      <CtaSection
        heading="Let us create your custom solution."
        buttonLabel="get started"
      />
    </>
  );
}

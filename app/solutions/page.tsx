import type { Metadata } from "next";
import { SolutionsCapabilities } from "./SolutionsCapabilities";
import { CtaSection } from "../components/CtaSection";
import { ScrollExpandMedia } from "../components/ScrollExpandMedia";

export const metadata: Metadata = {
  title: "End-to-End Energy & Connectivity Solutions",
  description:
    "Custom end-to-end solutions across Energy, Connectivity, and Infrastructure that give you power over today and tomorrow.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Assessment",
    desc: "We start by gaining an understanding of your site, existing equipment, and operating needs.",
  },
  {
    step: "02",
    title: "Planning",
    desc: "We work with you to develop a tailored solution based on your site, infrastructure, current needs, and long-term requirements.",
  },
  {
    step: "03",
    title: "Deployment",
    desc: "We will be there to coordinate each phase of the project, including implementing it on your site or in your facility.",
  },
  {
    step: "04",
    title: "Management",
    desc: "After deployment, our team will work with you to ensure you continue to receive your desired results.",
  },
  {
    step: "05",
    title: "Maintenance",
    desc: "We'll be there to monitor your solutions and provide assistance whenever you need it.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* 1. Solutions Hero + Capabilities (b-hero_solutions bg-white) */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md hero-enter">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                Solutions
              </span>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-primary text-balance">
                Custom end-to-end solutions that give you power over today and tomorrow.
              </h1>
            </div>
            <div className="lg:col-span-5 hero-enter-delay-1">
              <p className="font-body text-body-lg text-ink-muted text-pretty">
                Integrated solar, battery storage, private 5G, and turnkey EPC infrastructure engineered under one roof.
              </p>
            </div>
          </div>

          <SolutionsCapabilities />
        </div>

        <div className="w-full pt-gutter-xl">
          <ScrollExpandMedia
            src="https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp"
            alt="Battery Energy Storage System and solar arrays"
            caption="Integrated Solutions"
          />
        </div>
      </section>

      {/* 2. How We Work — 5-Step Process (b-how_we_work) */}
      <section className="bg-surface-stone text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl reveal-on-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-6">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                HOW WE WORK
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary mt-gutter-sm">
                With you at every step.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                OUR PROCESS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-border-subtle bg-surface rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-mono uppercase text-motive-orange tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-headline text-title-lg text-ink-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-ink-muted text-pretty">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Work — One Trusted Partner */}
      <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center reveal-on-scroll">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-mono uppercase text-ink-muted">
              HOW WE WORK
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary text-balance">
              One trusted partner for your business.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-body text-body-lg text-ink-muted text-pretty">
              Rather than balancing communications across multiple vendors, you can stay connected with just one trusted point of contact who ensures you never miss a step.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CTA (b-cta) */}
      <CtaSection heading="Let us create your custom solution." />
    </>
  );
}

import Link from "next/link";
import { MotiveMotionMark } from "./MotiveMark";

interface CtaSectionProps {
  heading?: React.ReactNode;
  buttonLabel?: string;
  href?: string;
}

export function CtaSection({
  heading = (
    <>
      Ready to
      <br />
      partner with us?
    </>
  ),
  buttonLabel = "Get started",
  href = "/contact",
}: CtaSectionProps) {
  return (
    <section className="relative bg-surface-dark text-ink-inverse min-h-[85vh] flex items-center justify-center py-section-lg lg:py-44 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <MotiveMotionMark variant="dark" className="w-[92vw] lg:w-[81%] max-w-[1180px] h-auto" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin flex flex-col items-center text-center gap-gutter-xl reveal-on-scroll">
        <h2 className="font-display text-display-lg-mobile lg:text-[76px] lg:leading-[78px] lg:tracking-[-2px] text-ink-inverse text-balance">
          {heading}
        </h2>
        <Link
          href={href}
          className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-xs border border-border-dark bg-surface-dark/80 text-ink-inverse font-label text-label-sm uppercase hover:bg-surface hover:text-ink-primary transition-colors duration-state-change"
        >
          <span>{buttonLabel}</span>
          <span
            className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            north_east
          </span>
        </Link>
      </div>
    </section>
  );
}

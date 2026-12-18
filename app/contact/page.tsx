import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { MotiveMotionMark } from "../components/MotiveMark";

export const metadata: Metadata = {
  title: "Contact us | Motive",
  description:
    "Get in touch with the Motive team. Whether you have a question about our products and services, need support, or want to explore a partnership, our team is ready to assist.",
};

export default function ContactPage() {
  return (
    <>
      {/* 1. Dark Hero Contact (b-hero_contact bg-motive-black white) */}
      <section className="bg-surface-dark text-ink-inverse py-section border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl hero-enter">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                Contact us
              </span>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse text-balance">
                Get in touch with the Motive team.
              </h1>
              <p className="font-body text-body-lg text-ink-muted-dark text-pretty">
                Whether you have a question about our products and services, need support, or want to explore a partnership, our team is ready to assist.
              </p>
            </div>

            <div className="border-t border-border-dark pt-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                  Malawi Headquarters
                </span>
                <p className="font-body text-body-sm text-ink-inverse tabular-nums">
                  Plot 42, Area 3, Kamuzu Procession Rd.
                  <br />
                  Lilongwe, Malawi
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                  Phone
                </span>
                <a
                  href="tel:+2651755250"
                  className="font-body text-body-sm text-ink-inverse hover:underline tabular-nums w-fit"
                >
                  +265 1 755 250
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 hero-enter-delay-1">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 2. Find the Motive team closest to you (b-location_cta) */}
      <section className="relative bg-surface text-ink-primary py-24 lg:py-36 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <MotiveMotionMark
            variant="light"
            className="w-[82%] max-w-[960px] h-auto"
          />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl reveal-on-scroll">
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-ink-primary max-w-2xl text-balance">
            Find the Motive team closest to you.
          </h2>
          <Link
            href="/locations"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change shrink-0"
          >
            <span>View all locations</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

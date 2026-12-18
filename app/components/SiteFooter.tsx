import Link from "next/link";
import { FooterWordmark } from "./FooterWordmark";

export function SiteFooter() {
  return (
    <footer
      id="motive-footer"
      role="contentinfo"
      className="bg-surface-dark text-ink-inverse pt-section pb-gutter-xl border-t border-border-dark"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Full-Width Motive Wordmark with Staggered Scroll Reveal */}
        <FooterWordmark />

        {/* Footer Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pt-gutter-md">
          {/* Headquarters + LinkedIn */}
          <div className="md:col-span-5 flex flex-col gap-gutter-lg">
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

            <div>
              <a
                href="https://www.linkedin.com/company/motive-one/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Motive on LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-dark text-ink-inverse hover:bg-surface-dark-elevated transition-colors duration-state-change"
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 22 22"
                  fill="none"
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.5625 2.0625H3.4375C3.07283 2.0625 2.72309 2.20737 2.46523 2.46523C2.20737 2.72309 2.0625 3.07283 2.0625 3.4375V18.5625C2.0625 18.9272 2.20737 19.2769 2.46523 19.5348C2.72309 19.7926 3.07283 19.9375 3.4375 19.9375H18.5625C18.9272 19.9375 19.2769 19.7926 19.5348 19.5348C19.7926 19.2769 19.9375 18.9272 19.9375 18.5625V3.4375C19.9375 3.07283 19.7926 2.72309 19.5348 2.46523C19.2769 2.20737 18.9272 2.0625 18.5625 2.0625ZM8.25 15.125C8.25 15.3073 8.17757 15.4822 8.04864 15.6111C7.9197 15.7401 7.74484 15.8125 7.5625 15.8125C7.38016 15.8125 7.2053 15.7401 7.07636 15.6111C6.94743 15.4822 6.875 15.3073 6.875 15.125V9.625C6.875 9.44266 6.94743 9.2678 7.07636 9.13886C7.2053 9.00993 7.38016 8.9375 7.5625 8.9375C7.74484 8.9375 7.9197 9.00993 8.04864 9.13886C8.17757 9.2678 8.25 9.44266 8.25 9.625V15.125ZM7.5625 8.25C7.35854 8.25 7.15916 8.18952 6.98957 8.0762C6.81998 7.96289 6.6878 7.80183 6.60975 7.61339C6.5317 7.42496 6.51127 7.21761 6.55107 7.01756C6.59086 6.81752 6.68907 6.63377 6.8333 6.48955C6.97752 6.34532 7.16127 6.24711 7.36131 6.20732C7.56136 6.16752 7.76871 6.18795 7.95714 6.266C8.14558 6.34405 8.30664 6.47623 8.41995 6.64582C8.53327 6.81541 8.59375 7.01479 8.59375 7.21875C8.59375 7.49225 8.4851 7.75456 8.2917 7.94795C8.09831 8.14135 7.836 8.25 7.5625 8.25ZM15.8125 15.125C15.8125 15.3073 15.7401 15.4822 15.6111 15.6111C15.4822 15.7401 15.3073 15.8125 15.125 15.8125C14.9427 15.8125 14.7678 15.7401 14.6389 15.6111C14.5099 15.4822 14.4375 15.3073 14.4375 15.125V12.0312C14.4375 11.5754 14.2564 11.1382 13.9341 10.8159C13.6118 10.4936 13.1746 10.3125 12.7188 10.3125C12.2629 10.3125 11.8257 10.4936 11.5034 10.8159C11.1811 11.1382 11 11.5754 11 12.0312V15.125C11 15.3073 10.9276 15.4822 10.7986 15.6111C10.6697 15.7401 10.4948 15.8125 10.3125 15.8125C10.1302 15.8125 9.9553 15.7401 9.82636 15.6111C9.69743 15.4822 9.625 15.3073 9.625 15.125V9.625C9.62585 9.4566 9.68848 9.29437 9.80101 9.16909C9.91354 9.0438 10.0681 8.96417 10.2355 8.94531C10.4028 8.92645 10.5713 8.96966 10.7089 9.06675C10.8465 9.16383 10.9436 9.30805 10.982 9.47203C11.447 9.15653 11.9893 8.97368 12.5504 8.9431C13.1116 8.91253 13.6705 9.03539 14.1671 9.29849C14.6637 9.56159 15.0793 9.955 15.3692 10.4365C15.659 10.9179 15.8123 11.4693 15.8125 12.0312V15.125Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <nav aria-label="Footer Solutions" className="md:col-span-2 flex flex-col gap-gutter-sm">
            <Link
              href="/solutions"
              className="font-headline text-title-md text-ink-inverse hover:text-ink-muted-dark transition-colors duration-state-change"
            >
              Solutions
            </Link>
            <Link
              href="/solutions#energy"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Energy
            </Link>
            <Link
              href="/solutions#connectivity"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Connectivity
            </Link>
            <Link
              href="/solutions#infrastructure"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Infrastructure
            </Link>
          </nav>

          {/* Company */}
          <nav aria-label="Footer Company" className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-headline text-title-md text-ink-inverse">
              Company
            </span>
            <Link
              href="/products-services"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Products &amp; Services
            </Link>
            <Link
              href="/resources"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Resources
            </Link>
            <Link
              href="/about-us"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              About Us
            </Link>
            <Link
              href="/locations"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Locations
            </Link>
            <Link
              href="/contact"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Contact
            </Link>
          </nav>

          {/* Motive Portfolio */}
          <nav aria-label="Footer Motive Portfolio" className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-headline text-title-md text-ink-inverse">
              Motive Portfolio
            </span>
            <a
              href="https://act-chargers.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Advanced Charging Technologies
            </a>
            <a
              href="https://www.gxc.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              GXC
            </a>
            <a
              href="https://www.motiveworkforce.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Motive Workforce
            </a>
          </nav>
        </div>

        {/* Legal Bar */}
        <div className="border-t border-border-dark pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <p className="font-body text-body-sm text-ink-muted-dark">
              © 2026 Motive Malawi · All rights reserved
            </p>
            <span className="font-label text-label-mono uppercase text-ink-inverse/80">
              Developed by Arthony Kanjira
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <Link
              href="/privacy-policy"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy-policy"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Privacy Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Cookie Settings
            </Link>
            <Link
              href="/locations"
              className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse transition-colors duration-state-change"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

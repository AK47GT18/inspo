"use client";

import Link from "next/link";

const CAPABILITIES = [
  {
    num: "01",
    name: "Energy",
    dotColor: "#ff6824",
    href: "/products-services#energy",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
    alt: "Battery Energy Storage System and commercial solar installation",
  },
  {
    num: "02",
    name: "Connectivity",
    dotColor: "#00a1ff",
    href: "/products-services#cybersecurity-monitoring",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
    alt: "Private wireless and enterprise network connectivity",
  },
  {
    num: "03",
    name: "Infrastructure",
    dotColor: "#bdf140",
    href: "/products-services#epc",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
    alt: "Industrial infrastructure engineering and field execution",
  },
];

export function SolutionsCapabilities() {
  return (
    <div className="mt-auto border-t border-black/10 pt-4 lg:pt-5 flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-16 xl:gap-24 relative z-10">
      <span className="font-label text-[11px] leading-none uppercase tracking-tight text-ink-primary shrink-0">
        OUR CAPABILITIES
      </span>

      <p className="font-headline text-[17px] leading-[22px] text-ink-primary lg:max-w-[260px] text-pretty">
        We are an EPC that works with you to design and deploy turnkey energy,
        connectivity, and infrastructure solutions that increase efficiency and
        maximize your ROI.
      </p>

      <ul className="lg:ml-auto flex flex-col lg:flex-row gap-3 lg:gap-2.5 w-full lg:w-auto">
        {CAPABILITIES.map((cap) => (
          <li key={cap.num} className="lg:w-[202px] flex flex-col gap-3">
            <Link
              href={cap.href}
              className="group flex items-center border-t border-black/10 lg:border-t-0 py-3 lg:py-0"
            >
              <span className="font-label text-[11px] leading-none text-ink-primary/40 mr-2 tabular-nums">
                {cap.num}
              </span>
              <span
                className="w-[5px] h-[5px] rounded-full mr-1.5 shrink-0"
                style={{ backgroundColor: cap.dotColor }}
                aria-hidden="true"
              />
              <span className="font-label text-[11px] leading-none uppercase tracking-tight text-ink-primary group-hover:opacity-70 transition-opacity">
                {cap.name}
              </span>
              <svg
                aria-hidden="true"
                className="ml-auto w-2 h-2 lg:hidden"
                viewBox="0 0 8 8"
                fill="none"
              >
                <path
                  d="M0.455383 7.45782L7.26886 0.644347M1.80072 0.644348L7.26886 0.644347L7.26886 6.11249"
                  stroke="currentColor"
                  strokeWidth="1.28885"
                />
              </svg>
            </Link>

            <Link
              href={cap.href}
              className="hidden lg:block rounded-[12px] overflow-hidden aspect-[16/9] group bg-surface-stone"
            >
              <img
                src={cap.image}
                alt={cap.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

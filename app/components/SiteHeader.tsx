"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MotiveMarkSmall } from "./MotiveMark";

type DropdownKey = "industries" | "solutions" | "products" | "about" | null;

const INDUSTRIES_CARDS = [
  {
    title: "Distribution Centers",
    href: "/industries#distribution-centers",
    image: "https://motiveone.com/wp-content/uploads/2026/07/environment-mobile-2560.webp",
  },
  {
    title: "Airports",
    href: "/industries#airports",
    image: "https://motiveone.com/wp-content/uploads/2026/07/0000.webp",
  },
  {
    title: "Ports",
    href: "/industries#ports",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Shipping-Port-IndustriesPage2.webp",
  },
  {
    title: "Agriculture",
    href: "/industries#agriculture",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive-Industries-Agriculture-IndustriesPage3.webp",
  },
];

const SOLUTIONS_CARDS = [
  {
    title: "Energy",
    href: "/solutions#energy",
    image: "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
  },
  {
    title: "Connectivity",
    href: "/solutions#connectivity",
    image: "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
  },
  {
    title: "Infrastructure",
    href: "/solutions#infrastructure",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
  },
];

const ABOUT_CARDS = [
  {
    title: "Locations",
    href: "/locations",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp",
  },
  {
    title: "Community",
    href: "/about-us#community",
    image: "https://motiveone.com/wp-content/uploads/2026/08/community-bg1.webp",
  },
  {
    title: "Careers",
    href: "/about-us#careers",
    image: "https://motiveone.com/wp-content/uploads/2026/08/explore-bg.webp",
  },
];

const PRODUCTS_TREE = [
  {
    pillar: "Energy",
    accent: "bg-motive-orange",
    groups: [
      {
        name: "Sustainable Solutions",
        items: ["Solar", "BESS", "BESS + EMS", "EVSE Level 2 & 3", "Operations & Maintenance", "Monitoring", "Panel Cleaning", "EVSE Service"],
      },
      {
        name: "Industrial Batteries & Chargers",
        items: ["Industrial Batteries", "Chargers", "ACT Polarlink", "ACTIntelligent & Battview III", "Accessories & Parts", "Battery Handling Equipment", "Maintenance Programs", "Charger Care", "Field Services", "Shop Services", "Industrial Battery Recycling", "Battery Rentals"],
      },
      {
        name: "Automotive & Commercial Batteries",
        items: ["Automotive and Commercial Batteries", "Installation, Delivery, Route Services", "Automotive and Commercial Battery Recycling"],
      },
      {
        name: "Energy Credits",
        items: ["Charglink", "Smart Rebates"],
      },
    ],
  },
  {
    pillar: "Connectivity",
    accent: "bg-motive-blue",
    groups: [
      {
        name: "Private Wireless",
        items: ["Private LTE Network", "Private 5G Network", "GXC Onyx", "Wireless Assessment and Design", "Wireless Deployment and Integration", "Managed Wireless Monitoring and Support"],
      },
      {
        name: "Managed IT",
        items: ["Network Infrastructure", "Cybersecurity Tools", "Cloud and Productivity Platforms", "Fully Managed IT", "Co Managed IT", "Cybersecurity Services"],
      },
      {
        name: "Monitoring",
        items: ["Surveillance Systems", "Mobile Surveillance Tower", "Mounted Surveillance Systems", "Network Operations Center", "Network & IT Monitoring", "Energy Monitoring", "Cybersecurity Monitoring"],
      },
    ],
  },
  {
    pillar: "Infrastructure",
    accent: "bg-primary",
    groups: [
      {
        name: "Infrastructure Delivery",
        items: ["Pre-Construction", "Construction"],
      },
    ],
  },
];

const POPULAR_PRODUCTS = [
  "Surveillance Systems",
  "Industrial Batteries",
  "ACT Quantum 3 Charger",
  "ACT Quantum 2 Charger",
  "Certified Pre-Owned Batteries",
  "Lithium Ion Batteries",
  "Network Operations Center",
  "Mounted Surveillance Systems",
];

const POPULAR_SERVICES = [
  "Monitoring",
  "Smart Rebates",
  "Shop Services",
  "Industrial Battery Recycling",
  "Battery Rentals",
  "Cybersecurity Monitoring",
  "Energy Monitoring",
  "Network & IT Monitoring",
];

const NAV_LINKS: { href: string; label: string; dropdown?: Exclude<DropdownKey, null> }[] = [
  { href: "/industries", label: "Industries", dropdown: "industries" },
  { href: "/solutions", label: "Solutions", dropdown: "solutions" },
  { href: "/products-services", label: "Products & Services", dropdown: "products" },
  { href: "/resources", label: "Resources" },
  { href: "/about-us", label: "About Us", dropdown: "about" },
];

const SEARCH_INDEX = [
  { title: "Home", category: "Overview", href: "/", desc: "One partner for your industrial operations — Energy, Connectivity, and Intelligence." },
  { title: "About Motive", category: "Company", href: "/about-us", desc: "Industrial power with human values. History, values, safety, and leadership." },
  { title: "Solutions", category: "Platform", href: "/solutions", desc: "Custom end-to-end Energy, Connectivity, and Infrastructure solutions." },
  { title: "Industries We Serve", category: "Sectors", href: "/industries", desc: "Distribution Centers, Ports, Airports, Agriculture, Telecom, Oil & Gas." },
  { title: "Our Locations", category: "Network", href: "/locations", desc: "Nationwide branches in CA, NV, TX, AZ, and WA." },
  { title: "Products & Services", category: "Catalog", href: "/products-services", desc: "Solar, BESS + EMS, EVSE, ACT Chargers, GXC Onyx Private 5G, and 24/7 NOC." },
  { title: "Resources", category: "Insights", href: "/resources", desc: "Case studies, technical specifications, and industrial energy insights." },
  { title: "Contact Us", category: "Get Started", href: "/contact", desc: "Get in touch with the Motive team or reach Corporate Headquarters." },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const lastScrollY = useRef(0);

  const isDarkHeroRoute =
    pathname === "/" ||
    pathname === "/about-us" ||
    pathname === "/contact";
  const isLightHeader = !isDarkHeroRoute || openDropdown !== null;

  const openSearch = () => {
    setQuery("");
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeSearch = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    closeSearch();
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const footerActive = document.documentElement.hasAttribute(
        "data-footer-logo-active"
      );
      if (footerActive) {
        setHiddenOnScroll(false);
      } else if (y > 96 && y > lastScrollY.current + 6) {
        setHiddenOnScroll(true);
        setOpenDropdown(null);
      } else if (y < lastScrollY.current - 6 || y <= 48) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = SEARCH_INDEX.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <header
        key={pathname}
        onMouseLeave={() => setOpenDropdown(null)}
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-surface-enter header-route-transition ${
          isLightHeader
            ? "bg-surface/95 text-ink-primary border-border-subtle"
            : "bg-surface-dark/90 text-ink-inverse border-border-dark"
        } ${
          hiddenOnScroll && !mobileOpen && !openDropdown
            ? "-translate-y-full"
            : "translate-y-0"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin h-12 flex items-center justify-between gap-gutter-lg">
          {/* Brand Mark */}
          <Link
            href="/"
            className={`flex items-center shrink-0 group transition-colors duration-state-change ${
              isLightHeader ? "text-ink-primary" : "text-ink-inverse"
            }`}
            aria-label="Motive Home"
          >
            <MotiveMarkSmall />
          </Link>

          {/* Primary Navigation (no arrows) */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-gutter-xl">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              const isDropdownOpen = link.dropdown && openDropdown === link.dropdown;
              return (
                <div
                  key={link.href}
                  onMouseEnter={() => setOpenDropdown(link.dropdown ?? null)}
                  className="relative flex items-center"
                >
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-body text-body-sm transition-colors duration-state-change ${
                      isLightHeader
                        ? isActive || isDropdownOpen
                          ? "text-ink-primary border-b border-ink-primary pb-1"
                          : "text-ink-muted hover:text-ink-primary"
                        : isActive
                        ? "text-ink-inverse border-b border-ink-inverse pb-1"
                        : "text-ink-muted-dark hover:text-ink-inverse"
                    }`}
                  >
                    {link.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-gutter-md shrink-0">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center justify-center h-7 px-gutter-md rounded-xs font-label text-label-mono uppercase transition-colors duration-state-change ${
                isLightHeader
                  ? "bg-primary text-on-primary hover:bg-surface-dark-elevated"
                  : "bg-surface text-ink-primary hover:bg-surface-stone"
              }`}
            >
              contact us
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-state-change cursor-pointer ${
                isLightHeader
                  ? "border-border-subtle text-ink-primary hover:bg-surface-stone"
                  : "border-border-dark text-ink-inverse hover:bg-surface-dark-elevated"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Dropdown Panels (White Surface) */}
        {openDropdown === "industries" && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-surface text-ink-primary border-b border-border-subtle shadow-2xl hero-enter">
            <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl grid grid-cols-5 gap-gutter-md">
              <Link
                href="/industries"
                onClick={() => setOpenDropdown(null)}
                className="group rounded-sm border border-border-subtle bg-surface-card-light p-gutter-lg flex flex-col justify-between min-h-48 hover:border-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-mono uppercase text-motive-orange">
                  Industries
                </span>
                <span className="font-headline text-title-lg text-ink-primary flex items-center justify-between gap-gutter-xs">
                  Explore All Industries
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </Link>
              {INDUSTRIES_CARDS.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  onClick={() => setOpenDropdown(null)}
                  className="group relative overflow-hidden rounded-sm border border-border-subtle min-h-48 flex flex-col justify-between p-gutter-md"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/85 via-surface-dark/30 to-surface-dark/40" aria-hidden="true" />
                  <span className="relative z-10 font-headline text-title-md text-ink-inverse">
                    {card.title}
                  </span>
                  <span className="relative z-10 font-label text-label-mono uppercase text-ink-inverse/90 inline-flex items-center gap-1">
                    explore {card.title}
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      north_east
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {openDropdown === "solutions" && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-surface text-ink-primary border-b border-border-subtle shadow-2xl hero-enter">
            <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl grid grid-cols-4 gap-gutter-md">
              <Link
                href="/solutions"
                onClick={() => setOpenDropdown(null)}
                className="group rounded-sm border border-border-subtle bg-surface-card-light p-gutter-lg flex flex-col justify-between min-h-48 hover:border-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-mono uppercase text-motive-orange">
                  Solutions
                </span>
                <span className="font-headline text-title-lg text-ink-primary flex items-center justify-between gap-gutter-xs">
                  Explore All Solutions
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </Link>
              {SOLUTIONS_CARDS.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  onClick={() => setOpenDropdown(null)}
                  className="group relative overflow-hidden rounded-sm border border-border-subtle min-h-48 flex flex-col justify-between p-gutter-md"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/85 via-surface-dark/30 to-surface-dark/40" aria-hidden="true" />
                  <span className="relative z-10 font-headline text-title-md text-ink-inverse">
                    {card.title}
                  </span>
                  <span className="relative z-10 font-label text-label-mono uppercase text-ink-inverse/90 inline-flex items-center gap-1">
                    explore {card.title}
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      north_east
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {openDropdown === "products" && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-surface text-ink-primary border-b border-border-subtle shadow-2xl hero-enter max-h-[75vh] overflow-y-auto">
            <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl">
              {PRODUCTS_TREE.map((col) => (
                <div key={col.pillar} className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm border-b border-border-subtle pb-gutter-xs">
                    <span className={`w-2.5 h-2.5 rounded-full ${col.accent}`} aria-hidden="true" />
                    <span className="font-headline text-title-md text-ink-primary">
                      {col.pillar}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {col.groups.map((grp) => (
                      <div key={grp.name} className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-mono uppercase text-ink-muted">
                          {grp.name}
                        </span>
                        <ul className="flex flex-col gap-1">
                          {grp.items.map((item) => (
                            <li key={item}>
                              <Link
                                href="/products-services"
                                onClick={() => setOpenDropdown(null)}
                                className="font-body text-body-sm text-ink-primary/80 hover:text-motive-orange transition-colors duration-state-change"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {openDropdown === "about" && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-surface text-ink-primary border-b border-border-subtle shadow-2xl hero-enter">
            <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-xl items-center">
              <div className="col-span-4 flex flex-col gap-gutter-md">
                <p className="font-headline text-headline-md text-ink-primary text-balance">
                  Learn the whole story behind Motive
                </p>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  One platform for industrial energy, connectivity, and intelligence.
                </p>
                <div>
                  <Link
                    href="/about-us"
                    onClick={() => setOpenDropdown(null)}
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change"
                  >
                    <span>explore about us</span>
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      north_east
                    </span>
                  </Link>
                </div>
              </div>

              <div className="col-span-8 grid grid-cols-3 gap-gutter-md">
                {ABOUT_CARDS.map((card) => (
                  <Link
                    key={card.title}
                    href={card.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group relative overflow-hidden rounded-sm border border-border-subtle min-h-48 flex flex-col justify-between p-gutter-md"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/85 via-surface-dark/30 to-surface-dark/40" aria-hidden="true" />
                    <span className="relative z-10 font-headline text-title-md text-ink-inverse">
                      {card.title}
                    </span>
                    <span className="relative z-10 font-label text-label-mono uppercase text-ink-inverse/90 inline-flex items-center gap-1">
                      explore {card.title}
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        north_east
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-border-dark bg-surface-dark px-gutter-lg py-gutter-lg flex flex-col gap-gutter-sm text-ink-inverse max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              const isExpanded = mobileExpanded === link.label;
              const subLinks =
                link.dropdown === "industries"
                  ? INDUSTRIES_CARDS.map((c) => ({ label: c.title, href: c.href }))
                  : link.dropdown === "solutions"
                  ? SOLUTIONS_CARDS.map((c) => ({ label: c.title, href: c.href }))
                  : link.dropdown === "about"
                  ? ABOUT_CARDS.map((c) => ({ label: c.title, href: c.href }))
                  : null;

              return (
                <div key={link.href} className="border-b border-border-dark pb-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`font-body text-body-md py-gutter-xs flex-1 ${
                        isActive ? "text-ink-inverse font-medium" : "text-ink-muted-dark"
                      }`}
                    >
                      {link.label}
                    </Link>
                    {subLinks && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : link.label)
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${link.label} submenu`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-xs border border-border-dark text-ink-muted-dark hover:text-ink-inverse cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {isExpanded ? "remove" : "add"}
                        </span>
                      </button>
                    )}
                  </div>
                  {subLinks && isExpanded && (
                    <div className="pl-gutter-md pt-gutter-xs flex flex-col gap-gutter-xs">
                      {subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="font-body text-body-sm text-ink-muted-dark hover:text-ink-inverse py-1"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/locations"
              onClick={() => setMobileOpen(false)}
              className="font-body text-body-md py-gutter-xs border-b border-border-dark text-ink-muted-dark"
            >
              Locations
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-gutter-sm inline-flex items-center justify-center h-11 px-gutter-md rounded-xs bg-surface text-ink-primary font-label text-label-sm uppercase"
            >
              contact us
            </Link>
          </nav>
        )}
      </header>

      {/* Search Dialog with Popular Products & Popular Services */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeSearch();
        }}
        aria-labelledby="search-dialog-title"
        className="motive-dialog m-auto w-[min(760px,calc(100vw-32px))] rounded-sm bg-surface-dark text-ink-inverse border border-border-dark p-0 shadow-2xl"
      >
        <div className="p-gutter-lg border-b border-border-dark flex items-center gap-gutter-md">
          <span className="material-symbols-outlined text-[20px] text-ink-muted-dark" aria-hidden="true">
            search
          </span>
          <label htmlFor="motive-site-search" id="search-dialog-title" className="sr-only">
            Search Motive pages, products, and services
          </label>
          <input
            ref={inputRef}
            id="motive-site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Motive products, services, industries, locations..."
            className="w-full bg-transparent text-body-md text-ink-inverse placeholder:text-ink-muted-dark focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border-dark text-ink-muted-dark hover:text-ink-inverse cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-gutter-lg flex flex-col gap-gutter-lg">
          {query.trim() === "" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pb-gutter-lg border-b border-border-dark">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-mono uppercase text-motive-orange">
                  Popular Products
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_PRODUCTS.map((p) => (
                    <Link
                      key={p}
                      href="/products-services"
                      onClick={closeSearch}
                      className="px-2.5 py-1 rounded-xs border border-border-dark bg-surface-dark-elevated font-body text-body-sm text-ink-inverse hover:border-ink-inverse transition-colors duration-state-change"
                    >
                      {p}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-mono uppercase text-motive-blue">
                  Popular Services
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SERVICES.map((s) => (
                    <Link
                      key={s}
                      href="/products-services"
                      onClick={closeSearch}
                      className="px-2.5 py-1 rounded-xs border border-border-dark bg-surface-dark-elevated font-body text-body-sm text-ink-inverse hover:border-ink-inverse transition-colors duration-state-change"
                    >
                      {s}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="divide-y divide-border-dark">
            {filtered.length === 0 ? (
              <div className="py-gutter-lg text-center text-body-sm text-ink-muted-dark">
                No matching pages found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filtered.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeSearch}
                  className="block py-gutter-md hover:bg-surface-dark-elevated px-gutter-sm rounded-xs transition-colors duration-state-change"
                >
                  <div className="flex items-center justify-between gap-gutter-md">
                    <span className="font-headline text-title-md text-ink-inverse">
                      {item.title}
                    </span>
                    <span className="font-label text-label-mono uppercase text-ink-muted-dark">
                      {item.category}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-ink-muted-dark mt-gutter-xs">
                    {item.desc}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

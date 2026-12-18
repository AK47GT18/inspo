"use client";

import { useState } from "react";

type NeedFilter = "all" | "Connectivity" | "Energy" | "Infrastructure";
type RegionFilter =
  | "All regions"
  | "Central Region"
  | "Southern Region"
  | "Northern Region"
  | "Eastern Region";

interface BranchLocation {
  district: string;
  city: string;
  need: Exclude<NeedFilter, "all">;
  region: Exclude<RegionFilter, "All regions">;
  badge: string;
  dotColor: string;
  address1: string;
  address2: string;
  phone: string;
  image: string;
  alt: string;
}

const LOCATIONS: BranchLocation[] = [
  {
    district: "MW · LL",
    city: "Lilongwe (HQ)",
    need: "Energy",
    region: "Central Region",
    badge: "HQ · Energy",
    dotColor: "bg-motive-orange",
    address1: "Plot 42, Area 3, Kamuzu Procession Rd.",
    address2: "Lilongwe, Malawi",
    phone: "+265 1 755 250",
    image: "https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp",
    alt: "Lilongwe Headquarters, Malawi",
  },
  {
    district: "MW · BT",
    city: "Blantyre",
    need: "Connectivity",
    region: "Southern Region",
    badge: "Connectivity",
    dotColor: "bg-motive-blue",
    address1: "Ginnery Corner, Masauko Chipembere Hwy",
    address2: "Blantyre, Malawi",
    phone: "+265 1 871 420",
    image: "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
    alt: "Blantyre Commercial Hub, Malawi",
  },
  {
    district: "MW · MZ",
    city: "Mzuzu",
    need: "Infrastructure",
    region: "Northern Region",
    badge: "Infrastructure",
    dotColor: "bg-primary",
    address1: "Orton Chirwa Ave, Plot 18",
    address2: "Mzuzu, Malawi",
    phone: "+265 1 310 845",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
    alt: "Mzuzu Northern Hub, Malawi",
  },
  {
    district: "MW · ZA",
    city: "Zomba",
    need: "Energy",
    region: "Eastern Region",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "Mulunguzi Rd, Suite 4",
    address2: "Zomba, Malawi",
    phone: "+265 1 524 610",
    image: "https://motiveone.com/wp-content/uploads/2026/07/solar.webp",
    alt: "Zomba Solar & Energy Center, Malawi",
  },
  {
    district: "MW · SA",
    city: "Salima",
    need: "Energy",
    region: "Central Region",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "Senga Bay Rd, Solar Park 2",
    address2: "Salima, Malawi",
    phone: "+265 1 262 390",
    image: "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
    alt: "Salima Solar & BESS Facility, Malawi",
  },
  {
    district: "MW · MH",
    city: "Mangochi",
    need: "Connectivity",
    region: "Eastern Region",
    badge: "Connectivity",
    dotColor: "bg-motive-blue",
    address1: "Lake Shore Rd, Junction 3",
    address2: "Mangochi, Malawi",
    phone: "+265 1 594 118",
    image: "https://motiveone.com/wp-content/uploads/2026/07/goals-2.webp",
    alt: "Mangochi Telemetry & Wireless Hub, Malawi",
  },
  {
    district: "MW · KA",
    city: "Karonga",
    need: "Infrastructure",
    region: "Northern Region",
    badge: "Infrastructure",
    dotColor: "bg-primary",
    address1: "M1 Northern Corridor, Plot 9",
    address2: "Karonga, Malawi",
    phone: "+265 1 362 504",
    image: "https://motiveone.com/wp-content/uploads/2026/09/Coverage-50-States-1-300x184-01.webp",
    alt: "Karonga Northern Corridor, Malawi",
  },
  {
    district: "MW · KU",
    city: "Kasungu",
    need: "Energy",
    region: "Central Region",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "Agri-Tech Industrial Estate",
    address2: "Kasungu, Malawi",
    phone: "+265 1 253 770",
    image: "https://motiveone.com/wp-content/uploads/2026/07/Motive_EVSE-Levels-2-3.webp",
    alt: "Kasungu Agricultural Microgrid, Malawi",
  },
];

const NEEDS: { key: NeedFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Energy", label: "Energy" },
  { key: "Connectivity", label: "Connectivity" },
  { key: "Infrastructure", label: "Infrastructure" },
];

const REGIONS: RegionFilter[] = [
  "All regions",
  "Central Region",
  "Southern Region",
  "Northern Region",
  "Eastern Region",
];

export function LocationsDirectory() {
  const [need, setNeed] = useState<NeedFilter>("all");
  const [region, setRegion] = useState<RegionFilter>("All regions");

  const visibleLocations = LOCATIONS.filter((loc) => {
    const matchNeed = need === "all" || loc.need === need;
    const matchRegion = region === "All regions" || loc.region === region;
    return matchNeed && matchRegion;
  });

  return (
    <section className="bg-surface text-ink-primary py-section border-b border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="border-t border-border-subtle pt-gutter-xl grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter-xl lg:gap-16 items-start">
          {/* Left Sticky Filter Sidebar */}
          <aside className="lg:sticky lg:top-20 flex flex-col gap-gutter-lg pb-gutter-lg lg:pb-0 border-b lg:border-b-0 border-border-subtle">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-ink-primary">
                Filters
              </h2>
              {(need !== "all" || region !== "All regions") && (
                <button
                  type="button"
                  onClick={() => {
                    setNeed("all");
                    setRegion("All regions");
                  }}
                  className="font-label text-label-mono uppercase text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Filter by Needs */}
            <div className="flex flex-col gap-gutter-sm border-t border-border-subtle pt-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted">
                Filter by needs
              </span>
              <div className="flex flex-col gap-1.5">
                {NEEDS.map((item) => {
                  const isSelected = need === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setNeed(item.key)}
                      className={`w-full text-left px-gutter-md py-2 rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change cursor-pointer ${
                        isSelected
                          ? "bg-primary text-on-primary"
                          : "bg-surface-pill-light text-ink-primary border border-border-subtle hover:bg-surface-stone"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter by Region */}
            <div className="flex flex-col gap-gutter-sm border-t border-border-subtle pt-gutter-md">
              <label
                htmlFor="region-filter"
                className="font-label text-label-mono uppercase text-ink-muted"
              >
                Filter by region
              </label>
              <select
                id="region-filter"
                value={region}
                onChange={(e) => setRegion(e.target.value as RegionFilter)}
                className="w-full h-9 px-gutter-md rounded-xs border border-border-subtle bg-surface text-body-sm text-ink-primary focus:outline-none focus:border-primary"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Right Directory Column */}
          <div className="flex flex-col gap-gutter-lg min-w-0">
            <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-md">
              <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
                showing {visibleLocations.length} of {LOCATIONS.length} locations in Malawi
              </span>
            </div>

            {/* Locations Grid */}
            {visibleLocations.length === 0 ? (
              <div className="p-gutter-xl border border-border-subtle rounded-sm bg-surface-card-light text-center flex flex-col items-center gap-gutter-md">
                <p className="font-body text-body-md text-ink-muted">
                  No locations match the selected filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNeed("all");
                    setRegion("All regions");
                  }}
                  className="px-gutter-md py-gutter-xs rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleLocations.map((loc) => (
              <article
                key={loc.city}
                className="bg-surface border border-border-subtle rounded-sm overflow-hidden flex flex-col justify-between h-full hover:border-primary/40 transition-colors duration-state-change hero-enter"
              >
                <div>
                  <div className="relative">
                    <img
                      src={loc.image}
                      alt={loc.alt}
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-xs bg-surface text-ink-primary font-label text-label-mono uppercase">
                      <span
                        className={`w-2 h-2 rounded-full ${loc.dotColor}`}
                        aria-hidden="true"
                      />
                      {loc.badge}
                    </span>
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono uppercase text-ink-muted">
                      {loc.district}
                    </span>
                    <h2 className="font-headline text-title-lg text-ink-primary">
                      {loc.city}
                    </h2>
                    <p className="font-body text-body-sm text-ink-muted tabular-nums">
                      {loc.address1}
                      <br />
                      {loc.address2}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-md pb-gutter-md pt-gutter-xs">
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    className="font-label text-label-sm text-ink-primary hover:underline tabular-nums"
                  >
                    {loc.phone}
                  </a>
                </footer>
              </article>
              ))}
            </div>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}

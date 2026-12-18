"use client";

import { useState } from "react";

type NeedFilter = "all" | "Connectivity" | "Energy" | "Infrastructure";
type RegionFilter =
  | "All regions"
  | "Southern California"
  | "Northern California"
  | "Pacific Northwest"
  | "Southwest"
  | "Texas";

interface BranchLocation {
  state: string;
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
    state: "CA",
    city: "Fountain Valley (HQ)",
    need: "Energy",
    region: "Southern California",
    badge: "HQ · Energy",
    dotColor: "bg-motive-orange",
    address1: "17260 Newhope St.",
    address2: "Fountain Valley, CA 92708",
    phone: "(714) 888-2525",
    image:
      "https://motiveone.com/wp-content/uploads/2026/08/Fountain-Valley-CA-2.webp",
    alt: "Fountain Valley, California",
  },
  {
    state: "NV",
    city: "Sparks (Reno)",
    need: "Energy",
    region: "Northern California",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "10 Greg Street, Ste 114",
    address2: "Sparks, NV 89431",
    phone: "(775) 528-2289",
    image: "https://motiveone.com/wp-content/uploads/2026/07/goals-2.webp",
    alt: "Sparks (Reno), Nevada",
  },
  {
    state: "TX",
    city: "Austin",
    need: "Connectivity",
    region: "Texas",
    badge: "Connectivity",
    dotColor: "bg-motive-blue",
    address1: "10000 Metric Blvd. Suite 200",
    address2: "Austin, TX 78758",
    phone: "(512) 842-9515",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/connectivity-thumb.webp",
    alt: "Austin, Texas",
  },
  {
    state: "TX",
    city: "Houston",
    need: "Energy",
    region: "Texas",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "1120 Bammel Road",
    address2: "Houston, TX 77073",
    phone: "(713) 868-2777",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Motive-Energy-Sustainable-Solutions-BESS-Main.webp",
    alt: "Houston, Texas",
  },
  {
    state: "AZ",
    city: "Mesa",
    need: "Energy",
    region: "Southwest",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "1104 S Mesa Dr",
    address2: "Mesa, AZ 85210",
    phone: "(480) 844-3809",
    image: "https://motiveone.com/wp-content/uploads/2026/07/solar.webp",
    alt: "Mesa, Arizona",
  },
  {
    state: "TX",
    city: "El Paso",
    need: "Infrastructure",
    region: "Texas",
    badge: "Infrastructure",
    dotColor: "bg-primary",
    address1: "11540 Pellicano Dr. Suite A",
    address2: "El Paso, TX 79936",
    phone: "(915) 845-9811",
    image: "https://motiveone.com/wp-content/uploads/2026/07/infra-thumb.webp",
    alt: "El Paso, Texas",
  },
  {
    state: "CA",
    city: "San Diego",
    need: "Energy",
    region: "Southern California",
    badge: "Energy",
    dotColor: "bg-motive-orange",
    address1: "12310 World Trade Dr. Suite 111",
    address2: "San Diego, CA 92128",
    phone: "(714) 888-2525",
    image:
      "https://motiveone.com/wp-content/uploads/2026/07/Motive_EVSE-Levels-2-3.webp",
    alt: "San Diego, California",
  },
  {
    state: "WA",
    city: "Auburn",
    need: "Infrastructure",
    region: "Pacific Northwest",
    badge: "Infrastructure",
    dotColor: "bg-primary",
    address1: "1604 15th St SW Ste. #102",
    address2: "Auburn, WA 98001",
    phone: "(253) 555-0148",
    image:
      "https://motiveone.com/wp-content/uploads/2026/09/Coverage-50-States-1-300x184-01.webp",
    alt: "Auburn, Washington",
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
  "Northern California",
  "Pacific Northwest",
  "Southern California",
  "Southwest",
  "Texas",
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
      <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Filters Header */}
        <div className="flex flex-col gap-gutter-md border-b border-border-subtle pb-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-mono uppercase text-ink-muted mr-gutter-xs">
                filter by needs:
              </span>
              {NEEDS.map((item) => {
                const isSelected = need === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setNeed(item.key)}
                    className={`px-gutter-md py-gutter-xs rounded-xs font-label text-label-sm uppercase transition-colors duration-state-change cursor-pointer ${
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

            <div className="flex items-center gap-gutter-sm">
              <label
                htmlFor="region-filter"
                className="font-label text-label-mono uppercase text-ink-muted"
              >
                filter by region:
              </label>
              <select
                id="region-filter"
                value={region}
                onChange={(e) => setRegion(e.target.value as RegionFilter)}
                className="h-9 px-gutter-md rounded-xs border border-border-subtle bg-surface text-body-sm text-ink-primary focus:outline-none focus:border-primary"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <span className="font-label text-label-mono uppercase text-ink-muted tabular-nums">
            showing {visibleLocations.length} of {LOCATIONS.length} locations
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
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
                      {loc.state}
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
                    href={`tel:${loc.phone.replace(/\D/g, "")}`}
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
    </section>
  );
}

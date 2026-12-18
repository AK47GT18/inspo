const PARTNER_LOGOS = [
  { name: "Albertsons", src: "https://motiveone.com/wp-content/uploads/2026/07/albertsons.webp" },
  { name: "Amazon", src: "https://motiveone.com/wp-content/uploads/2026/07/amazon.webp" },
  { name: "Boost Mobile", src: "https://motiveone.com/wp-content/uploads/2026/07/boost-mobile.webp" },
  { name: "Amazon Prime Air", src: "https://motiveone.com/wp-content/uploads/2026/07/amazon-prime-air.webp" },
  { name: "Brisbane Airport", src: "https://motiveone.com/wp-content/uploads/2026/07/brisbane-airport.webp" },
  { name: "British Airways", src: "https://motiveone.com/wp-content/uploads/2026/07/british-airways.webp" },
  { name: "Crown Castle", src: "https://motiveone.com/wp-content/uploads/2026/07/crown-castle.webp" },
  { name: "FedEx", src: "https://motiveone.com/wp-content/uploads/2026/07/fedex.webp" },
  { name: "Frontier", src: "https://motiveone.com/wp-content/uploads/2026/07/frontier.webp" },
  { name: "Halifax Stanfield", src: "https://motiveone.com/wp-content/uploads/2026/07/halifax-stanfield.webp" },
  { name: "Lineage", src: "https://motiveone.com/wp-content/uploads/2026/07/lineage.webp" },
  { name: "IKEA", src: "https://motiveone.com/wp-content/uploads/2026/07/ikea.webp" },
  { name: "Niagara Bottling", src: "https://motiveone.com/wp-content/uploads/2026/07/niagara-bottling.webp" },
  { name: "Prologis", src: "https://motiveone.com/wp-content/uploads/2026/07/prologis.webp" },
  { name: "PetSmart", src: "https://motiveone.com/wp-content/uploads/2026/07/petsmart.webp" },
  { name: "Raymond", src: "https://motiveone.com/wp-content/uploads/2026/07/raymond.webp" },
  { name: "Reyes Coca-Cola Bottling", src: "https://motiveone.com/wp-content/uploads/2026/07/reyes-coca-cola-bottling.webp" },
  { name: "Skechers", src: "https://motiveone.com/wp-content/uploads/2026/07/skechers.webp" },
  { name: "SiFi Networks", src: "https://motiveone.com/wp-content/uploads/2026/07/sifi-networks.webp" },
  { name: "Southwest Airlines", src: "https://motiveone.com/wp-content/uploads/2026/07/southwest-airlines.webp" },
  { name: "Sunbelt Rentals", src: "https://motiveone.com/wp-content/uploads/2026/07/sunbelt-rentals.webp" },
  { name: "T-Mobile", src: "https://motiveone.com/wp-content/uploads/2026/07/t-mobile.webp" },
  { name: "The Home Depot", src: "https://motiveone.com/wp-content/uploads/2026/07/the-home-depot.webp" },
  { name: "United Ground Express", src: "https://motiveone.com/wp-content/uploads/2026/07/united-ground-express.webp" },
  { name: "UPS", src: "https://motiveone.com/wp-content/uploads/2026/07/ups.webp" },
  { name: "University of Arizona", src: "https://motiveone.com/wp-content/uploads/2026/07/university-of-arizona1.webp" },
  { name: "Verizon", src: "https://motiveone.com/wp-content/uploads/2026/07/verizon.webp" },
  { name: "Walmart", src: "https://motiveone.com/wp-content/uploads/2026/07/walmart.webp" },
  { name: "AT&T", src: "https://motiveone.com/wp-content/uploads/2026/07/att.webp" },
];

export function PartnerMarquee() {
  return (
    <div className="w-full overflow-hidden border-y border-border-subtle">
      <ul
        aria-label="Motive partner logos"
        className="flex w-max motive-marquee-track hover:[animation-play-state:paused]"
        style={{ animationDuration: "55s" }}
      >
        {[0, 1].map((dup) =>
          PARTNER_LOGOS.map((logo) => (
            <li
              key={`${dup}-${logo.name}`}
              aria-hidden={dup === 1}
              className="group relative flex-shrink-0 w-44 h-44 sm:w-52 sm:h-52 border-r border-border-subtle flex items-center justify-center overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-200 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(104.67% 105.1% at 4.94% 5.13%, #ff6824 0%, rgba(255, 104, 36, 0.3) 100%)",
                }}
              />
              <span
                role={dup === 0 ? "img" : undefined}
                aria-label={dup === 0 ? `${logo.name} Logo` : undefined}
                className="relative z-10 w-[70%] aspect-[163/73] bg-[#999999] group-hover:bg-ink-primary transition-colors duration-200"
                style={{
                  WebkitMask: `url('${logo.src}') center/contain no-repeat`,
                  mask: `url('${logo.src}') center/contain no-repeat`,
                }}
              />
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

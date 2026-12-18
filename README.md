# Motive Malawi — Animations, Transitions & Motion Architecture

Next.js App Router implementation of Motive (`motiveone.com`), localized for **Malawi** operations (`MWK` currency, Lilongwe HQ, 28 districts) and credited to **Arthony Kanjira** in the footer.

This document catalogs every global and page-level animation, scroll-driven transition, and interactive motion pattern in the codebase so any developer or AI assistant inspecting this repository knows how motion is structured on every route.

---

## 1. Global Motion & Shell Transitions

All global keyframes and utility classes live in [`app/globals.css`](app/globals.css) and wrap every route via [`app/layout.tsx`](app/layout.tsx). All motion classes respect `@media (prefers-reduced-motion: no-preference)`.

### Page Switch Curtain & Blur
- **Component**: [`app/components/PageTransition.tsx`](app/components/PageTransition.tsx)
- **CSS**: `.page-transition-enter` (`motive-page-curtain`, `680ms cubic-bezier(0.22, 1, 0.36, 1)`) and `.page-transition-blur` (`motive-page-blur-fade`, `680ms cubic-bezier(0.22, 1, 0.36, 1)`)
- **Behavior**: Keyed by `usePathname()`. On route change, the incoming page rises from `translateY(32vh)` with a brief `blur(2px) -> 0px` settle while a fixed `bg-surface-dark/25` backdrop-blur (`8px -> 0px`) overlay fades out.

### Adaptive Top Header Transition & Scroll Hide/Show
- **Component**: [`app/components/SiteHeader.tsx`](app/components/SiteHeader.tsx)
- **CSS**: `.header-route-transition` (`motive-header-transition`, `680ms cubic-bezier(0.22, 1, 0.36, 1)`)
- **Behavior**:
  - Slim `h-12` fixed top bar.
  - Adapts theme by route: dark (`bg-surface-dark/95 text-ink-inverse`) on `/`, `/about-us`, and `/contact`; light (`bg-surface/95 text-ink-primary`) on `/solutions`, `/industries`, `/products-services`, `/resources`, `/locations`, and `/privacy-policy` (and switches to white when desktop mega-dropdowns open).
  - Hides smoothly (`-translate-y-full`) when scrolling down past `96px`, reappears (`translate-y-0`) when scrolling up, and re-fades cleanly (`opacity: 0; blur(8px) -> opacity: 1; blur(0px)`) on route transitions.
  - Mobile drawer supports expandable `+`/`−` submenus for Industries, Solutions, and Products & Services.

### Header-to-Footer `MOTIVE` Wordmark Morph
- **Components**: [`app/components/MotiveMark.tsx`](app/components/MotiveMark.tsx) (`#header-logo-slot`, `#header-logo-wordmark`) + [`app/components/FooterWordmark.tsx`](app/components/FooterWordmark.tsx) (`#footer-logo-target`)
- **Behavior**:
  - Scroll-scrubbed `requestAnimationFrame` interpolation (`eased = 1 - (1 - progress)^1.4`) from `#header-logo-slot` down to `#footer-logo-target` inside `#motive-footer`.
  - Computes exact `translate3d(dx, dy, 0) scale(scale)` between viewport bounding rects so the `MOTIVE` wordmark scales up to fill the footer width.
  - On light-header routes (where the header text is dark), `wordmark.style.color` smoothly interpolates from `rgb(10, 10, 10)` to crisp white `rgb(255, 255, 255)` as it enters the dark footer, and resets when scrolling back up.

### Scroll Reveal Observer
- **Component**: [`app/components/RevealObserver.tsx`](app/components/RevealObserver.tsx)
- **CSS**: `.reveal-on-scroll[data-reveal="pending"]` (`opacity: 0; transform: translateY(28px)`) -> `[data-reveal="visible"]` (`550ms cubic-bezier(0.2, 0, 0, 1)`)
- **Behavior**: Uses `IntersectionObserver` (`threshold: 0.08`, `rootMargin: "0px 0px -32px 0px"`) per route to reveal sections as they enter the viewport. Above-the-fold elements animate via `.hero-enter`, `.hero-enter-delay-1`, and `.hero-enter-delay-2` (`motive-reveal-up`, `450ms`).

### Animated Motive `M` Perimeter Beam Mark
- **Component**: [`app/components/MotiveMark.tsx`](app/components/MotiveMark.tsx) (`MotiveMotionMark`)
- **CSS**: `.motive-beam-trail` (`motive-beam-travel`, `stroke-dasharray: 18 982`, `stroke-dashoffset: 1000 -> 0`)
- **Variants**:
  - `variant="dark"` (used in [`app/components/CtaSection.tsx`](app/components/CtaSection.tsx)): White M silhouette (`6%` opacity) with `#ff6824` (orange, `22s`), `#00a1ff` (blue, `26s`), and `#FFFFFF` (`19s`) perimeter beams.
  - `variant="light"` (used in [`app/solutions/page.tsx`](app/solutions/page.tsx) hero and [`app/contact/page.tsx`](app/contact/page.tsx) location CTA): Black `#000000` M silhouette (`4%` opacity) with `#ff6824` and `#00a1ff` beams.

### Number Count-Up Animations
- **Component**: [`app/components/AnimatedCounter.tsx`](app/components/AnimatedCounter.tsx)
- **Behavior**: `IntersectionObserver`-triggered `requestAnimationFrame` cubic ease-out counter supporting prefixes (`MWK `), decimals (`1.1`, `1.2`), commas (`2,518`), and suffixes (`B`, `M`, `M+`, `k`, `+`, `%`).

---

## 2. Page-by-Page Animations & Transitions

### `/` — Home ([`app/page.tsx`](app/page.tsx))
1. **Hero Video Sector Switcher** ([`app/components/HomeHero.tsx`](app/components/HomeHero.tsx)):
   - Full-viewport dark hero cycling through 4 sectors (`01 Distribution Centers`, `02 Airports`, `03 Ports`, `04 Agriculture`) with background `<video>` playback, interactive selector buttons, and animated progress bar indicators (`motive-progress-fill`).
2. **Scroll-Scrubbed 331-Frame Warehouse Sequence** ([`app/components/HomeSequence.tsx`](app/components/HomeSequence.tsx)):
   - `420vh` sticky `<canvas>` container scrubbing 331 frames on scroll, paired with lazy frame preloading and 4 sequential floating headline overlays (`Connecting systems...` -> `Turning your data into intelligence`).
3. **Our Impact Sticky Video + 2x2 Frosted Cards** ([`app/components/ImpactSection.tsx`](app/components/ImpactSection.tsx)):
   - Sticky full-bleed background `<video>` (`about_x264_crf23.mp4`), scrolling `Our impact` marquee header, and staggered 2x2 frosted-glass stat cards (`1.1B`, `235M`, `349M`, `MWK 40M+`) with `AnimatedCounter`.
4. **Our Team Sticky Card Stack** ([`app/components/TeamGoalsStack.tsx`](app/components/TeamGoalsStack.tsx)):
   - `380vh` sticky split container where 4 full-height cards (`40+` years, `8` Malawi hubs, `1.2k` team members, `28` districts covered) slide/crossfade sequentially inside a single sticky slot alongside `AnimatedCounter` numbers.
5. **Revenue Growth Chart** ([`app/components/HomeRevenueChart.tsx`](app/components/HomeRevenueChart.tsx)):
   - Scroll-triggered `2,518%` counter and animated SVG growth curve (`2006` to `today`).
6. **Trusted Partner Marquee & Quote** ([`app/components/PartnerMarquee.tsx`](app/components/PartnerMarquee.tsx)):
   - Infinite dual-track horizontal logo marquee (`.motive-marquee-track`, `24s linear infinite`) + CEO vision quote block.
7. **CTA** ([`app/components/CtaSection.tsx`](app/components/CtaSection.tsx)): `min-h-[85vh]` dark band with `MotiveMotionMark` (`variant="dark"`).

### `/about-us` — About Us ([`app/about-us/page.tsx`](app/about-us/page.tsx))
1. **About Hero Expansion** ([`app/about-us/AboutHero.tsx`](app/about-us/AboutHero.tsx)): 5-photo strip expanding on scroll into a full-width hero visual.
2. **Interactive History Timeline** ([`app/about-us/HistoryTimeline.tsx`](app/about-us/HistoryTimeline.tsx)): Year-by-year milestone selector (`2000`–`2025`) with animated active indicator and content transitions.
3. **Our Story Convergence + Overlapping Values Curtain** ([`app/about-us/OurStorySection.tsx`](app/about-us/OurStorySection.tsx) & [`app/about-us/page.tsx`](app/about-us/page.tsx)):
   - Dashed-grid `One company. Countless capabilities.` cards converge toward the center before revealing the full-bleed `One Motive` aerial view.
   - `Our Values` + `Safety` dark panel uses `-mt-[100vh] z-30` to slide up and cover the sticky `One Motive` section above it over `cta-connectivity.mp4`.
4. **Community 3D Carousel** ([`app/about-us/CommunitySection.tsx`](app/about-us/CommunitySection.tsx)): Scroll/interactive 3D curved perspective photo stack (`Giving back to our community.`) where side cards recede and tilt behind the elevated center card.
5. **Locations & Explore Cards**: Malawian regional hubs + large `b-explore` destination cards.

### `/solutions` — Solutions ([`app/solutions/page.tsx`](app/solutions/page.tsx))
1. **White Hero with Animated Watermark** ([`app/solutions/page.tsx`](app/solutions/page.tsx) & [`app/solutions/SolutionsCapabilities.tsx`](app/solutions/SolutionsCapabilities.tsx)):
   - `MotiveMotionMark` (`variant="light"`) centered behind the hero headline.
   - Bottom `OUR CAPABILITIES` bar with 3 interactive pillar links (`01 Energy`, `02 Connectivity`, `03 Infrastructure`), colored indicator dots, and `16:9` hover-zoom thumbnails.
2. **How We Work Process**: Split `OUR PROCESS` 5-step grid (`Assessment`, `Planning`, `Deployment`, `Management`, `Maintenance`) + `One trusted partner` visual block, followed by `CtaSection`.

### `/industries` — Industries ([`app/industries/page.tsx`](app/industries/page.tsx))
1. **Scroll-Expand Camera Reel** ([`app/components/ScrollExpandMedia.tsx`](app/components/ScrollExpandMedia.tsx)):
   - Small rounded-corner frame with 4 opposite camera focus corner brackets that expands vertically on downward scroll and returns to its compact framed state once scrolled past.
2. **Interactive Industry Showcase** ([`app/industries/IndustriesShowcase.tsx`](app/industries/IndustriesShowcase.tsx)): 4-sector visual switcher (`Distribution Centers`, `Airports`, `Ports`, `Agriculture`).
3. **Additional Industries Grid**: 6-card dark grid with image hover zoom (`group-hover:scale-105`).

### `/products-services` & `/resources` — Parallel Catalogs
- **Shared UI**: [`app/components/CatalogUI.tsx`](app/components/CatalogUI.tsx) (`CatalogFilterSidebar` + `CatalogCard`)
- **Pages**: [`app/products-services/ProductCatalog.tsx`](app/products-services/ProductCatalog.tsx), [`app/resources/ResourcesCatalog.tsx`](app/resources/ResourcesCatalog.tsx)
- **Behavior**:
  - `280px` sticky left sidebar (`lg:grid-cols-[280px_1fr]`) with pill tabs, collapsible **Filter by needs** accordion boxes (rotating toggle arrow + custom checkboxes), **Filter by industry** checkbox box, and vertical border divider.
  - Borderless `CatalogCard` (`16:9` / `16:11` featured) with subtle image scale (`group-hover:scale-[1.03]`), top-left frosted pill turning solid black on hover, and frosted backdrop-blur (`16px`) + centered `explore ... ↗` overlay reveal.

### `/locations` — Locations ([`app/locations/LocationsDirectory.tsx`](app/locations/LocationsDirectory.tsx))
- `280px` sticky left filter sidebar (`Filter by needs` + `Filter by region` across Malawi's Northern, Central, and Southern corridors) paired with a 3-column hub directory grid.

### `/contact` — Contact Us ([`app/contact/page.tsx`](app/contact/page.tsx) & [`app/contact/ContactForm.tsx`](app/contact/ContactForm.tsx))
- **5-Input White Form**: Inline per-field validation (`onBlur`, live `onChange` once touched, and `onSubmit`) with `aria-invalid`/`aria-describedby` alerts.
- **Input Shake**: Triggers `.motive-shake` (`380ms cubic-bezier(0.36, 0.07, 0.19, 0.97)`) on individual invalid field wrappers without remounting the form or losing focus.
- **Bottom Location CTA**: White section with `MotiveMotionMark` (`variant="light"`, black M silhouette with orange/blue beams).

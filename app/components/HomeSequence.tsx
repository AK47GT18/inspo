"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 331;
const SAMPLE_STEP = 8; // Preload every 8th frame (~42 frames) lazily when approaching section

const COPY_STAGES = [
  {
    inFrame: 7,
    outFrame: 83,
    heading: (
      <>
        Connecting systems
        <br />
        across your business
      </>
    ),
  },
  {
    inFrame: 89,
    outFrame: 149,
    heading: (
      <>
        Powering more
        <br />
        efficient processes
      </>
    ),
  },
  {
    inFrame: 205,
    outFrame: 277,
    heading: (
      <>
        Coming together as one
        <br />
        integrated solution
      </>
    ),
  },
  {
    inFrame: 285,
    outFrame: 999,
    heading: (
      <>
        Turning your data
        <br />
        into intelligence
      </>
    ),
  },
];

function getFrameUrl(frameNum: number) {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, frameNum));
  const padded = String(clamped).padStart(4, "0");
  return `https://motiveone.com/wp-content/uploads/sequences/wrhs80/desktop/${padded}.webp?v=b264e14d`;
}

export function HomeSequence() {
  const trackRef = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(1);

  // Preload sampled frames lazily only when the user approaches the sequence section
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let preloaded = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !preloaded) {
          preloaded = true;
          observer.disconnect();
          for (let f = 1; f <= TOTAL_FRAMES; f += SAMPLE_STEP) {
            const img = new Image();
            img.src = getFrameUrl(f);
          }
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const rawFrame = 1 + Math.round(progress * (TOTAL_FRAMES - 1));
      const snapped =
        Math.min(
          TOTAL_FRAMES,
          Math.max(1, Math.round(rawFrame / SAMPLE_STEP) * SAMPLE_STEP + 1)
        );
      setFrame(snapped);
    };

    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const activeStage = COPY_STAGES.find(
    (s) => frame >= s.inFrame && frame <= s.outFrame
  );

  return (
    <section
      ref={trackRef}
      className="relative bg-surface-dark text-ink-inverse h-[360vh] border-b border-border-dark"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Full-bleed 3D Warehouse Sequence Frame */}
        <img
          src={getFrameUrl(frame)}
          alt="3D warehouse sequence illustrating Motive's integrated energy, connectivity, and intelligence systems"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-dark/60 via-transparent to-surface-dark/40"
        />

        {/* Overlaid Step Heading */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg lg:px-page-margin pointer-events-none">
          <div className="min-h-[160px] flex items-center">
            {activeStage && (
              <h2
                key={activeStage.inFrame}
                className="font-display text-display-lg-mobile lg:text-display-xl text-ink-inverse max-w-3xl text-balance hero-enter drop-shadow-lg"
              >
                {activeStage.heading}
              </h2>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

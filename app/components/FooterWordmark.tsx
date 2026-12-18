"use client";

import { useEffect, useRef } from "react";

export function FooterWordmark() {
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const footer = document.getElementById("motive-footer");
      const slot = document.getElementById("header-logo-slot");
      const wordmark = document.getElementById("header-logo-wordmark");
      const target = targetRef.current;

      if (!footer || !slot || !wordmark || !target) return;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const footerRect = footer.getBoundingClientRect();
      const footerTopDoc = footerRect.top + window.scrollY;
      const startScroll = Math.max(0, footerTopDoc - window.innerHeight * 0.72);
      const span = Math.max(1, maxScroll - startScroll);

      const rawProgress = (window.scrollY - startScroll) / span;
      const progress = Math.min(1, Math.max(0, rawProgress));
      // power1.out feel
      const eased = 1 - Math.pow(1 - progress, 1.4);

      if (progress <= 0.001) {
        wordmark.style.transform = "";
        wordmark.style.willChange = "";
        wordmark.style.color = "";
        document.documentElement.removeAttribute("data-footer-logo-active");
        return;
      }

      document.documentElement.setAttribute("data-footer-logo-active", "true");

      const s = slot.getBoundingClientRect();
      const i = target.getBoundingClientRect();

      if (s.width <= 0 || i.width <= 0) return;

      const dx = (i.left - s.left) * eased;
      const dy = (i.top - s.top) * eased;
      const scale = 1 + (i.width / s.width - 1) * eased;

      // Ensure the morphed wordmark transitions to crisp white on the dark footer
      // even when the top header is in light mode (black text on white background).
      const slotColor = window.getComputedStyle(slot).color;
      if (slotColor !== "rgb(255, 255, 255)") {
        const t = Math.min(1, progress / 0.55);
        const c = Math.round(10 + (255 - 10) * t);
        wordmark.style.color = `rgb(${c}, ${c}, ${c})`;
      } else {
        wordmark.style.color = "";
      }

      wordmark.style.willChange = "transform";
      wordmark.style.transformOrigin = "top left";
      wordmark.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      const wordmark = document.getElementById("header-logo-wordmark");
      if (wordmark) {
        wordmark.style.transform = "";
        wordmark.style.willChange = "";
        wordmark.style.color = "";
      }
      document.documentElement.removeAttribute("data-footer-logo-active");
    };
  }, []);

  return (
    <div className="w-full pb-gutter-lg border-b border-border-dark">
      {/* Invisible layout target for the header MOTIVE wordmark to land into */}
      <div ref={targetRef} id="footer-logo-target" className="w-full">
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1821 314"
          fill="none"
          className="w-full h-auto opacity-0 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1821" height="314" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

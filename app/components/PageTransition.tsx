"use client";

import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="relative">
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 pointer-events-none bg-surface-dark/25 page-transition-blur"
      />
      <div className="relative z-10 page-transition-enter">{children}</div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

export interface NeedGroup {
  parent: "Connectivity" | "Energy" | "Infrastructure";
  children: string[];
}

export const NEED_GROUPS: NeedGroup[] = [
  {
    parent: "Connectivity",
    children: ["Managed IT", "Monitoring", "Private Wireless"],
  },
  {
    parent: "Energy",
    children: [
      "Automotive and Commercial Batteries",
      "Energy Credits",
      "Industrial Batteries & Chargers",
      "Sustainable Solutions",
    ],
  },
  {
    parent: "Infrastructure",
    children: ["Construction", "Pre-Construction"],
  },
];

interface CheckboxRowProps {
  label: string;
  checked: boolean;
  indeterminate?: boolean;
  isParent?: boolean;
  onChange: () => void;
}

export function CatalogCheckbox({
  label,
  checked,
  indeterminate = false,
  isParent = false,
  onChange,
}: CheckboxRowProps) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors duration-150 ${
          checked || indeterminate
            ? "bg-primary border-primary text-on-primary"
            : "bg-surface border-border-subtle group-hover:border-ink-muted"
        }`}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.6 6.5L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {!checked && indeterminate && (
          <span className="w-2 h-[1.5px] bg-current block" />
        )}
      </span>
      <span
        className={`font-body transition-colors ${
          isParent
            ? "text-[16px] leading-[20px] font-medium text-ink-primary"
            : "text-[14px] leading-[18px] text-ink-primary"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

interface CatalogSidebarProps<T extends string> {
  tabs: { value: T; label: string }[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  selectedNeeds: string[];
  onToggleNeed: (need: string) => void;
  onToggleNeedGroup: (parent: NeedGroup) => void;
  industries: string[];
  selectedIndustries: string[];
  onToggleIndustry: (industry: string) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

export function CatalogFilterSidebar<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  selectedNeeds,
  onToggleNeed,
  onToggleNeedGroup,
  industries,
  selectedIndustries,
  onToggleIndustry,
  onClearAll,
  hasActiveFilters,
}: CatalogSidebarProps<T>) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Connectivity: true,
    Energy: true,
    Infrastructure: true,
  });

  const toggleGroupOpen = (parent: string) => {
    setOpenGroups((prev) => ({ ...prev, [parent]: !prev[parent] }));
  };

  return (
    <aside className="flex flex-col gap-6 pt-6 lg:sticky lg:top-16">
      <div className="flex items-center justify-between">
        <h3 className="font-headline text-[22px] leading-[24px] tracking-tight text-ink-primary">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="font-label text-[11px] uppercase tracking-wider text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Top Type Tabs */}
      <div
        role="group"
        aria-label="Filter by type"
        className="bg-surface-stone rounded-[8px] p-1 flex flex-wrap gap-1"
      >
        {tabs.map((tab) => {
          const isSelected = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onTabChange(tab.value)}
              className={`flex-1 py-2 px-2.5 rounded-[6px] font-label text-[12px] uppercase tracking-tight whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                isSelected
                  ? "bg-primary text-on-primary"
                  : "text-ink-primary hover:bg-black/5"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Filter by needs (Accordion Boxes with Checkboxes) */}
      <div className="flex flex-col gap-3">
        <h4 className="font-label text-[11px] uppercase tracking-wider text-ink-muted">
          Filter by needs
        </h4>
        <div className="flex flex-col gap-2">
          {NEED_GROUPS.map((group) => {
            const isOpen = openGroups[group.parent] ?? true;
            const parentChecked = selectedNeeds.includes(group.parent);
            const selectedChildCount = group.children.filter((c) =>
              selectedNeeds.includes(c)
            ).length;
            const allChildrenChecked =
              selectedChildCount === group.children.length;
            const someChildrenChecked =
              selectedChildCount > 0 && !allChildrenChecked;

            return (
              <div
                key={group.parent}
                className="border border-border-subtle rounded-[6px] bg-surface overflow-hidden"
              >
                <div
                  className={`flex items-center justify-between px-3.5 py-3 ${
                    isOpen ? "border-b border-border-subtle" : ""
                  }`}
                >
                  <CatalogCheckbox
                    label={group.parent}
                    isParent
                    checked={parentChecked || allChildrenChecked}
                    indeterminate={!parentChecked && someChildrenChecked}
                    onChange={() => onToggleNeedGroup(group)}
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${group.parent}`}
                    onClick={() => toggleGroupOpen(group.parent)}
                    className="w-6 h-6 flex items-center justify-center text-ink-muted hover:text-ink-primary transition-transform duration-200 cursor-pointer"
                  >
                    <svg
                      width="9"
                      height="10"
                      viewBox="0 0 9 10"
                      fill="none"
                      className={`transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    >
                      <path
                        d="M4.02383 9.82031V0.848884M7.62383 4.44888L4.02383 0.848884L0.423828 4.44888"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </button>
                </div>

                {isOpen && (
                  <div className="flex flex-col gap-3 py-3 pr-3.5 pl-8">
                    {group.children.map((child) => (
                      <CatalogCheckbox
                        key={child}
                        label={child}
                        checked={
                          parentChecked || selectedNeeds.includes(child)
                        }
                        onChange={() => onToggleNeed(child)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter by industry (Bordered Box with Checkboxes) */}
      <div className="flex flex-col gap-3">
        <h4 className="font-label text-[11px] uppercase tracking-wider text-ink-muted">
          Filter by industry
        </h4>
        <div className="border border-border-subtle rounded-[6px] bg-surface px-3.5 py-3 flex flex-col gap-3">
          {industries.map((ind) => (
            <CatalogCheckbox
              key={ind}
              label={ind}
              checked={selectedIndustries.includes(ind)}
              onChange={() => onToggleIndustry(ind)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

interface CatalogCardProps {
  id?: string;
  href: string;
  image: string;
  alt: string;
  pillText: string;
  pillDotColor?: string;
  eyebrow: string;
  title: string;
  featured?: boolean;
}

export function CatalogCard({
  id,
  href,
  image,
  alt,
  pillText,
  pillDotColor,
  eyebrow,
  title,
  featured = false,
}: CatalogCardProps) {
  return (
    <Link
      id={id}
      href={href}
      className="group block w-full h-full hero-enter"
    >
      <div
        className={`relative rounded-[8px] overflow-hidden isolate bg-surface-stone ${
          featured ? "aspect-[16/11] mb-5" : "aspect-video mb-4"
        }`}
      >
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {/* Hover Frosted Blur Overlay */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-black/20 backdrop-blur-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
        />
        {/* Top-left Frosted Pill */}
        <span className="absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-black/25 group-hover:bg-primary backdrop-blur-[16px] text-white font-label text-[11px] leading-none uppercase tracking-tight transition-colors duration-300">
          {pillDotColor && (
            <span
              className={`w-1.5 h-1.5 rounded-full ${pillDotColor} group-hover:bg-white transition-colors duration-300`}
              aria-hidden="true"
            />
          )}
          <span>{pillText}</span>
        </span>
        {/* Centered Hover Link */}
        <span className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center gap-1.5 text-white font-label text-[12px] uppercase tracking-tight opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none text-center">
          <span className="border-b border-white pb-0.5 line-clamp-2 max-w-[75%]">
            explore {title}
          </span>
          <svg
            aria-hidden="true"
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="none"
            className="shrink-0"
          >
            <path
              d="M0.455383 7.45782L7.26886 0.644347M1.80072 0.644348L7.26886 0.644347L7.26886 6.11249"
              stroke="currentColor"
              strokeWidth="1.28885"
            />
          </svg>
        </span>
      </div>

      <span
        className={`block font-label text-[11px] leading-none uppercase tracking-tight text-ink-muted tabular-nums ${
          featured ? "mb-2" : "mb-1.5"
        }`}
      >
        {eyebrow}
      </span>
      <h3
        className={`font-headline text-ink-primary text-balance ${
          featured
            ? "text-[22px] leading-[25px] tracking-tight"
            : "text-[17px] leading-[22px]"
        }`}
      >
        {title}
      </h3>
    </Link>
  );
}

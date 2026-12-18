import React from "react";

export type AnimatedVisualKind =
  | "gst-billing"
  | "pos"
  | "inventory"
  | "accounting"
  | "gst-reconciliation"
  | "wally"
  | "cloud-sync"
  | "cloud-offline"
  | "cloud-apis";

interface Props {
  kind: AnimatedVisualKind;
  size?: "sm" | "lg";
}

/**
 * Crisp inline SVG micro-illustrations with GPU-safe CSS stroke/laser animations.
 */
export function FeatureAnimatedSvg({ kind, size = "sm" }: Props) {
  const cls = size === "lg" ? "w-20 h-20" : "w-12 h-12";

  if (kind === "gst-billing") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="12" y="8" width="40" height="48" rx="6" fill="#fffdf8" stroke="#171715" strokeWidth="2.5" />
        <path d="M20 20h16" stroke="#171715" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 28h24" stroke="#00ad68" strokeWidth="2.5" strokeLinecap="round" className="animate-svg-dash" />
        <path d="M20 35h20" stroke="#171715" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.45" />
        <circle cx="44" cy="44" r="10" fill="#00ad68" stroke="#171715" strokeWidth="2.5" className="animate-soft-pulse origin-center" />
        <path d="M40 44l3 3 5-6" stroke="#fffdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "pos") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="10" y="14" width="44" height="36" rx="6" fill="#fffdf8" stroke="#171715" strokeWidth="2.5" />
        <path d="M18 22v20M23 22v20M26 22v20M31 22v20M35 22v20M40 22v20M45 22v20" stroke="#171715" strokeWidth="2" />
        <line x1="14" y1="21" x2="50" y2="21" stroke="#f36b50" strokeWidth="3" strokeLinecap="round" className="animate-laser-sweep" />
      </svg>
    );
  }

  if (kind === "inventory") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <path d="M16 44L32 18L48 44" stroke="#171715" strokeWidth="2.5" className="animate-svg-dash" />
        <path d="M16 44H48" stroke="#171715" strokeWidth="2.5" className="animate-svg-dash" />
        <circle cx="32" cy="18" r="7" fill="#ffc51b" stroke="#171715" strokeWidth="2.5" className="animate-soft-pulse" />
        <circle cx="16" cy="44" r="7" fill="#9ddcf6" stroke="#171715" strokeWidth="2.5" />
        <circle cx="48" cy="44" r="7" fill="#00ad68" stroke="#171715" strokeWidth="2.5" />
      </svg>
    );
  }

  if (kind === "accounting") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="8" fill="#fffdf8" stroke="#171715" strokeWidth="2.5" />
        <rect x="18" y="34" width="6" height="12" rx="1.5" fill="#ef82bb" stroke="#171715" strokeWidth="2" className="animate-soft-pulse" />
        <rect x="29" y="24" width="6" height="22" rx="1.5" fill="#ffc51b" stroke="#171715" strokeWidth="2" />
        <rect x="40" y="18" width="6" height="28" rx="1.5" fill="#00ad68" stroke="#171715" strokeWidth="2" className="animate-soft-pulse" />
      </svg>
    );
  }

  if (kind === "gst-reconciliation") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="10" y="16" width="24" height="32" rx="4" fill="#cdebfa" stroke="#171715" strokeWidth="2.5" />
        <rect x="30" y="16" width="24" height="32" rx="4" fill="#ffe79c" stroke="#171715" strokeWidth="2.5" />
        <path d="M22 32h20" stroke="#171715" strokeWidth="2.5" className="animate-svg-dash" />
        <circle cx="32" cy="32" r="9" fill="#00ad68" stroke="#171715" strokeWidth="2.5" className="animate-soft-pulse" />
        <path d="M28 32l3 3 5-5" stroke="#fffdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "wally") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="10" y="14" width="44" height="34" rx="12" fill="#ffe79c" stroke="#171715" strokeWidth="2.5" />
        <circle cx="24" cy="31" r="4" fill="#171715" className="animate-soft-pulse" />
        <circle cx="40" cy="31" r="4" fill="#171715" className="animate-soft-pulse" />
        <path d="M27 38c3 3 7 3 10 0" stroke="#171715" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M48 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" fill="#ef82bb" stroke="#171715" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === "cloud-sync") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <path
          d="M20 44h25a9 9 0 001.5-17.8A13 13 0 0021.2 22 10 10 0 0020 44z"
          fill="#cdebfa"
          stroke="#171715"
          strokeWidth="2.5"
        />
        <path d="M25 33l5-5 5 5M30 28v11" stroke="#171715" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="animate-soft-pulse" />
        <path d="M39 39v-7M35 36l4 4 4-4" stroke="#00ad68" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "cloud-offline") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
        <rect x="10" y="14" width="18" height="36" rx="4" fill="#ffe79c" stroke="#171715" strokeWidth="2.5" />
        <rect x="36" y="14" width="18" height="36" rx="4" fill="#d5f5e5" stroke="#171715" strokeWidth="2.5" />
        <path d="M28 28h8M28 36h8" stroke="#171715" strokeWidth="2.5" className="animate-svg-dash" />
        <circle cx="32" cy="32" r="4" fill="#f36b50" stroke="#171715" strokeWidth="2" className="animate-soft-pulse" />
      </svg>
    );
  }

  // cloud-apis
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cls} aria-hidden="true">
      <circle cx="32" cy="32" r="20" fill="#fffdf8" stroke="#171715" strokeWidth="2.5" strokeDasharray="6 4" className="animate-svg-dash" />
      <rect x="20" y="20" width="24" height="24" rx="6" fill="#f7c5df" stroke="#171715" strokeWidth="2.5" className="animate-soft-pulse" />
      <path d="M27 32h10M32 27v10" stroke="#171715" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

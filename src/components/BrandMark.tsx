import type { SVGProps } from "react";

const G1_PATH =
  "M25.800 2.000 L38.200 2.000 L38.200 21.261 L54.881 11.630 L61.081 22.369 L44.400 32.000 L61.081 41.631 L54.881 52.370 L38.200 42.739 L38.200 62.000 L25.800 62.000 L25.800 42.739 L9.119 52.370 L2.919 41.631 L19.600 32.000 L2.919 22.369 L9.119 11.630 L25.800 21.261 Z";

interface MarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * g1 · swiss geometric 6-arm asterisk (exact path from brand/svg/mark-*.svg)
 */
export function Mark({ size = 16, className, ...props }: MarkProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={size}
      height={size}
      viewBox='0 0 64 64'
      fill='none'
      aria-hidden='true'
      className={className}
      {...props}>
      <path d={G1_PATH} fill='currentColor' />
    </svg>
  );
}

/**
 * Primary lockup (s05 / s06): Footnote signature — `eim studio*`
 * Supports uniform Sora Bold (`bold`) or split Sora Bold `eim` + Sora Light `studio` (`split`).
 */
export function WordmarkFootnote({
  variant = "split",
  className = "",
}: {
  variant?: "bold" | "split";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-start font-display tracking-[-0.03em] lowercase select-none ${className}`}>
      <span className='font-bold text-fg'>eim</span>
      <span
        className={
          variant === "bold"
            ? "ml-[0.22em] font-bold text-fg"
            : "ml-[0.22em] font-light text-fg-secondary"
        }>
        studio
      </span>
      <Mark
        size={10}
        className='ml-[0.2em] mt-[0.12em] shrink-0 text-coral'
      />
    </span>
  );
}

/**
 * Secondary prefix lockup (s01): `* eim studio`
 */
export function WordmarkPrefix({
  monochrome = false,
  markSize = 14,
  className = "",
}: {
  monochrome?: boolean;
  markSize?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[0.45em] font-display tracking-[-0.03em] lowercase select-none ${className}`}>
      <Mark
        size={markSize}
        className={monochrome ? "shrink-0 text-current" : "shrink-0 text-coral"}
      />
      <span>
        <span className='font-bold'>eim</span>
        <span
          className={
            monochrome ? "ml-[0.22em] font-bold" : "ml-[0.22em] font-light opacity-70"
          }>
          studio
        </span>
      </span>
    </span>
  );
}

/**
 * Interactive / badge lockup (s07 / s08): `[* eim] studio`
 */
export function CapsuleBadge({
  tone = "obsidian",
  label,
  className = "",
}: {
  tone?: "obsidian" | "coral-tint";
  label?: string;
  className?: string;
}) {
  const pillClasses =
    tone === "coral-tint"
      ? "bg-coral-tint text-ink"
      : "bg-pill text-pill-text";

  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-xs tracking-[-0.02em] lowercase select-none ${className}`}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold ${pillClasses}`}>
        <Mark size={10} className='shrink-0 text-coral' />
        <span>eim</span>
      </span>
      <span className='font-mono text-[11px] tracking-normal text-fg-muted'>
        {label ?? "studio"}
      </span>
    </span>
  );
}

/**
 * Official docs / formal lockup (s09): stacked studio seal
 */
export function StudioSeal({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 lowercase select-none ${className}`}>
      <Mark size={24} className='shrink-0 text-coral' />
      <span className='flex flex-col leading-none'>
        <span className='font-display text-base font-bold tracking-[-0.03em] text-fg'>
          eim
        </span>
        <span className='mt-0.5 font-mono text-[10px] tracking-[0.18em] text-fg-muted'>
          studio
        </span>
      </span>
    </span>
  );
}

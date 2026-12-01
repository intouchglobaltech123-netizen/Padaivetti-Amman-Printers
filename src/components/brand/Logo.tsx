import { useId } from "react";
import {
  LOGO_A,
  LOGO_P,
  LOGO_RED_SWOOSH,
  LOGO_RIBBON,
  LOGO_RIBBON_TEXT,
  LOGO_TEAL_SWOOSH,
} from "./logo-paths";
import styles from "./Logo.module.css";

type LogoProps = {
  /** "full" includes the gold "Offset. Digital Printers" ribbon. */
  variant?: "full" | "mark";
  className?: string;
  title?: string;
  /** Set when the logo is purely decorative (e.g. next to the business name). */
  decorative?: boolean;
};

function Emblem({ cx, cy }: { cx: number; cy: number }) {
  const r = 5.2;
  const pt = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(2)} ${(cy + r * Math.sin(rad)).toFixed(2)}`;
  };
  return (
    <g>
      <circle cx={cx} cy={cy} r={6.6} fill="#fff" />
      <path d={`M${cx} ${cy} L${pt(-90)} A${r} ${r} 0 0 1 ${pt(30)}Z`} fill="#1596B5" />
      <path d={`M${cx} ${cy} L${pt(30)} A${r} ${r} 0 0 1 ${pt(150)}Z`} fill="#D10D25" />
      <path d={`M${cx} ${cy} L${pt(150)} A${r} ${r} 0 0 1 ${pt(270)}Z`} fill="#D6B45C" />
    </g>
  );
}

/** Vector recreation of the PAP logo from the printed visiting card. */
export function Logo({ variant = "full", className, title = "Padaivetti Amman Printers", decorative }: LogoProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const full = variant === "full";

  return (
    <svg
      className={[styles.logo, className].filter(Boolean).join(" ")}
      viewBox={full ? "4 0 228 160" : "4 0 228 132"}
      xmlns="http://www.w3.org/2000/svg"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-labelledby={decorative ? undefined : titleId}
      focusable="false"
    >
      {!decorative && <title id={titleId}>{title}</title>}
      <path className={styles.teal} d={LOGO_TEAL_SWOOSH} fill="#1596B5" />
      <path className={styles.red} d={LOGO_RED_SWOOSH} fill="#D10D25" />
      <g stroke="#fff" strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">
        <path d={LOGO_P} fill="#0A2459" />
        <path d={LOGO_A} fill="#C8102E" />
      </g>
      {full && (
        <g className={styles.ribbon}>
          <path d={LOGO_RIBBON} fill="#D6B45C" />
          <path d={LOGO_RIBBON_TEXT} fill="#0A2459" transform="translate(0 144)" />
          <Emblem cx={23} cy={142} />
          <Emblem cx={217} cy={137.5} />
        </g>
      )}
    </svg>
  );
}

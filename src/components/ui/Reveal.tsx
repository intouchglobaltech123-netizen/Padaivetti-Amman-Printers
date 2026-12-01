"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "li" | "article" | "figure" | "header" | "section" | "span" | "p";
  className?: string;
  /** Delay in milliseconds, for staggering siblings. */
  delay?: number;
  variant?: "up" | "fade" | "scale";
  style?: CSSProperties;
  id?: string;
};

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer?.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );
  return observer;
}

/** Subtle fade/slide-in as the element scrolls into view (runs once). */
export function Reveal({ children, as = "div", className, delay = 0, variant = "up", style, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-revealed");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return createElement(
    as,
    {
      ref,
      id,
      className,
      "data-reveal": variant === "up" ? "" : variant,
      style: { ...style, "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}

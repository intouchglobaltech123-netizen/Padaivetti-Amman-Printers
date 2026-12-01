"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Process.module.css";

/** Ordered list whose connecting line draws in when the timeline scrolls into view. */
export function ProcessTimeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className={`${styles.timeline} ${active ? styles.active : ""}`}>
      {children}
    </ol>
  );
}

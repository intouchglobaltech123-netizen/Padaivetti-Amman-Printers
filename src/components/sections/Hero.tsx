import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { HeroVisual } from "./HeroVisual";
import styles from "./Hero.module.css";

const leadWords = ["Print", "that", "makes", "your", "brand"];

const capabilities = [
  { label: "Offset", suffix: " Printing" },
  { label: "Digital", suffix: " Printing" },
  { label: "Custom Print Solutions", suffix: "" },
];

function Word({ children, index }: { children: string; index: number }) {
  return (
    <span className={styles.word} style={{ "--i": index } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.halftone} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>Your ideas, printed to perfection</p>

          <h1 id="hero-title" className={styles.title}>
            {leadWords.map((word, i) => (
              <Fragment key={word}>
                <Word index={i}>{word}</Word>{" "}
              </Fragment>
            ))}
            <span className={styles.highlight}>
              <Word index={5}>stand</Word> <Word index={6}>out.</Word>
              <svg className={styles.underline} viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 13 C 70 5, 160 3, 296 8" pathLength={1} />
              </svg>
            </span>
          </h1>

          <p className={styles.lead}>
            From everyday stationery to standout brand experiences, we bring your ideas to life with quality
            printing and thoughtful finishing.
          </p>

          <div className={styles.actions}>
            <a href="#work" className="btn btn-primary">
              Explore Our Work <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#order" className="btn btn-outline">
              Start an Order <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className={styles.capabilities} aria-label="What we offer">
            {capabilities.map((c) => (
              <li key={c.label}>
                {c.label}
                {c.suffix && <span className={styles.suffix}>{c.suffix}</span>}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

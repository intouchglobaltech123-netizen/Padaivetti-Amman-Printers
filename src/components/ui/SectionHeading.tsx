import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./SectionHeading.module.css";

type Props = {
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, titleId, lead, action, align = "left", tone = "light" }: Props) {
  return (
    <Reveal
      as="header"
      className={[styles.heading, align === "center" ? styles.center : "", tone === "dark" ? styles.dark : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.text}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </Reveal>
  );
}

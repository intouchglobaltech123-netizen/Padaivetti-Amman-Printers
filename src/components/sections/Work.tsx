import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workItems } from "@/data/site";
import styles from "./Work.module.css";

const sizes: Record<string, string> = {
  feature: "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 600px",
  standard: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px",
  wide: "(max-width: 1024px) 100vw, 1200px",
};

export function Work() {
  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Printing That Speaks <br className={styles.br} />
              for Your Brand.
            </>
          }
          titleId="work-title"
          action={
            <a href="#order" className="text-link">
              Start your project <ArrowRight size={17} aria-hidden="true" />
            </a>
          }
        />

        <ul className={styles.grid}>
          {workItems.map((item, i) => (
            <Reveal
              as="li"
              key={item.id}
              className={`${styles.tile} ${styles[item.layout]}`}
              delay={(i % 3) * 90}
              variant="scale"
            >
              <figure className={styles.figure}>
                <Image src={item.photo.src} alt={item.photo.alt} fill sizes={sizes[item.layout]} className={styles.img} />
                <figcaption className={styles.caption}>
                  <span className={styles.category}>{item.category}</span>
                  <span className={styles.title}>{item.title}</span>
                </figcaption>
                <span className={styles.badge} aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

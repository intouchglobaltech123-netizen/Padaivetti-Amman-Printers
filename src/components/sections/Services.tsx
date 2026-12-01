import { ArrowRight, Gift, NotebookPen, Printer, ScrollText, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceIcon } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import styles from "./Services.module.css";

const icons: Record<ServiceIcon, LucideIcon> = {
  printer: Printer,
  diary: NotebookPen,
  gift: Gift,
  stationery: ScrollText,
};

export function Services() {
  return (
    <section id="services" className={`section ${styles.services}`} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="What we print"
          title="Our Services"
          titleId="services-title"
          lead="Everything your business needs on paper — printed and finished with care at our Erode shop."
        />

        <ul className={styles.grid}>
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal as="li" key={service.id} className={styles.card} delay={i * 90}>
                <span className={styles.index} aria-hidden="true">
                  0{i + 1}
                </span>
                <span className={styles.icon}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.text}>{service.description}</p>
                <EnquireLink service={service.formValue} className={styles.link}>
                  Enquire now <ArrowRight size={16} aria-hidden="true" />
                  <span className="sr-only"> about {service.title}</span>
                </EnquireLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

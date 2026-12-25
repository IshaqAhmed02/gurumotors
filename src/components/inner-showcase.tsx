import Image from "next/image";
import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import styles from "./hero-showcase.module.css";

type InnerShowcaseProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  action?: ReactNode;
  imageClassName?: string;
};

export function InnerShowcase({ id, eyebrow, title, description, image, imageAlt, action, imageClassName }: InnerShowcaseProps) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.copy}>
        <p className={styles.location}><MapPin size={16} aria-hidden="true" /> {eyebrow}</p>
        <h1 id={id} className={`${styles.title} ${styles.innerTitle}`}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {action && <div className={styles.actions}>{action}</div>}
      </div>
      <div className={styles.media}>
        <div className={styles.artwork}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="(max-width: 760px) calc(100vw - 24px), (max-width: 1968px) calc(100vw - 48px), 1920px"
            className={`${styles.photo} ${imageClassName ?? ""}`}
          />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import styles from "./hero-showcase.module.css";

export function HeroShowcase() {
  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <div className={styles.copy}>
        <p className={styles.location}>
          <MapPin size={16} aria-hidden="true" /> Truganina, Victoria
        </p>
        <h1 id="home-heading" className={styles.title}>
          Car servicing <span>and tyres</span>
        </h1>
        <p className={styles.description}>
          From routine maintenance to a warning light, we’ll talk through what
          your car needs before work begins.
        </p>
        <div className={styles.actions}>
          <Link href="/appointments" className="button button-red">
            Book a service <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
          <a href="#services" className={styles.services}>
            Explore services <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.media}>
        <div className={styles.artwork}>
          <Image
            src="/images/hero-workshop-diagnostics.webp"
            alt="A red hatchback with its bonnet open beside a trolley of diagnostic tools in a workshop."
            fill
            preload
            sizes="(max-width: 760px) calc(100vw - 24px), (max-width: 1968px) calc(100vw - 48px), 1920px"
            className={styles.photo}
          />
        </div>
      </div>
    </section>
  );
}

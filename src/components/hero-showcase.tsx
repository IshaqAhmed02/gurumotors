"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const scenes = [
  { src: "/images/hero-daylight-car.webp", alt: "Crimson coupe in a bright automotive workshop", label: "01 / The drive", caption: "Quality service. Fair price. Every time." },
  { src: "/images/hero-daylight-service.webp", alt: "Technician inspecting the brakes of a crimson car", label: "02 / The work", caption: "Care for every part of the journey." },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  function showScene(index: number) {
    if (index === active || incoming !== null) return;
    if (reducedMotion) setActive(index);
    else setIncoming(index);
  }

  return (
    <section className="hero hero-light" aria-label="Guru Motors & Tyres introduction">
      <div className="hero-photo hero-photo-base">
        <Image src={scenes[active].src} alt={scenes[active].alt} fill priority quality={90} sizes="100vw" />
      </div>
      {incoming !== null && (
        <motion.div
          key={incoming}
          className="hero-photo hero-photo-reveal"
          initial={{ clipPath: "circle(0% at 72% 53%)" }}
          animate={{ clipPath: "circle(165% at 72% 53%)" }}
          transition={{ duration: 1.05, ease: [0.65, 0, 0.15, 1] }}
          onAnimationComplete={() => { setActive(incoming); setIncoming(null); }}
        >
          <Image src={scenes[incoming].src} alt={scenes[incoming].alt} fill quality={90} sizes="100vw" />
        </motion.div>
      )}
      <div className="hero-light-wash" aria-hidden="true" />
      <div className="hero-light-lines" aria-hidden="true" />
      <div className="shell hero-content">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="red-dot" /> Truganina · Victoria</span>
          <h1><em>CAR CARE</em><span>DONE RIGHT.</span></h1>
          <p>Clear advice and dependable service for every mile ahead.</p>
          <div className="hero-actions">
            <Link href="/appointments" className="button button-red button-large">Book a service <ArrowUpRight size={20} aria-hidden="true" /></Link>
            <Link href="/services" className="button button-outline button-large">Explore services <ArrowRight size={20} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-side-label" aria-hidden="true">GURU / 3029 / AUTO CARE</div>
      </div>
      <div className="hero-bottom shell">
        <span>{scenes[active].caption}</span>
        <div className="hero-scene-controls" role="group" aria-label="Hero image">
          {scenes.map((scene, index) => (
            <button key={scene.label} type="button" onClick={() => showScene(index)} className={index === active && incoming === null ? "hero-scene-button active" : "hero-scene-button"} aria-label={`Show ${scene.label}`} aria-pressed={index === active && incoming === null} disabled={incoming !== null}>
              <span className="hero-scene-number">0{index + 1}</span><span className="hero-scene-progress" /><span className="hero-scene-name">{scene.label.split(" / ")[1]}</span>
            </button>
          ))}
        </div>
        <a href="#services" className="scroll-cue">Explore below <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

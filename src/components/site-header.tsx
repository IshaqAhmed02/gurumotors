"use client";

import { BrandLogo } from "@/components/brand-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useRef, useState } from "react";
import { useRequest } from "@/components/request-context";
import styles from "./site-header.module.css";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Explore" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { items } = useRequest();
  const links = navigation.map((item) => ({
    ...item,
    current: pathname === item.href ? "page" as const : pathname.startsWith(`${item.href}/`) ? "location" as const : undefined,
  }));

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Guru Motors & Tyres home" onClick={() => setOpen(false)}>
          <BrandLogo variant="light" />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink} aria-current={item.current}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/cart" className={styles.request} aria-label={`Service request, ${items.length} items`} onClick={() => setOpen(false)}>
            <ShoppingBag size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{items.length}</span>
          </Link>
          <Link href="/appointments" className={styles.book} aria-label="Book a service" onClick={() => setOpen(false)}>
            <span className={styles.bookLabel}>Book a service</span>
            <span className={styles.bookShort}>Book</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button ref={menuButton} className={styles.toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={styles.mobileNav} aria-label="Mobile navigation" hidden={!open}>
        {links.map((item) => (
          <Link key={item.href} href={item.href} aria-current={item.current} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        ))}
        <Link href="/appointments" onClick={() => setOpen(false)}>Book a service<ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Link href="/cart" onClick={() => setOpen(false)}>Your request ({items.length})<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </nav>
    </header>
  );
}

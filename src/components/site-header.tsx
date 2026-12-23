"use client";

import { BrandLogo } from "@/components/brand-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useRequest } from "@/components/request-context";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Explore" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { items } = useRequest();

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="Guru Motors & Tyres home" onClick={() => setOpen(false)}>
          <BrandLogo variant="light" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={pathname.startsWith(item.href) ? "nav-link active" : "nav-link"}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/cart" className="request-link" aria-label={`Service request, ${items.length} items`}>
            <ShoppingBag size={18} strokeWidth={1.7} aria-hidden="true" />
            <span className="request-count">{items.length}</span>
          </Link>
          <Link href="/appointments" className="button button-small button-red header-book">
            Book a service <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={open ? "mobile-nav open" : "mobile-nav"} aria-label="Mobile navigation">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        ))}
        <Link href="/appointments" onClick={() => setOpen(false)}>Book a service<ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Link href="/cart" onClick={() => setOpen(false)}>Your request ({items.length})<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </nav>
    </header>
  );
}

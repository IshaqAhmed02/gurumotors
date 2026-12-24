import type { Metadata } from "next";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { RequestProvider } from "@/components/request-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "Guru Motors & Tyres | Built for the drive ahead", template: "%s | Guru Motors & Tyres" },
  description: "Explore car servicing, diagnostics, tyres and more at Guru Motors & Tyres in Truganina, Victoria. Get in touch to discuss your vehicle.",
  metadataBase: new URL("https://www.gurumotorsandtyres.com.au"),
  openGraph: {
    title: "Guru Motors & Tyres",
    description: "Quality service. Fair price. Every time.",
    images: ["/images/hero-workshop-diagnostics.webp"],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body>
        <RequestProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </RequestProvider>
      </body>
    </html>
  );
}

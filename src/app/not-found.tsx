import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <section className="not-found shell"><span className="eyebrow">404 / Wrong turn</span><h1>LET’S GET YOU<br /><em>BACK ON TRACK.</em></h1><p>That page is not here, but the next step is easy to find.</p><Link href="/" className="button button-red button-large">Back to home <ArrowUpRight size={18} aria-hidden="true" /></Link></section>;
}

"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useRequest } from "@/components/request-context";

export function AddToRequest({ slug }: { slug: string }) {
  const { add, contains } = useRequest();
  const added = contains(slug);
  return added ? (
    <Link href="/cart" className="button button-red button-large"><Check size={19} aria-hidden="true" /> Added — view request <ArrowUpRight size={18} aria-hidden="true" /></Link>
  ) : (
    <button type="button" className="button button-red button-large" onClick={() => add(slug)}><Plus size={19} aria-hidden="true" /> Add to request</button>
  );
}

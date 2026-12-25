"use client";

import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { useRequest } from "@/components/request-context";

export function AddToRequest({ slug, title }: { slug: string; title: string }) {
  const { add, contains } = useRequest();
  const added = contains(slug);
  return added ? (
    <Link href="/cart" className="button button-red button-small" aria-label={`View request with ${title}`}>
      <Check size={16} aria-hidden="true" /> View request
    </Link>
  ) : (
    <button type="button" className="button button-red button-small" onClick={() => add(slug)} aria-label={`Add ${title} to request`}>
      <Plus size={16} aria-hidden="true" /> Add to request
    </button>
  );
}

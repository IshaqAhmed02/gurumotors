"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { getService } from "@/lib/site";

type RequestContextValue = {
  items: string[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  contains: (slug: string) => boolean;
};

const STORAGE_KEY = "guru-service-request";
const CHANGE_EVENT = "guru-request-change";
const RequestContext = createContext<RequestContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() { return localStorage.getItem(STORAGE_KEY) || "[]"; }
function getServerSnapshot() { return "[]"; }

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = useMemo(() => {
    try {
      const saved = JSON.parse(raw);
      return Array.isArray(saved)
        ? saved.filter((item): item is string => typeof item === "string" && Boolean(getService(item)))
        : [];
    } catch {
      return [];
    }
  }, [raw]);

  const update = (next: string[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <RequestContext.Provider
      value={{
        items,
        add: (slug) => update(items.includes(slug) ? items : [...items, slug]),
        remove: (slug) => update(items.filter((item) => item !== slug)),
        clear: () => update([]),
        contains: (slug) => items.includes(slug),
      }}
    >
      {children}
    </RequestContext.Provider>
  );
}

export function useRequest() {
  const context = useContext(RequestContext);
  if (!context) throw new Error("useRequest must be used inside RequestProvider");
  return context;
}

import { CarFront, CircleGauge, ScanLine, Settings2, ShieldCheck, Wrench } from "lucide-react";
import type { Service } from "@/lib/site";

const icons = {
  car: CarFront,
  scan: ScanLine,
  wheel: CircleGauge,
  settings: Settings2,
  shield: ShieldCheck,
  wrench: Wrench,
};

export function ServiceIcon({ name, size = 30 }: { name: Service["icon"]; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}

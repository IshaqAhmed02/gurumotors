import { Battery, CarFront, CircleGauge, Disc3, Droplets, ScanLine, Settings2, ShieldCheck, Snowflake, Wrench } from "lucide-react";
import type { Service } from "@/lib/site";

const icons = {
  car: CarFront,
  scan: ScanLine,
  disc: Disc3,
  wheel: CircleGauge,
  battery: Battery,
  snow: Snowflake,
  oil: Droplets,
  settings: Settings2,
  shield: ShieldCheck,
  wrench: Wrench,
};

export function ServiceIcon({ name, size = 30 }: { name: Service["icon"]; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}

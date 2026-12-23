import Image from "next/image";

export function BrandLogo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return <Image className="brand-logo" src={variant === "light" ? "/brand/guru-logo-light.svg" : "/brand/guru-logo.svg"} width={330} height={96} alt="Guru Motors & Tyres" />;
}

import Image from "next/image";

export function BrandLogo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      className="brand-logo"
      src="/brand/guru-logo-seedream.jpeg"
      width={3520}
      height={1184}
      alt="Guru Motors & Tyres"
      loading={eager ? "eager" : "lazy"}
      sizes={eager ? "(max-width: 650px) 146px, 154px" : "280px"}
      style={{ mixBlendMode: "multiply" }}
    />
  );
}

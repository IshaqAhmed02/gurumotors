import Image from "next/image";

export function BrandLogo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      className="brand-logo"
      src="/brand/gurulogo-transparent.png"
      width={2170}
      height={725}
      alt="Guru Motors & Tyres"
      loading={eager ? "eager" : "lazy"}
      sizes={eager ? "(max-width: 650px) 146px, 154px" : "280px"}
    />
  );
}

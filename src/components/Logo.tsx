import Link from "next/link";
import Image from "next/image";

type Size = "sm" | "md" | "lg";

const SIZES: Record<Size, { box: number; label: string }> = {
  sm: { box: 40, label: "text-[23px]" },
  md: { box: 52, label: "text-2xl" },
  lg: { box: 64, label: "text-[30px]" },
};

export function Logo({ size = "md" }: { size?: Size }) {
  const { box, label } = SIZES[size];

  return (
    <Link href="/" className="flex items-center gap-2.5 text-ink">
      <Image
        src="/logo.jpg"
        alt="Tơ Weddings"
        width={box}
        height={box}
        priority
        className="flex-shrink-0 mix-blend-multiply"
        style={{ width: box, height: box, objectFit: "contain" }}
      />
      <span className={`${label} font-serif font-semibold tracking-[0.2px]`}>
        Tơ Weddings
      </span>
    </Link>
  );
}

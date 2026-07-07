import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-8 w-8 text-xl" : "h-[34px] w-[34px] text-[22px]";
  const label = size === "sm" ? "text-[23px]" : "text-2xl";

  return (
    <Link href="/" className="flex items-center gap-2.5 text-ink">
      {/*<div*/}
      {/*  className={`${box} flex flex-shrink-0 items-center justify-center rounded-[9px] bg-maroon font-serif font-bold text-white`}*/}
      {/*>*/}
      {/*  */}
      {/*</div>*/}
      <span className={`${label} font-serif font-semibold tracking-[0.2px] `}>
        Tơ Wedding
      </span>
    </Link>
  );
}

import type { ReactNode } from "react";

type PaymentOptionCardProps = {
  selected: boolean;
  onSelect: () => void;
  icon: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  saveLabel?: string;
  priceNote: string;
  benefits: string[];
  badge?: string;
  footer?: ReactNode;
};

export function PaymentOptionCard({
  selected,
  onSelect,
  icon,
  title,
  subtitle,
  price,
  originalPrice,
  saveLabel,
  priceNote,
  benefits,
  badge,
  footer,
}: PaymentOptionCardProps) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
      className={`relative flex h-full cursor-pointer flex-col rounded-[18px] border-2 px-8 py-[34px] transition-all duration-150 ease-out ${
        selected
          ? "border-maroon bg-selected-bg shadow-[0_18px_40px_-20px_rgba(89,23,7,0.4)]"
          : "border-border bg-white shadow-[0_6px_20px_-16px_rgba(60,40,50,0.25)]"
      }`}
    >
      {badge && (
        <div className="absolute -top-[13px] left-8 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-ink shadow-[0_6px_16px_rgba(201,169,110,0.45)]">
          {badge}
        </div>
      )}

      <div
        className={`absolute right-[22px] top-[22px] flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 text-sm font-bold text-white ${
          selected ? "border-maroon bg-maroon" : "border-idle-radio bg-transparent"
        }`}
      >
        {selected ? "✓" : ""}
      </div>

      <div className="mb-5 flex items-center gap-4">
          <div className=" flex h-[52px] w-[52px] items-center justify-center rounded-[13px] bg-blush text-2xl">
              {icon}
          </div>
          <h2 className=" font-serif text-[28px] font-semibold text-ink">
              {title}
          </h2>
      </div>

      <div className="mb-5 text-[15px] text-text-muted">{subtitle}</div>

      <div
        className={`mb-6 rounded-xl border px-[18px] py-4 ${
          originalPrice
            ? "border-success-border bg-success-bg"
            : "border-border bg-cream"
        }`}
      >
        {originalPrice && (
          <div className="mb-1 flex items-center gap-2.5">
            <span className="tnum text-[15px] text-text-muted line-through">
              {originalPrice}
            </span>
            {saveLabel && (
              <span className="rounded-full bg-success px-2.5 py-0.5 text-xs font-bold text-white">
                {saveLabel}
              </span>
            )}
          </div>
        )}
        <div className="tnum font-sans text-[30px] font-bold text-maroon">
          {price}
        </div>
        <div className="mt-0.5 text-sm text-text-secondary">{priceNote}</div>
      </div>

      <div className="flex flex-col gap-3.5">
        {benefits.map((b) => (
          <div key={b} className="flex items-start gap-[11px]">
            <span className="mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-success-bg text-xs font-bold text-success">
              ✓
            </span>
            <span className="text-[15px] leading-relaxed text-text-secondary">
              {b}
            </span>
          </div>
        ))}
      </div>

      {footer && <div className="mt-auto pt-6">{footer}</div>}
    </div>
  );
}

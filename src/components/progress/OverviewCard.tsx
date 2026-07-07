"use client";

import { useAnimatedNumber } from "@/lib/useAnimatedNumber";
import { formatMoney } from "@/lib/format";

type OverviewCardProps = {
  progressPct: number;
  paidTotal: number;
  total: number;
};

const COUPLE = "Minh & Lan's Wedding";
const WEDDING_DATE = "Wedding Date · Aug 20, 2026";
const DAYS_LEFT = "45 days left";

export function OverviewCard({ progressPct, paidTotal, total }: OverviewCardProps) {
  const animatedProgress = useAnimatedNumber(progressPct);
  const animatedPaid = useAnimatedNumber(paidTotal);
  const remaining = total - Math.round(animatedPaid);
  const paidPct = (animatedPaid / total) * 100;

  return (
    <div className="mb-[26px] rounded-[18px] border border-border bg-white px-5 md:px-[34px] py-8 shadow-[0_10px_30px_-20px_rgba(60,40,50,0.25)]">
      <div className="mb-[30px] flex flex-wrap items-start justify-between gap-6">
        <div>
          <div className="mb-1.5 flex items-center gap-3.5">
            <h1 className="font-serif text-[38px] font-semibold text-ink">
              {COUPLE}
            </h1>
            <span className="rounded-full bg-gold px-3.5 py-[7px] text-[13px] font-bold text-ink">
              {DAYS_LEFT}
            </span>
          </div>
          <div className="text-[15px] text-text-muted">{WEDDING_DATE}</div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-9">
        <div>
          <div className="mb-[11px] flex items-baseline justify-between">
            <span className="text-sm font-medium text-text-secondary">
              Completion progress
            </span>
            <span className="tnum font-serif text-[28px] font-bold text-maroon">
              {Math.round(animatedProgress)}%
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-gradient-to-r from-maroon to-maroon-hover"
              style={{ width: `${Math.min(100, Math.max(0, animatedProgress))}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-[11px] flex items-baseline justify-between">
            <span className="text-sm font-medium text-text-secondary">
              Paid
            </span>
            <span className="tnum text-[15px] font-semibold text-ink">
              <span className="font-serif text-[26px] font-bold text-success">
                {formatMoney(animatedPaid)}
              </span>{" "}
              <span className="text-text-muted">/ {formatMoney(total)}</span>
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold to-maroon"
              style={{ width: `${Math.min(100, Math.max(0, paidPct))}%` }}
            />
          </div>
          <div className="mt-2 text-right text-xs text-text-muted">
            Remaining: {formatMoney(remaining)}
          </div>
        </div>
      </div>
    </div>
  );
}

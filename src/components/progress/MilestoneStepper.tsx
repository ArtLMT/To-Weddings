"use client";

import type { Milestone } from "@/data/progress";
import { formatMoney } from "@/lib/format";
import { milestoneStatusLabel, milestoneStatusStyles } from "@/lib/milestoneStyles";

type MilestoneStepperProps = {
  milestones: Milestone[];
  selectedId: number;
  onSelect: (id: number) => void;
};

/**
 * Navigator only — no actions live here. Selecting a milestone just
 * re-renders the shared detail panel via `onSelect`.
 */
export function MilestoneStepper({
  milestones,
  selectedId,
  onSelect,
}: MilestoneStepperProps) {
  return (
    <div className="rounded-[18px] border border-border bg-white px-5 md:px-[26px] py-7">
      <h2 className="mb-[22px] font-serif text-[22px] font-semibold text-ink">
        Milestones
      </h2>
      <div className="relative">
        {milestones.map((m, i) => {
          const s = milestoneStatusStyles[m.status];
          const isLast = i === milestones.length - 1;
          const isSelected = m.id === selectedId;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect(m.id)}
              className="flex w-full items-start gap-4 border-0 bg-transparent px-0 pb-[22px] pt-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
            >
              <div className="relative z-[2] flex flex-col items-center">
                <div
                  className={`flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${s.dot}`}
                >
                  {s.mark}
                </div>
                <div
                  className={`mt-1 w-0.5 flex-1 ${isLast ? "bg-transparent" : s.line}`}
                />
              </div>
              <div
                className={`flex-1 rounded-xl border px-[14px] py-3 ${
                  isSelected
                    ? "border-maroon bg-selected-bg"
                    : "border-transparent bg-transparent"
                }`}
              >
                <div className={`mb-[5px] text-[15px] font-semibold ${s.name}`}>
                  {m.name}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tnum text-sm text-text-secondary">
                    {formatMoney(m.amount)}
                  </span>
                  <span className={`text-xs font-semibold ${s.status}`}>
                    {milestoneStatusLabel[m.status]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

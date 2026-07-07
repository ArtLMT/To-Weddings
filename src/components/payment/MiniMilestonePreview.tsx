import { miniSteps } from "@/data/payment";

export function MiniMilestonePreview() {
  return (
    <div className="rounded-xl border border-border bg-panel px-[18px] pb-4 pt-5">
      <div className="mb-4 text-xs font-semibold uppercase tracking-[0.5px] text-text-muted">
        6 acceptance milestones
      </div>
      <div className="relative flex items-start justify-between">
        <div className="absolute left-[8%] right-[8%] top-[7px] h-0.5 bg-step-line" />
        {miniSteps.map((s, i) => (
          <div
            key={i}
            className="relative z-[2] flex flex-1 flex-col items-center gap-[9px]"
          >
            <span
              className={`h-4 w-4 rounded-full border-2 border-panel ${
                s.state === "done"
                  ? "bg-success shadow-[0_0_0_1px_theme(colors.success)]"
                  : "bg-maroon shadow-[0_0_0_1px_theme(colors.ring-idle)]"
              }`}
            />
            <span className="tnum text-xs font-semibold text-text-secondary">
              {s.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

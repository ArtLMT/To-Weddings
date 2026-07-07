import type { MilestoneStatus } from "@/data/progress";

/** Vietnamese label per status, reused by the stepper, detail badge, and cost table. */
export const milestoneStatusLabel: Record<MilestoneStatus, string> = {
  paid: "Paid",
  accepted_unpaid: "Pending Payment",
  in_progress: "Pending Acceptance",
  locked: "Upcoming",
};

/** Shared visual treatment per status, reused by the stepper and cost table. */
export const milestoneStatusStyles: Record<
  MilestoneStatus,
  {
    dot: string;
    mark: string;
    line: string;
    name: string;
    status: string;
    badge: string;
  }
> = {
  paid: {
    dot: "bg-success text-white",
    mark: "✓",
    line: "bg-maroon",
    name: "text-ink",
    status: "text-success",
    badge: "bg-success-bg text-success",
  },
  accepted_unpaid: {
    dot: "bg-gold text-ink",
    mark: "$",
    line: "bg-border",
    name: "text-ink",
    status: "text-ink",
    badge: "bg-gold text-ink",
  },
  in_progress: {
    dot: "bg-maroon text-white",
    mark: "●",
    line: "bg-border",
    name: "text-ink",
    status: "text-warning",
    badge: "bg-warning-bg text-warning",
  },
  locked: {
    dot: "border border-idle-radio bg-white text-text-muted",
    mark: "",
    line: "bg-border",
    name: "text-text-muted",
    status: "text-text-muted",
    badge: "bg-neutral-bg text-text-muted",
  },
};

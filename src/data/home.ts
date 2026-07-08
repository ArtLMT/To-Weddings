import { formatMoney } from "@/lib/format";

export const pains = [
  {
    icon: "📈",
    title: "Fear of hidden costs",
    text: "Costs keep piling up without any transparent explanation.",
  },
  {
    icon: "❓",
    title: "Unclear progress",
    text: "Everything happens behind the scenes, you only wait in anxiety.",
  },
  {
    icon: "💳",
    title: "100% upfront payment without results",
    text: "Full payment from the start but no quality guarantee.",
  },
];

export const solutions = [
  {
    icon: "🔍",
    title: "Transparent cost dashboard",
    text: "Costs are clearly split into three parts: materials for craft villages, operation costs, and agency service fees.",
  },
  {
    icon: "📍",
    title: "Milestone-based progress tracking",
    text: "Know exactly which stage your wedding is at, updated in real time.",
  },
  {
    icon: "🔓",
    title: "Milestone payment",
    text: "Money is only disbursed when each item is accepted and you are satisfied.",
  },
];

export const steps = [
  { num: "01", title: "Sign contract & finalize concept" },
  { num: "02", title: "Track progress on dashboard" },
  { num: "03", title: "Accept each milestone" },
  { num: "04", title: "Corresponding payment" },
];

export const stats = [
  { num: "12", label: "partner craft villages" },
  { num: "150+", label: "weddings executed" },
  { num: "100%", label: "public costs" },
];

export const heroPreview = {
  couple: "Minh & Lan's Wedding",
  date: "20 · 08 · 2026",
  daysLeft: "45 days left",
  progressPct: 68,
  paidPct: 46,
  milestones: [
    {
      state: "done" as const,
      label: "Finalize concept & design",
      status: "Paid",
    },
    {
      state: "active" as const,
      label: "Order craft materials",
      status: "Waiting for acceptance",
    },
    {
      state: "upcoming" as const,
      label: "Production & decor",
      status: formatMoney(36_000_000),
    },
  ],
};

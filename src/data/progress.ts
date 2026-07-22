export type MilestoneStatus =
  | "paid"
  | "accepted_unpaid"
  | "in_progress"
  | "locked";

export type ChecklistItem = { label: string; done: boolean };

export type CostLine = { label: string; amount: number; payee?: string };

export type Milestone = {
  id: number;
  name: string;
  amount: number;
  status: MilestoneStatus;
  plannedDate: string;
  paidDate: string | null;
  transactionId: string | null;
  checklist: ChecklistItem[];
  breakdown: {
    materials: CostLine & { payee: string };
    operations: CostLine;
    agencyFee: CostLine;
  };
};

export type User = { name: string; weddingId: string };

export const user: User = {
  name: "Nguyen Minh & Tran Lan",
  weddingId: "TW-WD-0042",
};

export const STORAGE_KEY = "towedding_progress_state_v3";

/** Every milestone splits the same way: 70% materials, 18% ops, 12% agency fee. */
function breakdownOf(amount: number, payee: string): Milestone["breakdown"] {
  return {
    materials: {
      label: "Material costs for craft villages",
      amount: Math.round(amount * 0.7),
      payee,
    },
    operations: {
      label: "Operation costs",
      amount: Math.round(amount * 0.18),
    },
    agencyFee: {
      label: "Agency service fee",
      amount: Math.round(amount * 0.12),
    },
  };
}

export const seedMilestones: Milestone[] = [
  {
    id: 1,
    name: "Sign contract & deposit",
    amount: 40_000_000,
    status: "paid",
    plannedDate: "01/06/2026",
    paidDate: "01/06/2026",
    transactionId: "TW-2026-0001",
    checklist: [
      { label: "Sign service contract", done: true },
      { label: "Confirm wedding date & basic concept", done: true },
    ],
    breakdown: breakdownOf(40_000_000, "ToWeddings Coordination Board"),
  },
  {
    id: 2,
    name: "Finalize concept & design",
    amount: 20_000_000,
    status: "paid",
    plannedDate: "20/06/2026",
    paidDate: "22/06/2026",
    transactionId: "TW-2026-0002",
    checklist: [
      { label: "Approve concept & color palette", done: true },
      { label: "Approve 3D design", done: true },
    ],
    breakdown: breakdownOf(20_000_000, "Moc Lan Design Studio"),
  },
  {
    id: 3,
    name: "Order craft materials",
    amount: 48_000_000,
    status: "in_progress",
    plannedDate: "15/07/2026",
    paidDate: null,
    transactionId: null,
    checklist: [
      { label: "Ordered silk (Van Phuc Craft Village)", done: true },
      { label: "Ordered dried flowers", done: true },
      { label: "Waiting for bamboo/rattan (Phu Vinh Craft Village)", done: false },
    ],
    breakdown: breakdownOf(48_000_000, "Van Phuc Craft Village"),
  },
  {
    id: 4,
    name: "Production & decor",
    amount: 60_000_000,
    status: "locked",
    plannedDate: "05/08/2026",
    paidDate: null,
    transactionId: null,
    checklist: [
      { label: "Process decorative bamboo/rattan", done: false },
      { label: "Install backdrop & table decor", done: false },
    ],
    breakdown: breakdownOf(60_000_000, "Phu Vinh Craft Village"),
  },
  {
    id: 5,
    name: "Final rehearsal",
    amount: 10_000_000,
    status: "locked",
    plannedDate: "15/08/2026",
    paidDate: null,
    transactionId: null,
    checklist: [
      { label: "Rehearse program, sound & lighting", done: false },
    ],
    breakdown: breakdownOf(10_000_000, "ToWeddings Operations Team"),
  },
  {
    id: 6,
    name: "Wedding day & handover",
    amount: 18_000_000,
    status: "locked",
    plannedDate: "20/08/2026",
    paidDate: null,
    transactionId: null,
    checklist: [
      { label: "Full setup before welcoming guests", done: false },
      { label: "Final handover & acceptance", done: false },
    ],
    breakdown: breakdownOf(18_000_000, "ToWeddings Operations Team"),
  },
];

export const WEDDING_TOTAL = seedMilestones.reduce((sum, m) => sum + m.amount, 0);

/**
 * "Progress" tracks physical completion, not money: paid and accepted
 * (nghiệm thu) milestones count fully since the work itself is done; an
 * in_progress milestone counts by how much of its checklist is done;
 * locked milestones count as zero. This is why progress can sit ahead of
 * the amount actually paid.
 */
export function milestoneWeight(m: Milestone): number {
  if (m.status === "paid" || m.status === "accepted_unpaid") return 1;
  if (m.status === "in_progress") {
    if (m.checklist.length === 0) return 0.5;
    const done = m.checklist.filter((c) => c.done).length;
    return done / m.checklist.length;
  }
  return 0;
}

export function computeProgressPct(milestones: Milestone[]): number {
  const weighted = milestones.reduce(
    (sum, m) => sum + m.amount * milestoneWeight(m),
    0,
  );
  return Math.round((weighted / WEDDING_TOTAL) * 100);
}

export function computePaidTotal(milestones: Milestone[]): number {
  return milestones
    .filter((m) => m.status === "paid")
    .reduce((sum, m) => sum + m.amount, 0);
}

export function nextTransactionId(milestones: Milestone[]): string {
  const paidCount = milestones.filter((m) => m.status === "paid").length;
  return `TW-2026-${String(paidCount + 1).padStart(4, "0")}`;
}

"use client";

import { useEffect, useState } from "react";
import {
  seedMilestones,
  user,
  WEDDING_TOTAL,
  computeProgressPct,
  computePaidTotal,
  nextTransactionId,
  type Milestone,
} from "@/data/progress";
import {
  loadMilestones,
  saveMilestones,
  clearMilestones,
} from "@/lib/progressStorage";
import { formatDateVN } from "@/lib/format";
import { OverviewCard } from "./OverviewCard";
import { MilestoneStepper } from "./MilestoneStepper";
import { MilestoneDetail } from "./MilestoneDetail";
import { CostTable } from "./CostTable";
import { TransactionHistory } from "./TransactionHistory";
import { PaymentModal } from "./PaymentModal";

function defaultSelectedId(milestones: Milestone[]): number {
  const active = milestones.find(
    (m) => m.status === "in_progress" || m.status === "accepted_unpaid",
  );
  return active ? active.id : milestones[0].id;
}

export function ProgressDashboard() {
  const [milestones, setMilestones] = useState<Milestone[]>(seedMilestones);
  const [selectedId, setSelectedId] = useState<number>(
    defaultSelectedId(seedMilestones),
  );
  const [payingId, setPayingId] = useState<number | null>(null);
  const [pendingTxId, setPendingTxId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadMilestones();
    setMilestones(loaded);
    setSelectedId(defaultSelectedId(loaded));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveMilestones(milestones);
  }, [milestones, hydrated]);

  const selected = milestones.find((m) => m.id === selectedId) ?? milestones[0];
  const payingMilestone = milestones.find((m) => m.id === payingId) ?? null;

  function acceptMilestone(id: number) {
    setMilestones((prev) =>
      prev.map((m) =>
        m.id === id && m.status === "in_progress"
          ? { ...m, status: "accepted_unpaid" as const }
          : m,
      ),
    );
  }

  function openPayment(id: number) {
    const target = milestones.find((m) => m.id === id);
    if (!target || target.status !== "accepted_unpaid") return;
    setPendingTxId(nextTransactionId(milestones));
    setPayingId(id);
  }

  function cancelPayment() {
    setPayingId(null);
    setPendingTxId(null);
  }

  function confirmPayment() {
    if (payingId == null || !pendingTxId) return;
    const paidDate = formatDateVN(new Date());
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id === payingId) {
          return {
            ...m,
            status: "paid" as const,
            paidDate,
            transactionId: pendingTxId,
            checklist: m.checklist.map(t => ({ ...t, done: true })),
          };
        }
        if (m.id === payingId + 1 && m.status === "locked") {
          return { ...m, status: "in_progress" as const };
        }
        return m;
      }),
    );
    setPayingId(null);
    setPendingTxId(null);
  }

  function resetDemo() {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Reset the entire demo progress to initial state?")
    ) {
      return;
    }
    clearMilestones();
    setMilestones(seedMilestones);
    setSelectedId(defaultSelectedId(seedMilestones));
    setPayingId(null);
    setPendingTxId(null);
  }

  const progressPct = computeProgressPct(milestones);
  const paidTotal = computePaidTotal(milestones);

  return (
    <div className="mx-auto max-w-[1240px] px-4 md:px-10 pb-16 pt-8">
      <OverviewCard
        progressPct={progressPct}
        paidTotal={paidTotal}
        total={WEDDING_TOTAL}
      />

      <div className="grid grid-cols-1 md:grid-cols-[355px_1fr] items-start gap-6 md:gap-[26px]">
        <MilestoneStepper
          milestones={milestones}
          selectedId={selected.id}
          onSelect={setSelectedId}
        />
        <MilestoneDetail
          milestone={selected}
          onAccept={acceptMilestone}
          onOpenPay={openPayment}
        />
      </div>

      <CostTable milestones={milestones} total={WEDDING_TOTAL} />

      <TransactionHistory milestones={milestones} payerName={user.name} />

      <div className="mt-8 text-center">
        <button
          onClick={resetDemo}
          className="text-sm text-text-muted underline decoration-dotted"
        >
          Reset Demo
        </button>
      </div>

      {payingMilestone && pendingTxId && (
        <PaymentModal
          milestone={payingMilestone}
          user={user}
          transactionId={pendingTxId}
          onCancel={cancelPayment}
          onConfirm={confirmPayment}
        />
      )}
    </div>
  );
}

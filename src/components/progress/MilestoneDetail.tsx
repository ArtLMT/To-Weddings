import { user, type Milestone } from "@/data/progress";
import { formatMoney } from "@/lib/format";

type MilestoneDetailProps = {
  milestone: Milestone;
  onAccept: (id: number) => void;
  onOpenPay: (id: number) => void;
};

const STATUS_BADGE: Record<Milestone["status"], string> = {
  paid: "bg-success-bg text-success",
  accepted_unpaid: "bg-gold text-ink",
  in_progress: "bg-warning-bg text-warning",
  locked: "bg-neutral-bg text-text-muted",
};

const STATUS_BADGE_TEXT: Record<Milestone["status"], string> = {
  paid: "✓ Paid",
  accepted_unpaid: "● Pending Payment",
  in_progress: "● Pending Acceptance",
  locked: "Upcoming",
};

/**
 * One shared template for every milestone. Only the action zone at the
 * bottom changes shape, driven entirely by `milestone.status`.
 */
export function MilestoneDetail({
  milestone: m,
  onAccept,
  onOpenPay,
}: MilestoneDetailProps) {
  const { materials, operations, agencyFee } = m.breakdown;

  return (
    <div className="flex flex-col gap-[22px]">
      <div className="rounded-[18px] border border-border bg-white px-5 md:px-[34px] py-8 shadow-[0_10px_30px_-22px_rgba(60,40,50,0.22)]">
        <div className="mb-2 flex items-start justify-between gap-5">
          <h2 className="font-serif text-[30px] font-semibold text-ink">
            {m.name}
          </h2>
          <span
            className={`whitespace-nowrap rounded-full px-[15px] py-[7px] text-[13px] font-semibold ${STATUS_BADGE[m.status]}`}
          >
            {STATUS_BADGE_TEXT[m.status]}
          </span>
        </div>
        <div className="mb-[26px] text-sm text-text-muted">
          Planned: {m.plannedDate}
          {m.paidDate && (
            <>
              {" "}
              &nbsp;·&nbsp; Paid:{" "}
              <span className="font-medium text-success">{m.paidDate}</span>
            </>
          )}
        </div>

        <div className="mb-7">
          <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.5px] text-text-muted">
            Work Items
          </div>
          <div className="flex flex-col gap-2.5">
            {m.checklist.map((t) => (
              <div
                key={t.label}
                className={`flex items-center gap-3 rounded-[11px] border px-4 py-[13px] ${
                  t.done
                    ? "border-success-border bg-success-bg"
                    : "border-border bg-neutral-bg"
                }`}
              >
                <span
                  className={`flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    t.done
                      ? "bg-success text-white"
                      : "border border-idle-radio bg-white text-text-muted"
                  }`}
                >
                  {t.done ? "✓" : ""}
                </span>
                <span
                  className={`text-[15px] ${t.done ? "text-success" : "text-text-muted"}`}
                >
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-[26px] rounded-2xl border border-border bg-cream px-6 pb-5 pt-6">
          <div className="mb-[18px] font-serif text-xl font-semibold text-ink">
            Transparent Costs
          </div>
          <div className="flex flex-col">
            {[materials, operations, agencyFee].map((c) => (
              <div
                key={c.label}
                className="flex items-center justify-between border-b border-border py-[11px]"
              >
                <span className="text-[15px] text-text-secondary">
                  {c.label}
                </span>
                <span className="tnum text-[15px] font-semibold text-ink">
                  {formatMoney(c.amount)}
                </span>
              </div>
            ))}
            <div className="mt-1 flex items-center justify-between pt-4">
              <span className="text-base font-bold text-ink">Total</span>
              <span className="tnum font-serif text-[26px] font-bold text-maroon">
                {formatMoney(m.amount)}
              </span>
            </div>
          </div>
        </div>

        {m.status === "paid" && (
          <div className="rounded-[14px] border border-success-border bg-success-bg px-6 py-5">
            <div className="mb-2.5 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-success">
              ✓ Paid {m.paidDate}
            </div>
            <div className="text-sm text-text-secondary">
              TX ID: {m.transactionId} — VNPAY (simulator)
            </div>
            <div className="mt-1 text-sm text-text-secondary">
              Disbursed: {formatMoney(materials.amount)} → {materials.payee}
            </div>
            <div className="mt-1 text-sm text-text-secondary">
              Payer: {user.name}
            </div>
          </div>
        )}

        {m.status === "accepted_unpaid" && (
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onOpenPay(m.id)}
              className="rounded-[11px] bg-maroon px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(89,23,7,0.32)]"
            >
              Pay {formatMoney(m.amount)}
            </button>
          </div>
        )}

        {m.status === "in_progress" && (
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onAccept(m.id)}
              className="rounded-[11px] bg-maroon px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(89,23,7,0.32)]"
            >
              Confirm Acceptance
            </button>
            <button
              disabled
              className="tnum cursor-not-allowed rounded-[11px] border border-border bg-neutral-bg px-[30px] py-[15px] text-[15px] font-semibold text-text-muted"
            >
              🔒 Pay {formatMoney(m.amount)}
            </button>
            <span className="text-[13px] text-text-muted">
              Unlocks after acceptance
            </span>
          </div>
        )}

        {m.status === "locked" && (
          <div className="flex flex-wrap items-center gap-4">
            <button
              disabled
              className="cursor-not-allowed rounded-[11px] border border-border bg-neutral-bg px-[30px] py-[15px] text-[15px] font-semibold text-text-muted"
            >
              Confirm Acceptance
            </button>
            <button
              disabled
              className="tnum cursor-not-allowed rounded-[11px] border border-border bg-neutral-bg px-[30px] py-[15px] text-[15px] font-semibold text-text-muted"
            >
              🔒 Pay {formatMoney(m.amount)}
            </button>
            <span className="text-[13px] text-text-muted">
              Unlocks after previous milestone
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

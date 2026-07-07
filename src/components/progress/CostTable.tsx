import type { Milestone } from "@/data/progress";
import { formatMoney } from "@/lib/format";
import { milestoneStatusLabel, milestoneStatusStyles } from "@/lib/milestoneStyles";

type CostTableProps = {
  milestones: Milestone[];
  total: number;
};

export function CostTable({ milestones, total }: CostTableProps) {
  const totals = milestones.reduce(
    (acc, m) => {
      acc.material += m.breakdown.materials.amount;
      acc.ops += m.breakdown.operations.amount;
      acc.agency += m.breakdown.agencyFee.amount;
      return acc;
    },
    { material: 0, ops: 0, agency: 0 },
  );

  return (
    <div className="mt-[26px] rounded-[18px] border border-border bg-white px-5 md:px-[34px] py-8">
      <h2 className="mb-[22px] font-serif text-[26px] font-semibold text-ink">
        Total cost breakdown
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-blush text-left text-xs uppercase tracking-[0.5px] text-text-muted">
              <th className="p-3.5 font-semibold">Stage</th>
              <th className="p-3.5 text-right font-semibold">Materials</th>
              <th className="p-3.5 text-right font-semibold">Operations</th>
              <th className="p-3.5 text-right font-semibold">Agency Fee</th>
              <th className="p-3.5 text-right font-semibold">Total</th>
              <th className="p-3.5 text-center font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {milestones.map((m) => (
              <tr key={m.id} className="border-t border-border">
                <td className="p-[15px] font-medium text-ink">{m.name}</td>
                <td className="tnum p-[15px] text-right text-text-secondary">
                  {formatMoney(m.breakdown.materials.amount)}
                </td>
                <td className="tnum p-[15px] text-right text-text-secondary">
                  {formatMoney(m.breakdown.operations.amount)}
                </td>
                <td className="tnum p-[15px] text-right text-text-secondary">
                  {formatMoney(m.breakdown.agencyFee.amount)}
                </td>
                <td className="tnum p-[15px] text-right font-bold text-ink">
                  {formatMoney(m.amount)}
                </td>
                <td className="p-[15px] text-center">
                  <span
                    className={`inline-block rounded-full px-3 py-[5px] text-xs font-semibold ${milestoneStatusStyles[m.status].badge}`}
                  >
                    {milestoneStatusLabel[m.status]}
                  </span>
                </td>
              </tr>
            ))}
            <tr className="border-t-2 border-border">
              <td className="p-[15px] font-serif text-lg font-bold text-ink">
                Grand Total
              </td>
              <td className="tnum p-[15px] text-right font-semibold text-ink">
                {formatMoney(totals.material)}
              </td>
              <td className="tnum p-[15px] text-right font-semibold text-ink">
                {formatMoney(totals.ops)}
              </td>
              <td className="tnum p-[15px] text-right font-semibold text-ink">
                {formatMoney(totals.agency)}
              </td>
              <td className="tnum p-[15px] text-right text-lg font-bold text-maroon">
                {formatMoney(total)}
              </td>
              <td />
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

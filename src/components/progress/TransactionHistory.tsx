import type { Milestone } from "@/data/progress";
import { formatMoney } from "@/lib/format";

type TransactionHistoryProps = {
  milestones: Milestone[];
  payerName: string;
};

export function TransactionHistory({
  milestones,
  payerName,
}: TransactionHistoryProps) {
  const paid = milestones.filter(
    (m) => m.status === "paid" && m.paidDate && m.transactionId,
  );

  return (
    <div className="mt-[26px] rounded-[18px] border border-border bg-white px-5 md:px-[34px] py-8">
      <h2 className="mb-[22px] font-serif text-[26px] font-semibold text-ink">
        Transaction History
      </h2>
      {paid.length === 0 ? (
        <p className="text-sm text-text-muted">No transactions yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-blush text-left text-xs uppercase tracking-[0.5px] text-text-muted">
                <th className="p-3.5 font-semibold">Date</th>
                <th className="p-3.5 font-semibold">Milestone</th>
                <th className="p-3.5 text-right font-semibold">Amount</th>
                <th className="p-3.5 font-semibold">TX ID</th>
                <th className="p-3.5 font-semibold">Payer</th>
                <th className="p-3.5 font-semibold">Channel</th>
              </tr>
            </thead>
            <tbody>
              {paid.map((m) => (
                <tr key={m.id} className="border-t border-border">
                  <td className="p-[15px] text-text-secondary">
                    {m.paidDate}
                  </td>
                  <td className="p-[15px] font-medium text-ink">{m.name}</td>
                  <td className="tnum p-[15px] text-right font-semibold text-ink">
                    {formatMoney(m.amount)}
                  </td>
                  <td className="tnum p-[15px] text-text-secondary">
                    {m.transactionId}
                  </td>
                  <td className="p-[15px] text-text-secondary">
                    {payerName}
                  </td>
                  <td className="p-[15px] text-text-secondary">
                    VNPAY
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

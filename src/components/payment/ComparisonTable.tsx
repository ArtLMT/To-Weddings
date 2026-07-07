import { compareRows } from "@/data/payment";

export function ComparisonTable() {
  return (
    <div className="mb-8 rounded-[18px] border border-border bg-white px-5 md:px-[34px] py-[30px]">
      <h3 className="mb-5 font-serif text-2xl font-semibold text-ink">
        Quick comparison
      </h3>
      <table className="w-full border-collapse text-[15px]">
        <thead>
          <tr className="text-[13px] text-text-muted">
            <th className="p-3.5 text-left font-semibold" />
            <th className="p-3.5 text-center font-semibold text-ink">
              Pay in full
            </th>
            <th className="p-3.5 text-center font-semibold text-maroon">
              By milestones
            </th>
          </tr>
        </thead>
        <tbody>
          {compareRows.map((r) => (
            <tr key={r.label} className="border-t border-border">
              <td className="p-3.5 text-text-secondary">{r.label}</td>
              <td className="tnum p-3.5 text-center font-semibold text-ink">
                {r.full}
              </td>
              <td className="tnum p-3.5 text-center font-semibold text-ink">
                {r.milestone}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type PaymentPartnersProps = {
  /** Partner/gateway names — each rendered as its own badge. */
  names?: string[];
};

const DEFAULT_PARTNERS = ["VNPAY", "Partner Banks"];

export function PaymentPartners({ names = DEFAULT_PARTNERS }: PaymentPartnersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-5">
      <span className="text-[13px] text-text-muted">Pay via</span>
      {names.map((name) => (
        <span
          key={name}
          className="rounded-[7px] border border-vnpay-border bg-vnpay-bg px-[11px] py-[5px] text-[13px] font-bold tracking-[0.5px] text-vnpay-blue"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

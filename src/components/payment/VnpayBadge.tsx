export function VnpayBadge() {
  return (
    <div className="flex items-center gap-2.5 border-t border-border pt-5">
      <span className="text-[13px] text-text-muted">Pay via</span>
      <span className="rounded-[7px] border border-vnpay-border bg-vnpay-bg px-[11px] py-[5px] text-[13px] font-bold tracking-[0.5px] text-vnpay-blue">
        VNPAY
      </span>
    </div>
  );
}

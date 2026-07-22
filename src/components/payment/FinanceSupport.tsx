export function FinanceSupport() {
  return (
    <div className="mb-8 flex flex-col gap-5 rounded-[18px] border border-border  px-6 py-6 md:flex-row md:items-center md:gap-7 md:px-8 bg-[rgb(219_165_149_/_0.3)]">
      {/*<div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-[13px] bg-white text-2xl shadow-[0_6px_16px_-8px_rgba(60,40,50,0.3)]">*/}
      {/*  🏦*/}
      {/*</div>*/}

      <div className="flex-1">
        <h3 className="mb-1.5 font-serif text-[22px] font-semibold text-ink">
            Need additional financial support?
        </h3>
        <p className="max-w-[640px] text-[15px] leading-relaxed text-text-secondary">
          Tơ partners with banks and financial institutions to help you access
          flexible installment plans for wedding expenses — available with both
          payment options. Tơ acts as a facilitator, connecting you with
          financial institutions rather than providing loans directly.
        </p>
      </div>

      <button className="w-full flex-shrink-0 whitespace-nowrap rounded-[11px] border border-maroon bg-white px-6 py-3 text-[15px] font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white md:w-auto">
          Learn more about Wedding Finance Solutions →
      </button>
    </div>
  );
}

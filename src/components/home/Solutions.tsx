import { solutions } from "@/data/home";

export function Solutions() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1180px] px-4 md:px-10 py-[76px]">
        <div className="mb-12 text-center">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[1.5px] text-gold">
            To Weddings Solutions
          </div>
          <h2 className="font-serif text-[40px] font-semibold text-white">
            We solve every worry
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-dark-border bg-dark-card p-[34px] px-[30px]"
            >
              <div className="mb-[22px] flex h-11 w-11 items-center justify-center rounded-[11px] bg-maroon text-xl">
                {s.icon}
              </div>
              <h3 className="mb-3 font-serif text-2xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="text-[15px] leading-[1.62] text-cream-on-dark">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

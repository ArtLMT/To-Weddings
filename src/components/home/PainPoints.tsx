import { pains } from "@/data/home";

export function PainPoints() {
  return (
    <section id="dichvu" className="bg-blush py-16">
      <div className="mx-auto max-w-[1180px] px-4 md:px-10">
        <div className="mb-11 text-center">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[1.5px] text-maroon">
            Your worries
          </div>
          <h2 className="font-serif text-[40px] font-semibold text-ink">
            What makes couples anxious
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border bg-white p-8 px-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blush text-[22px]">
                {p.icon}
              </div>
              <h3 className="mb-2.5 font-serif text-[23px] font-semibold text-ink">
                {p.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-text-secondary">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

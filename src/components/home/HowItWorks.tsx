import { steps } from "@/data/home";

export function HowItWorks() {
  return (
    <section id="cachhoatdong" className="bg-blush py-[76px]">
      <div className="mx-auto max-w-[1180px] px-4 md:px-10">
        <div className="mb-[52px] text-center">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[1.5px] text-maroon">
            How It Works
          </div>
          <h2 className="font-serif text-[40px] font-semibold text-ink">
            Four clear and transparent steps
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((st) => (
            <div
              key={st.num}
              className="relative rounded-2xl border border-border bg-white px-[26px] py-[30px]"
            >
              <div className="mb-4 font-serif text-[44px] font-bold leading-none text-gold">
                {st.num}
              </div>
              <h3 className="m-0 text-[17px] font-semibold leading-[1.4] text-ink">
                {st.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

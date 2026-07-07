import Link from "next/link";
import { heroPreview } from "@/data/home";

const MILESTONE_STYLES = {
  done: {
    wrap: "bg-success-bg border-success-border",
    dot: "bg-success text-white",
    mark: "✓",
  },
  active: {
    wrap: "bg-warning-bg border-warning-border",
    dot: "bg-warning text-white",
    mark: "●",
  },
  upcoming: {
    wrap: "bg-neutral-bg border-border",
    dot: "border border-text-muted bg-transparent",
    mark: "",
  },
} as const;

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1180px] grid-cols-1 md:grid-cols-[1.05fr_1fr] items-center gap-10 md:gap-16 px-4 md:px-10 pb-16 pt-10 md:pt-[76px]">
      <div>
        <div className="mb-[26px] inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-1.5 text-[13px] font-semibold text-maroon-hover">
          <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
          Transparent · Every milestone · Every penny
        </div>
        <h1 className="mb-[22px] font-serif text-[42px] md:text-[58px] font-semibold leading-[1.08] tracking-[-0.5px] text-ink">
          Wedding transparent down to every penny, clear step by step
        </h1>
        <p className="mb-[34px] max-w-[520px] text-[19px] leading-relaxed text-text-secondary">
          Wedding experience management platform — track progress and cost in real time.
        </p>
          <div className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* BUTTON 1 */}
              <Link
                  href="/progress"
                  className="
                  border border-transparent
                  rounded-[11px] bg-maroon px-[30px] py-[15px] text-base font-semibold text-white text-center
                  shadow-[0_8px_22px_rgba(89,23,7,0.35)]
                  transition-all duration-300
                  hover:text-white
                  hover:shadow-[0_8px_22px_rgba(89,23,7,0.45)]
                  group-has-[.btn-2:hover]:bg-white
                  group-has-[.btn-2:hover]:text-maroon
                  group-has-[.btn-2:hover]:border-maroon
                  group-has-[.btn-2:hover]:shadow-none
                "
              >
                  View progress demo
              </Link>

              {/* BUTTON 2 (Unchanged) */}
              <a
                  href="#cachhoatdong"
                  className="
                  btn-2
                  rounded-[11px] border border-maroon bg-white px-7 py-[15px] text-base font-semibold text-maroon text-center
                  transition-all duration-300
                  hover:bg-maroon
                  hover:text-white
                  hover:shadow-[0_8px_22px_rgba(89,23,7,0.35)]
                "
              >
                  Learn how it works
              </a>
          </div>
      </div>

      <div className="rotate-[0.4deg] rounded-[18px] border border-border bg-white p-[22px] shadow-[0_24px_60px_-24px_rgba(60,40,50,0.28)]">
        <div className="mb-[18px] flex items-center justify-between">
          <div>
            <div className="font-serif text-[21px] font-semibold">
              {heroPreview.couple}
            </div>
            <div className="mt-0.5 text-xs text-text-muted">
              {heroPreview.date}
            </div>
          </div>
          <div className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-ink">
            {heroPreview.daysLeft}
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3.5">
          <div>
            <div className="mb-[7px] flex justify-between text-xs">
              <span className="text-text-secondary">Completion progress</span>
              <span className="tnum font-bold">
                {heroPreview.progressPct}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-maroon"
                style={{ width: `${heroPreview.progressPct}%` }}
              />
            </div>
          </div>
          <div>
            <div className="mb-[7px] flex justify-between text-xs">
              <span className="text-text-secondary">Paid</span>
              <span className="tnum font-bold">{heroPreview.paidPct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold to-maroon"
                style={{ width: `${heroPreview.paidPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[9px]">
          {heroPreview.milestones.map((m) => {
            const s = MILESTONE_STYLES[m.state];
            return (
              <div
                key={m.label}
                className={`flex items-center gap-[11px] rounded-[11px] border px-3.5 py-[11px] ${s.wrap}`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${s.dot}`}
                >
                  {s.mark}
                </span>
                <span
                  className={`flex-1 text-[13px] ${
                    m.state === "upcoming"
                      ? "text-text-muted"
                      : m.state === "active"
                        ? "font-semibold"
                        : ""
                  }`}
                >
                  {m.label}
                </span>
                <span
                  className={`tnum text-xs font-semibold ${
                    m.state === "done"
                      ? "text-success"
                      : m.state === "active"
                        ? "text-warning"
                        : "text-text-muted"
                  }`}
                >
                  {m.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

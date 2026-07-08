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
          Breathtaking Wedding Spaces, Brought to Life
        </h1>
        <p className="mb-[34px] max-w-[520px] text-[19px] leading-relaxed text-text-secondary">
          Experience the wedding of your dreams with complete peace of mind. We provide stunning decorations managed through a transparent, step-by-step dashboard down to every penny.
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

      <div className="relative h-full min-h-[500px] w-full rounded-2xl overflow-hidden">
        {/* Beautiful Hero Image */}
        <img
          src="https://plus.unsplash.com/premium_photo-1673897888993-a1db844c2ca1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Elegant wedding floral decoration"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />

        {/* Dashboard Preview Card floating on top */}
      {/*  <div className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-[-20px] lg:bottom-[-20px] lg:w-[380px] rotate-[0.4deg] rounded-[18px] border border-border bg-white/95 backdrop-blur-sm p-[22px] shadow-[0_24px_60px_-24px_rgba(60,40,50,0.28)]">*/}
      {/*    <div className="mb-[18px] flex items-center justify-between">*/}
      {/*      <div>*/}
      {/*        <div className="font-serif text-[21px] font-semibold">*/}
      {/*          {heroPreview.couple}*/}
      {/*        </div>*/}
      {/*        <div className="mt-0.5 text-xs text-text-muted">*/}
      {/*          {heroPreview.date}*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*      <div className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-ink">*/}
      {/*        {heroPreview.daysLeft}*/}
      {/*      </div>*/}
      {/*    </div>*/}

      {/*  <div className="flex flex-col gap-[9px]">*/}
      {/*    {heroPreview.milestones.map((m) => {*/}
      {/*      const s = MILESTONE_STYLES[m.state];*/}
      {/*      return (*/}
      {/*        <div*/}
      {/*          key={m.label}*/}
      {/*          className={`flex items-center gap-[11px] rounded-[11px] border px-3.5 py-[11px] ${s.wrap}`}*/}
      {/*        >*/}
      {/*          <span*/}
      {/*            className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${s.dot}`}*/}
      {/*          >*/}
      {/*            {s.mark}*/}
      {/*          </span>*/}
      {/*          <span*/}
      {/*            className={`flex-1 text-[13px] ${*/}
      {/*              m.state === "upcoming"*/}
      {/*                ? "text-text-muted"*/}
      {/*                : m.state === "active"*/}
      {/*                  ? "font-semibold"*/}
      {/*                  : ""*/}
      {/*            }`}*/}
      {/*          >*/}
      {/*            {m.label}*/}
      {/*          </span>*/}
      {/*          <span*/}
      {/*            className={`tnum text-xs font-semibold ${*/}
      {/*              m.state === "done"*/}
      {/*                ? "text-success"*/}
      {/*                : m.state === "active"*/}
      {/*                  ? "text-warning"*/}
      {/*                  : "text-text-muted"*/}
      {/*            }`}*/}
      {/*          >*/}
      {/*            {m.status}*/}
      {/*          </span>*/}
      {/*        </div>*/}
      {/*      );*/}
      {/*    })}*/}
      {/*  </div>*/}
      {/*</div>*/}
      </div>
    </section>
  );
}

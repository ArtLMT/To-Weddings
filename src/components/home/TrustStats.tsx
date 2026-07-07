import { stats } from "@/data/home";

export function TrustStats() {
  return (
    <section id="vechungtoi" className="mx-auto max-w-[1180px] px-4 md:px-10 pb-20 pt-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-[20px] border border-border bg-gradient-to-br from-blush to-cream p-6 md:p-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="tnum mb-2.5 font-serif text-[52px] font-bold leading-none text-gold">
              {stat.num}
            </div>
            <div className="text-[15px] font-medium text-text-secondary">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

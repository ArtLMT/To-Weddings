import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink text-cream-on-dark">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-10 px-4 md:px-10 pb-10 pt-14">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="font-serif text-[22px] font-semibold text-white">
              Tơ Wedding
            </span>
          </div>
          <p className="max-w-[300px] text-sm leading-relaxed text-muted-on-dark">
            Transparent wedding experience management platform — track progress and cost in real time.
          </p>
        </div>
        <div>
          <div className="mb-4 text-[13px] font-semibold text-white">
            Contact
          </div>
          <div className="flex flex-col gap-[9px] text-sm">
            <span>lienhe@towedding.vn</span>
            <span>0900 123 456</span>
            <span>District 1, Ho Chi Minh City</span>
          </div>
        </div>
        <div>
          <div className="mb-4 text-[13px] font-semibold text-white">
            Links
          </div>
          <div className="flex flex-col gap-[9px] text-sm">
            <Link href="/#dichvu" className="text-gold">
              Services
            </Link>
            <Link href="/#cachhoatdong" className="text-gold">
              How It Works
            </Link>
            <Link href="/progress" className="text-gold">
              Progress Demo
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-dark-border px-4 md:px-10 py-5 text-center text-[13px] text-text-muted">
        © 2026 To Wedding. Transparent down to every penny, clear step by step.
      </div>
    </footer>
  );
}

import Link from "next/link";

type StickyActionBarProps = {
  icon: string;
  label: string;
};

export function StickyActionBar({ icon, label }: StickyActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-white/95 shadow-[0_-6px_24px_-14px_rgba(60,40,50,0.2)] backdrop-blur-md">
      <div className="mx-auto flex flex-col sm:flex-row max-w-[1180px] items-center justify-between gap-4 sm:gap-6 px-4 md:px-10 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-blush text-lg">
            {icon}
          </span>
          <div>
            <div className="text-xs text-text-muted">Selected</div>
            <div className="text-[15px] font-semibold text-ink">{label}</div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/#dichvu" className="hidden sm:block text-[15px] font-medium text-text-secondary">
            Back to packages
          </Link>
          <Link
            href="/progress"
            className="w-full sm:w-auto whitespace-nowrap rounded-[11px] bg-maroon px-7 py-3.5 text-[15px] font-semibold text-white text-center shadow-[0_8px_20px_rgba(89,23,7,0.32)]"
          >
            Continue to Dashboard →
          </Link>
        </div>
      </div>
    </div>
  );
}

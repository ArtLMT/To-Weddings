"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/payment", label: "Services" },
  { href: "/#cachhoatdong", label: "How It Works" },
  { href: "/#vechungtoi", label: "About Us" },
];

/**
 * `marketing`: full nav + CTA, used on Home and Payment pages.
 * `app`: back link + user chip, used on the Progress dashboard.
 */
type HeaderProps = {
  variant?: "marketing" | "app";
  user?: { name: string; initials: string };
};

const userChipClass =
  "flex items-center gap-[9px] rounded-full border border-border bg-white py-1.5 pl-3.5 pr-1.5";

export function Header({
  variant = "marketing",
  user = { name: "Minh & Lan", initials: "ML" },
}: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const chip = (
    <>
      <span className="text-[13px] font-medium text-ink">{user.name}</span>
      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-selection text-[13px] font-semibold text-maroon-hover">
        {user.initials}
      </span>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/85 backdrop-blur-md">
      <div
        className={`mx-auto flex items-center justify-between gap-4 md:gap-8 px-4 md:px-10 py-4 ${
          variant === "app" ? "max-w-[1240px]" : "max-w-[1180px]"
        }`}
      >
        <Logo size={variant === "app" ? "md" : "lg"} />

        {variant === "marketing" ? (
          <div className="flex items-center gap-3 md:gap-8">
            <nav className="hidden md:flex items-center gap-[34px] text-[15px] text-text-secondary">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    link.href === "/" && pathname === "/"
                      ? "font-semibold text-maroon"
                      : "text-text-secondary"
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-ink md:hidden"
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
            <Link href="/progress" className={userChipClass}>
              {chip}
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-text-secondary">
              ← Back to home
            </Link>
            <div className={userChipClass}>{chip}</div>
          </div>
        )}
      </div>

      {variant === "marketing" && menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-cream px-4 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-[15px] ${
                link.href === "/" && pathname === "/"
                  ? "font-semibold text-maroon"
                  : "text-text-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

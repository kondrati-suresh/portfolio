"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { label: "PROJECTS", href: "/projects" },
  { label: "EXPERIENCE", href: "/experience" },
  { label: "CREDENTIALS", href: "/credentials" },
  { label: "CONTACT", href: "/contact" },
];

export function EditorialNavBar() {
  const pathname = usePathname();
  const { personal } = portfolioData;
  const isHome = pathname === "/";

  return (
    <header className="relative z-30 border-b border-[#290D0F]">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#8A8A8A] sm:px-10 sm:py-5 sm:text-[11px]">
        <Link
          href="/"
          className="text-[#D1141B] transition-colors hover:text-[#F2F2F2]"
        >
          {isHome ? personal.topLeftLabel : `← ${personal.name.toUpperCase()}`}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-0.5 transition-colors ${
                  active
                    ? "border-b border-[#E01B24] text-[#F2F2F2]"
                    : "hover:text-[#F2F2F2]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="hidden items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-[#F2F2F2] lg:inline-flex"
        >
          <span>{personal.topRightLabel}</span>
          <span className="text-[#E01B24]" aria-hidden="true">
            ✦
          </span>
        </Link>
      </div>
    </header>
  );
}

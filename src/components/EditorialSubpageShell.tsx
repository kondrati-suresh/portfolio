import type { ReactNode } from "react";
import Link from "next/link";
import { EditorialNavBar } from "./EditorialNavBar";
import { SparkleIcon } from "./SparkleIcon";

export function EditorialSubpageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#070707] px-0 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-screen max-w-[1140px] flex-col border-x border-[#1F1F1F] bg-[#070707]">
        <div className="relative overflow-hidden border-b border-[#1F1F1F] pb-12">
          <div className="hero-oxblood-glow pointer-events-none absolute inset-0" />
          <EditorialNavBar />

          <div className="relative z-10 px-6 pt-12 sm:px-10 sm:pt-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E01B24]">
                <span>{eyebrow}</span>
                <SparkleIcon className="h-2.5 w-2.5" />
              </div>

              <Link
                href="/"
                className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A8A8A] transition-colors hover:text-[#F2F2F2]"
              >
                ← BACK TO OVERVIEW
              </Link>
            </div>

            <h1 className="font-display-masthead text-crimson-masthead mt-4 text-4xl font-normal tracking-tight sm:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex-1">{children}</div>

        <footer className="flex items-center justify-center gap-2.5 border-t border-[#3B1012] bg-[#2A0608] px-6 py-3.5 text-center">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F2F2]">
            THANK YOU FOR VISITING
          </span>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </footer>
      </div>
    </main>
  );
}

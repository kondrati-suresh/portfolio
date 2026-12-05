"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SparkleIcon } from "./SparkleIcon";

function GitHubOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactFooter({
  hideFooterBar = false,
}: {
  hideFooterBar?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const { personal } = portfolioData;

  const mailtoHref = `mailto:${personal.email}?subject=${encodeURIComponent(
    "Portfolio Inquiry — Kondrati Suresh",
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-t border-[#1F1F1F] bg-[#070707]"
      >
        <div className="grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-8 md:grid-cols-12 md:py-10">
          {/* Col 1: LET'S BUILD SOMETHING + Crimson Script */}
          <div className="md:col-span-3">
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal uppercase leading-snug tracking-[0.1em] text-[#F2F2F2] sm:text-base">
                LET&apos;S BUILD
                <br />
                SOMETHING
              </p>
              <SparkleIcon className="h-3.5 w-3.5 text-[#E01B24]" />
            </div>
            <p className="font-signature -mt-1 text-5xl leading-none text-[#E01B24] sm:text-[54px]">
              Impactful
            </p>
          </div>

          {/* Col 2: Availability & Pill CTA Button */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.12em] text-[#F2F2F2]">
              CURRENTLY OPEN FOR
              <br />
              REMOTE INTERNSHIPS
            </p>
            <p className="mt-2.5 text-[11px] leading-relaxed text-[#8A8A8A]">
              Seeking AI/ML, Python, or backend opportunities. Let&apos;s build
              something meaningful together.
            </p>
            <a
              href={mailtoHref}
              className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#5C1418] bg-[#120607] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-all hover:border-[#E01B24] hover:bg-[#2A090B]"
            >
              <span>SEND ME A MESSAGE</span>
              <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
            </a>
          </div>

          {/* Col 3: Contact Details Stack with Dark-Crimson Divider Rules */}
          <div className="divide-y divide-[#2B0C0E] md:col-span-4">
            <div className="flex items-center gap-2 pb-3">
              <a
                href={mailtoHref}
                className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.13em] text-[#A3A3A3] transition-colors hover:text-[#F2F2F2]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#5C1418] bg-[#120607] text-[#E01B24] group-hover:border-[#E01B24]">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.4} />
                </span>
                <span className="break-all">{personal.email.toUpperCase()}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="flex h-6 w-6 shrink-0 items-center justify-center border border-transparent text-[#8A8A8A] transition-colors hover:border-[#3B1012] hover:text-[#F2F2F2]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-[#E01B24]" strokeWidth={1.6} />
                ) : (
                  <Copy className="h-3 w-3" strokeWidth={1.5} />
                )}
              </button>
            </div>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 py-3 text-[10px] uppercase tracking-[0.13em] text-[#A3A3A3] transition-colors hover:text-[#F2F2F2]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#5C1418] bg-[#120607] text-[#E01B24] group-hover:border-[#E01B24]">
                <GitHubOutlineIcon />
              </span>
              <span>{personal.githubLabel}</span>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 py-3 text-[10px] uppercase tracking-[0.13em] text-[#A3A3A3] transition-colors hover:text-[#F2F2F2]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#5C1418] bg-[#120607] text-[#E01B24] group-hover:border-[#E01B24]">
                <LinkedInOutlineIcon />
              </span>
              <span>{personal.linkedinLabel}</span>
            </a>

            <div className="flex items-center gap-3 pt-3 text-[10px] uppercase tracking-[0.13em] text-[#8A8A8A]">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#5C1418] bg-[#120607] text-[#E01B24]">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.4} />
              </span>
              <span>{personal.locationLabel}</span>
            </div>
          </div>

          {/* Col 4: Studio Monochrome Portrait Vignette blended into #070707 */}
          <div className="relative flex justify-end md:col-span-2">
            <div className="relative h-44 w-36 overflow-hidden border border-[#222222] bg-[#070707] md:-mt-16">
              <Image
                src="/images/suresh-portrait.jpg"
                alt="Kondrati Suresh monochrome editorial portrait"
                fill
                sizes="144px"
                className="object-cover object-top grayscale contrast-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-70" />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Crimson-Black Footer Bar */}
      {!hideFooterBar && (
        <footer className="flex items-center justify-center gap-2.5 border-t border-[#3B1012] bg-[#2A0608] px-6 py-3.5 text-center">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F2F2]">
            THANK YOU FOR VISITING
          </span>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </footer>
      )}
    </>
  );
}

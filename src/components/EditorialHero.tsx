import Image from "next/image";
import { Globe } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EditorialNavBar } from "./EditorialNavBar";
import { SparkleIcon } from "./SparkleIcon";

export function EditorialHero() {
  const { personal } = portfolioData;

  return (
    <section className="relative overflow-hidden bg-[#070707]">
      {/* Studio Vignette & Subtle Crimson Ambient Glow */}
      <div className="hero-oxblood-glow pointer-events-none absolute inset-0" />

      {/* Top Utility Bar */}
      <EditorialNavBar />

      {/* Layered Masthead + Overlapping Centerpiece */}
      <div className="relative z-10 px-4 pt-4 sm:px-8 sm:pt-5">
        <h1
          aria-label={`${personal.name} Portfolio`}
          className="font-display-masthead text-crimson-masthead select-none text-center text-[15vw] font-normal leading-[0.84] tracking-[-0.04em] sm:text-[13.6vw] xl:text-[152px]"
        >
          PORTFOLIO
        </h1>

        {/* Three-Column Lower Hero Composition */}
        <div className="relative mx-auto -mt-12 grid max-w-5xl grid-cols-1 items-end gap-8 px-2 pb-10 sm:-mt-20 md:-mt-28 md:grid-cols-12 md:gap-4 md:pb-0">
          {/* Lower-Left Column: Statement, Pill CTA, Crimson Script Signature */}
          <div className="order-2 flex flex-col items-start md:order-1 md:col-span-4 md:pb-10">
            <p className="max-w-[260px] text-xs font-normal uppercase leading-[1.45] tracking-[0.09em] text-[#F2F2F2] sm:text-[13px]">
              {personal.heroStatement}
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#5C1418] bg-[#120607]/80 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-all hover:border-[#E01B24] hover:bg-[#2A090B]"
            >
              <span>{personal.heroCta}</span>
              <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
            </a>

            <p className="font-signature mt-5 -rotate-2 text-4xl leading-none text-[#E01B24] sm:text-[42px]">
              {personal.name}
            </p>
          </div>

          {/* Center Overlapping Editorial Portrait in Minimalist Black Suit */}
          <div className="order-1 flex justify-center md:order-2 md:col-span-4">
            <div className="relative h-72 w-60 sm:h-88 sm:w-72 md:h-[390px] md:w-[320px]">
              <Image
                src="/images/suresh-cutout.webp"
                alt="Kondrati Suresh editorial portrait in minimalist black suit"
                fill
                priority
                sizes="(max-width: 768px) 288px, 340px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Lower-Right Column: Concise Bio & Location with Wireframe Globe */}
          <div className="order-3 flex flex-col justify-between gap-8 md:col-span-4 md:items-end md:pb-10 md:text-right">
            <p className="max-w-[250px] text-xs leading-[1.65] text-[#A3A3A3] md:text-left">
              {personal.heroBio}
            </p>

            <div className="flex items-center gap-3 self-start md:self-end">
              <div className="text-[10px] font-medium uppercase leading-[1.45] tracking-[0.14em] text-[#D4D4D4] md:text-right">
                <p>{personal.locationTop}</p>
                <p className="text-[#8A8A8A]">{personal.locationBottom}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#5C1418] bg-[#120607]/60 text-[#E01B24]">
                <Globe className="h-5 w-5" strokeWidth={1.1} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom studio fade melting black blazer seamlessly into #070707 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#070707] to-transparent" />
    </section>
  );
}

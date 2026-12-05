import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { SparkleIcon } from "./SparkleIcon";
import { ToolMonochromeIcon } from "./ToolMonochromeIcon";

export function JourneyAndTools() {
  const { journeySteps, tools } = portfolioData;

  return (
    <section id="journey" className="border-t border-[#1F1F1F] bg-[#080808]">
      <div className="grid grid-cols-1 divide-y divide-[#1F1F1F] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Column (~58%): EXPERIENCE & JOURNEY + Crimson-Ringed Statement */}
        <div className="bg-[#080808] p-6 sm:p-8 lg:col-span-7">
          <div className="mb-7 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
                EXPERIENCE &amp; JOURNEY
              </h2>
              <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
            </div>

            <Link
              href="/experience#csir-csio"
              className="cursor-pointer text-[10px] font-medium uppercase tracking-[0.15em] text-[#E01B24] transition-colors hover:text-[#F2F2F2]"
            >
              CSIR–CSIO DETAILS →
            </Link>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
            {/* 01 - 05 Numbered Editorial List with Crimson Connecting Spine */}
            <div className="relative space-y-5 sm:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-3 top-3 w-px bg-[#381214]"
              />
              {journeySteps.map((step) => (
                <div key={step.index} className="relative flex items-start gap-3.5">
                  <span className="font-editorial-serif relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#4A1417] bg-[#140607] text-[11px] font-medium text-[#E01B24]">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[1.55] text-[#8A8A8A]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Crimson-Ringed Studio Emblem matching reference */}
            <div className="flex justify-center sm:col-span-5">
              <div className="bg-crimson-panel relative flex h-64 w-64 flex-col items-center justify-center border border-[#3B1012] p-6 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E01B24]/60 bg-[#140607]/80 text-[#E01B24]">
                  <SparkleIcon className="h-4 w-4" />
                </span>
                <p className="font-editorial-serif mt-5 text-lg italic leading-snug text-[#F2F2F2]">
                  &ldquo;Turning ideas into disciplined, real-world systems.&rdquo;
                </p>
                <span className="mt-4 text-[9px] uppercase tracking-[0.18em] text-[#D4D4D4]/75">
                  AI/ML · BACKEND · IOT
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (~42%): TOOLS & STACK */}
        <div className="flex flex-col justify-between bg-[#0A0A0A] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="mb-7 flex items-center gap-2.5">
              <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
                TOOLS &amp; STACK
              </h2>
              <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
            </div>

            {/* 2x4 Rectangular Tool Cards */}
            <div className="grid grid-cols-2 gap-3">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-3.5 border border-[#222222] bg-[#101010] px-4 py-3.5 transition-colors hover:border-[#5C1418]"
                >
                  <ToolMonochromeIcon iconKey={tool.iconKey} />
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#F2F2F2] sm:text-[11px]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F1F] pt-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
              &amp; MATLAB, C, C++, JAVA, C#, LINUX, HUGGING FACE
            </p>
            <Link
              href="/credentials"
              className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors hover:text-[#E01B24]"
            >
              <span>FULL MATRIX</span>
              <SparkleIcon className="h-2.5 w-2.5 text-[#E01B24]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

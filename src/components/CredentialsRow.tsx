import { portfolioData } from "@/data/portfolio";
import { SparkleIcon } from "./SparkleIcon";

export function CredentialsRow() {
  const { endorsements } = portfolioData;

  return (
    <section id="credentials" className="border-t border-[#1F1F1F] bg-[#080808]">
      {/* Section Header */}
      <div className="flex items-center gap-2.5 border-b border-[#1F1F1F] px-6 py-4 sm:px-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
          CREDENTIALS &amp; COMMENDATION
        </h2>
        <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
      </div>

      {/* 3-Column Quote / Credential Row (3rd card uses textured crimson gradient panel) */}
      <div className="grid grid-cols-1 divide-y divide-[#1F1F1F] md:grid-cols-3 md:divide-x md:divide-y-0">
        {endorsements.map((card, idx) => {
          const isCrimsonPanel = idx === 2;
          return (
            <div
              key={card.author}
              className={`flex flex-col justify-between p-6 sm:p-7 ${
                isCrimsonPanel ? "bg-crimson-panel" : "bg-[#080808]"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="font-editorial-serif -mt-2 select-none text-5xl leading-none text-[#E01B24]"
                >
                  &ldquo;
                </span>
                <p
                  className={`text-xs leading-[1.65] ${
                    isCrimsonPanel ? "text-[#F2F2F2]" : "text-[#D4D4D4]"
                  }`}
                >
                  {card.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 pl-7">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-editorial-serif text-xs tracking-wider ${
                    isCrimsonPanel
                      ? "border-[#E01B24]/60 bg-[#140506]/70 text-[#F2F2F2]"
                      : "border-[#4A1417] bg-[#140607] text-[#E01B24]"
                  }`}
                >
                  {card.initials}
                </span>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                    {card.author}
                  </p>
                  <p
                    className={`text-[9px] uppercase tracking-[0.1em] ${
                      isCrimsonPanel ? "text-[#D4D4D4]/80" : "text-[#8A8A8A]"
                    }`}
                  >
                    {card.role}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { EditorialSubpageShell } from "@/components/EditorialSubpageShell";
import { SparkleIcon } from "@/components/SparkleIcon";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Credentials & Skills — Kondrati Suresh",
  description:
    "Certifications from AWS, Cisco, Microsoft, MathWorks, Google Workspace, and Reliance Foundation, plus technical skills and CSIR–CSIO commendation.",
};

export default function CredentialsPage() {
  const { certifications, skillGroups } = portfolioData;

  return (
    <EditorialSubpageShell
      eyebrow="CREDENTIALS & SKILLS"
      title="CREDENTIALS"
      subtitle="Verified certifications in machine learning, Python, C#, and engineering simulation alongside full-stack, embedded, and core CS competencies."
    >
      {/* CSIR-CSIO Recommendation Callout with Textured Crimson Surface */}
      <section className="border-b border-[#1F1F1F] bg-[#080808] p-6 sm:p-10">
        <div className="mb-4 flex items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            OFFICIAL RECOMMENDATION &amp; REFEREE
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="bg-crimson-panel border border-[#3B1012] p-6">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="font-editorial-serif -mt-2 select-none text-5xl leading-none text-[#E01B24]"
            >
              &ldquo;
            </span>
            <div>
              <p className="text-sm leading-relaxed text-[#F2F2F2]">
                Dr. C. Sethuraman, Scientist-F &amp; Nodal BDG, CSIR–CSIO,
                Chennai (internship supervisor). Recognised in the internship
                certificate as diligent, sincere, and eager to learn new
                technologies. A signed recommendation letter from CSIR–CSIO
                (dated 14 Aug 2026) and the internship certificate are available
                on request.
              </p>
              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#D4D4D4]">
                DR. C. SETHURAMAN · SCIENTIST-F &amp; NODAL BDG · CSIR–CSIO
                CHENNAI
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="border-b border-[#1F1F1F] bg-[#070707] p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            CERTIFICATIONS &amp; WORKSHOPS
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={cert.provider}
              className="border border-[#1F1F1F] bg-[#0B0B0B] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1F1F] pb-3">
                <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                  {cert.provider}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#E01B24]">
                  {cert.year}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A3A3A3]">
                {cert.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#E01B24]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="bg-[#080808] p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            TECHNICAL SKILLS MATRIX
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="border border-[#1F1F1F] bg-[#0B0B0B] p-5"
            >
              <h3 className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#E01B24]">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[10px] text-[#D4D4D4]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </EditorialSubpageShell>
  );
}

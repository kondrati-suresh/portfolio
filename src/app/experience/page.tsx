import type { Metadata } from "next";
import { EditorialSubpageShell } from "@/components/EditorialSubpageShell";
import { SparkleIcon } from "@/components/SparkleIcon";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience & Hackathons — Kondrati Suresh",
  description:
    "Assistant Mentor at AICTE IDEA Lab, CSIR–CSIO Student Traineeship, Higher Secondary Schooling at Terapanth Jain Vidyalaya, student leadership, and hackathon achievements of Kondrati Suresh.",
};

const hackathons = [
  {
    index: "01",
    name: "Smart India Hackathon (SIH)",
    status: "SHORTLISTED · NATIONAL-LEVEL",
    detail:
      "Built a rule-based decision-tree chatbot as part of a team submission that advanced past initial screening.",
  },
  {
    index: "02",
    name: "MUJ HackX 4.0",
    status: "ROUND 2 PARTICIPANT · CERTIFICATE OF APPRECIATION",
    detail:
      "Team MEINEWELT VIRTUAL WORLD · 36-hour international hackathon, Manipal University Jaipur (11–12 Sep 2026).",
  },
  {
    index: "03",
    name: "ITERYX ’26 — 24-Hour Software Hackathon",
    status: "ST. JOSEPH’S ACM CHAPTER · 2026",
    detail:
      "Collaborated on an ML-based healthcare prototype as part of a team during the 24-hour event.",
  },
  {
    index: "04",
    name: "24-Hour Hackathon — SLN College",
    status: "FRONTEND / UI",
    detail:
      "Built the frontend user interface for a student-focused educational tool as part of a team during the event.",
  },
];

export default function ExperiencePage() {
  const { csioHighlights, aicteIdeaLab, foundationAndLeadership } =
    portfolioData;

  return (
    <EditorialSubpageShell
      eyebrow="EXPERIENCE, EDUCATION & LEADERSHIP"
      title="EXPERIENCE"
      subtitle="Assistant Mentor at AICTE IDEA Lab, research-lab engineering at CSIR–CSIO, CSE (AI & ML) studies at Vel Tech High Tech, and student leadership."
    >
      {/* AICTE IDEA Lab Current Role */}
      <section className="border-b border-[#1F1F1F] bg-[#080808] p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1F1F1F] pb-6">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E01B24]">
              INNOVATION &amp; MENTORSHIP
            </p>
            <h2 className="mt-2 text-xl font-medium uppercase tracking-[0.08em] text-[#F2F2F2]">
              {aicteIdeaLab.role} — {aicteIdeaLab.organization}
            </h2>
            <p className="mt-1 text-xs text-[#8A8A8A]">
              {aicteIdeaLab.location}
            </p>
          </div>
          <span className="border border-[#5C1418] bg-[#1A0608] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F2F2F2]">
            {aicteIdeaLab.period}
          </span>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#D4D4D4] sm:text-sm">
          {aicteIdeaLab.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {aicteIdeaLab.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[#D4D4D4]"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* CSIR-CSIO Section */}
      <section
        id="csir-csio"
        className="scroll-mt-8 border-b border-[#1F1F1F] bg-[#0A0A0A] p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1F1F1F] pb-6">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E01B24]">
              GOVERNMENT OF INDIA RESEARCH LABORATORY
            </p>
            <h2 className="mt-2 text-xl font-medium uppercase tracking-[0.08em] text-[#F2F2F2]">
              Student Trainee — CSIR–Central Scientific Instruments Organisation
              (CSIO)
            </h2>
            <p className="mt-1 text-xs text-[#8A8A8A]">
              Chennai, India · Supervisor: Dr. C. Sethuraman, Scientist-F &amp;
              Nodal BDG
            </p>
          </div>
          <span className="border border-[#2A2A2A] bg-[#101010] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F2F2F2]">
            3 AUG – 14 AUG 2026
          </span>
        </div>

        <ul className="mt-6 space-y-3 text-xs leading-relaxed text-[#D4D4D4] sm:text-sm">
          {csioHighlights.map((point, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E01B24]" />
              <span>{point}</span>
            </li>
          ))}
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E01B24]" />
            <span>
              Completed assigned tasks within the given time frame; recognised in
              the internship certificate as diligent, sincere, and eager to learn
              new technologies.
            </span>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "ARDUINO UNO",
            "ESP8266 WI-FI",
            "I.LON SMART SERVER",
            "SENSOR INTERFACING",
            "WEB MONITORING",
          ].map((tag) => (
            <span
              key={tag}
              className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[#D4D4D4]"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Education & Leadership */}
      <section className="border-b border-[#1F1F1F] bg-[#070707] p-6 sm:p-10">
        <div className="mb-5 flex items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            EDUCATION &amp; STUDENT LEADERSHIP
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#1F1F1F] bg-[#0B0B0B] p-6">
            <div>
              <h3 className="text-base font-medium uppercase tracking-[0.08em] text-[#F2F2F2]">
                B.E. / B.Tech Computer Science &amp; Engineering (AI &amp; ML)
              </h3>
              <p className="mt-1 text-xs text-[#A3A3A3]">
                Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering
                College, Chennai
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="border border-[#5C1418] bg-[#1A0608] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F2F2F2]">
                CGPA: 8.6 / 10
              </span>
              <span className="border border-[#2A2A2A] bg-[#101010] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                EXPECTED 2029
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-[#1F1F1F] bg-[#0B0B0B] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#E01B24]">
                  HIGHER SECONDARY SCHOOLING
                </p>
                <span className="border border-[#5C1418] bg-[#1A0608] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#F2F2F2]">
                  {foundationAndLeadership.schoolingScore}
                </span>
              </div>
              <h3 className="mt-2.5 text-sm font-medium uppercase tracking-[0.08em] text-[#F2F2F2]">
                {foundationAndLeadership.schooling}
              </h3>
              <p className="mt-1 text-[11px] text-[#8A8A8A]">
                {foundationAndLeadership.schoolingLocation}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A3A3A3]">
                {foundationAndLeadership.schoolingDetail}
              </p>
            </div>

            <div className="border border-[#1F1F1F] bg-[#0B0B0B] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#E01B24]">
                  STUDENT LEADERSHIP
                </p>
                <span className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                  {foundationAndLeadership.leadershipPeriod}
                </span>
              </div>
              <h3 className="mt-2.5 text-sm font-medium uppercase tracking-[0.08em] text-[#F2F2F2]">
                {foundationAndLeadership.leadershipRole}
              </h3>
              <p className="mt-1 text-[11px] text-[#8A8A8A]">
                {foundationAndLeadership.schooling} ·{" "}
                {foundationAndLeadership.schoolingLocation}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A3A3A3]">
                {foundationAndLeadership.leadershipDetail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathons */}
      <section className="bg-[#080808] p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            HACKATHONS &amp; ACHIEVEMENTS
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {hackathons.map((item) => (
            <article
              key={item.index}
              className="border border-[#1F1F1F] bg-[#0C0C0C] p-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-editorial-serif text-3xl font-light text-[#E01B24]">
                  {item.index}
                </span>
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                    {item.status}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#8A8A8A]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>
    </EditorialSubpageShell>
  );
}

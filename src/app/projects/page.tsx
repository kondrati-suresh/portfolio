import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { EditorialSubpageShell } from "@/components/EditorialSubpageShell";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects — Kondrati Suresh",
  description:
    "Selected AI/ML, Python, Flask, and Streamlit projects by Kondrati Suresh.",
};

export default function ProjectsPage() {
  const { projects, personal } = portfolioData;

  return (
    <EditorialSubpageShell
      eyebrow="SELECTED PROJECTS"
      title="PROJECTS"
      subtitle="Machine-learning classifiers, Flask backend APIs, and accessible web interfaces engineered for healthcare capacity, surplus food distribution, and rural triage."
    >
      <div className="divide-y divide-[#1F1F1F]">
        {projects.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 gap-8 bg-[#080808] p-6 sm:p-10 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-editorial-serif text-4xl font-light text-[#E01B24]">
                  {project.index}
                </span>
                <div>
                  <h2 className="text-base font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                    {project.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#8A8A8A]">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[#D4D4D4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 md:col-span-8">
              <div>
                <p className="text-sm leading-relaxed text-[#F2F2F2]">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#1F1F1F] pt-4 text-xs leading-relaxed text-[#A3A3A3]">
                  {project.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#E01B24]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#5C1418] bg-[#120607] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors hover:border-[#E01B24] hover:bg-[#2A090B]"
                  >
                    <span>VIEW REPOSITORY ON GITHUB</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E01B24]" />
                  </a>
                ) : (
                  <span className="inline-block border border-[#2A2A2A] bg-[#101010] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                    ACADEMIC / HEALTHCARE PROTOTYPE
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1F1F] bg-[#0A0A0A] px-6 py-6 sm:px-10">
        <p className="text-xs text-[#8A8A8A]">
          Explore additional codebases and experiments on GitHub.
        </p>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#5C1418] bg-[#120607] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors hover:border-[#E01B24] hover:bg-[#2A090B]"
        >
          <span>{personal.githubLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#E01B24]" />
        </a>
      </div>
    </EditorialSubpageShell>
  );
}

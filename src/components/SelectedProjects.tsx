"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { SparkleIcon } from "./SparkleIcon";

function ProjectMockupPreview({ project }: { project: Project }) {
  const gradientBg =
    project.mockupAccent === "oxblood"
      ? "from-[#3D080B] via-[#170506] to-[#0A0A0A]"
      : project.mockupAccent === "olive"
        ? "from-[#220608] via-[#120809] to-[#0A0A0A]"
        : "from-[#2E0709] via-[#140708] to-[#0A0A0A]";

  const barColor =
    project.mockupAccent === "oxblood"
      ? "bg-[#4B090C]"
      : project.mockupAccent === "olive"
        ? "bg-[#2C080A]"
        : "bg-[#38090B]";

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#222222] bg-[#0B0B0B]">
      <div
        className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${gradientBg} p-4 transition-transform duration-500 group-hover:scale-[1.02]`}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="text-[8px] uppercase tracking-[0.2em] text-[#A3A3A3]">
            {project.mockupEyebrow}
          </span>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E01B24]/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
        </div>

        <div className="my-auto flex items-center justify-between gap-3 py-2">
          <div className="max-w-[65%]">
            <p className="font-editorial-serif text-lg leading-tight text-[#F2F2F2] sm:text-xl">
              {project.mockupHeadline}
            </p>
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="h-1.5 w-10 bg-[#E01B24]/80" />
              <span className="h-1.5 w-5 bg-white/20" />
            </div>
          </div>

          <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center border border-[#3B1012] bg-[#070707]/85 p-2 text-center">
            <span className="font-editorial-serif text-xl leading-none text-[#E01B24]">
              {project.index}
            </span>
            <span className="mt-1 text-[7px] uppercase tracking-[0.16em] text-[#8A8A8A]">
              SYSTEM
            </span>
          </div>
        </div>

        <div className={`flex items-center justify-between px-2.5 py-1.5 ${barColor}`}>
          <span className="text-[8px] uppercase tracking-[0.16em] text-[#F2F2F2]/85">
            {project.title}
          </span>
          <span className="text-[8px] uppercase tracking-[0.14em] text-[#D4D4D4]/75">
            INSPECT CASE →
          </span>
        </div>
      </div>
    </div>
  );
}

export function SelectedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { projects, personal } = portfolioData;

  return (
    <section id="projects" className="border-t border-[#1F1F1F] bg-[#090909]">
      {/* Section Header Bar with Inline Extending Rule */}
      <div className="flex items-center gap-4 border-b border-[#1F1F1F] px-6 py-4 sm:px-8">
        <div className="flex shrink-0 items-center gap-2.5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#F2F2F2] sm:text-sm">
            SELECTED PROJECTS
          </h2>
          <SparkleIcon className="h-3 w-3 text-[#E01B24]" />
        </div>

        <div className="hidden h-px flex-1 bg-[#242424] sm:block" />

        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex shrink-0 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#A3A3A3] transition-colors hover:text-[#F2F2F2] sm:ml-0 sm:text-[11px]"
        >
          <span>VIEW GITHUB REPOS</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#E01B24]" strokeWidth={1.4} />
        </a>
      </div>

      {/* 3-Column Architectural Project Grid */}
      <div className="grid grid-cols-1 divide-y divide-[#1F1F1F] md:grid-cols-3 md:divide-x md:divide-y-0">
        {projects.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
            className="group cursor-pointer bg-[#090909] p-6 transition-colors hover:bg-[#0F0B0B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E01B24] sm:p-7"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="font-editorial-serif text-3xl font-normal leading-none text-[#E01B24]">
                {project.index}
              </span>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-[0.1em] text-[#F2F2F2] transition-colors group-hover:text-[#E01B24]">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#8A8A8A]">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <ProjectMockupPreview project={project} />

            {/* Crisp Bordered Tag Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-xl border border-[#3B1012] bg-[#0B0B0B] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center border border-[#2A2A2A] text-[#A3A3A3] transition-colors hover:border-[#E01B24] hover:text-[#F2F2F2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-baseline gap-3">
              <span className="font-editorial-serif text-4xl font-light text-[#E01B24]">
                {selectedProject.index}
              </span>
              <div>
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] text-[#F2F2F2]">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-[#8A8A8A]">
                  {selectedProject.subtitle}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#D4D4D4]">
              {selectedProject.description}
            </p>

            <div className="mt-5 border-t border-[#1F1F1F] pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#E01B24]">
                KEY IMPLEMENTATION
              </p>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#A3A3A3]">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#E01B24]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1F1F] pt-5">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#2A2A2A] bg-[#101010] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[#D4D4D4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5C1418] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] transition-colors hover:border-[#E01B24] hover:bg-[#2A090B]"
                >
                  <span>OPEN ON GITHUB</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E01B24]" />
                </a>
              ) : (
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A]">
                  TEAM / ACADEMIC BUILD
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

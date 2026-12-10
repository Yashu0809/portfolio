import { useState } from 'react';
import { ArrowUpRight, Check, Copy, GitBranch } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Backend & API',
  'AI / ML',
  'Computer Vision',
  'iOS & Full-Stack',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  const handleCopy = async (project: ProjectItem) => {
    try {
      await navigator.clipboard.writeText(project.snippetCode);
      setCopiedId(project.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === project.id ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/[0.06]"
    >
      {/* Header & filter bar inspired by reference screenshots */}
      <div className="flex flex-col gap-6">
        <div>
          <p className="font-mono text-xs text-[#687488] mb-3">Selected work</p>
          <h2
            id="projects-heading"
            className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#F3F5F8] leading-[1.06]"
          >
            Projects<span className="text-[#34D399]">.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-mono rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#34D399]/50 bg-[#34D399]/10 text-[#34D399]'
                      : 'border-white/[0.08] bg-transparent text-[#A0A9B8] hover:border-white/[0.2] hover:text-[#F3F5F8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[#687488] tabular-nums shrink-0">
            {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'} · GitHub repositories
          </p>
        </div>
      </div>

      {/* Project rows */}
      <div className="mt-10 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
        {filteredProjects.map((project, idx) => {
          const codeLines = project.snippetCode.split('\n');
          const isCopied = copiedId === project.id;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-12 sm:py-16 items-start"
            >
              {/* Left side: Slug, details, skills applied, links */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#687488] tabular-nums mb-4">
                  <span>{project.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.period}</span>
                </div>

                <h3 className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#F3F5F8] break-words">
                  {project.slug}
                  <span className="text-[#34D399]">_</span>
                </h3>

                <p className="mt-3 text-base sm:text-lg font-medium text-[#F3F5F8]/92 leading-snug">
                  {project.title}
                </p>

                {project.context && (
                  <p className="mt-1.5 font-mono text-xs text-[#34D399]/90">{project.context}</p>
                )}

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#A0A9B8]">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-[#34D399]/75 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills applied */}
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <p className="font-mono text-xs text-[#687488] mb-1.5">Skills applied</p>
                  <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#C7D0DE]">
                    {project.skillsApplied.join(' · ')}
                  </p>
                </div>

                {/* Action links */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-[#F3F5F8] hover:text-[#34D399] transition-colors py-1.5 cursor-pointer"
                  >
                    <span>Explore project details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#A0A9B8] hover:text-[#34D399] transition-colors py-1.5"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Find on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right side: Quick-look code panel matching reference template */}
              <div className="lg:col-span-6 lg:pt-8">
                <div className="overflow-hidden rounded-sm border border-white/[0.08] bg-[#0F141D] transition-colors duration-200 hover:border-[#34D399]/25">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <span className="font-mono text-xs text-[#687488] truncate">
                        {project.snippetLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A0A9B8] hover:text-[#34D399] transition-colors shrink-0 py-1 px-2 cursor-pointer"
                      aria-label={`Copy ${project.slug} snippet`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                          <span className="text-[#34D399]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="overflow-x-auto p-4 sm:p-5">
                    <pre className="font-mono text-xs sm:text-[13px] leading-6 text-[#D8DEE9]">
                      <code>
                        {codeLines.map((line, lineIndex) => (
                          <div key={lineIndex} className="flex gap-4">
                            <span
                              aria-hidden="true"
                              className="select-none w-5 text-right text-[#4E5A6E] tabular-nums shrink-0"
                            >
                              {lineIndex + 1}
                            </span>
                            <span className="whitespace-pre">{line || ' '}</span>
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Bottom GitHub editorial strip matching reference screenshot 5 */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4">
        <div className="flex items-start gap-3.5">
          <GitBranch className="h-5 w-5 text-[#34D399] mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base font-medium text-[#F3F5F8]">All repositories on GitHub.</p>
            <p className="mt-1 text-sm text-[#A0A9B8]">
              Inspect the source code, architecture, and documentation across all four projects.
            </p>
          </div>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F3F5F8] hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0 py-2"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

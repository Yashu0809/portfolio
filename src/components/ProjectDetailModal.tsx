import { useEffect } from 'react';
import { ArrowUpRight, GitBranch, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto border border-white/[0.12] bg-[#0F141D] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-xs text-[#687488] tabular-nums">
              {project.index} / {project.period}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-mono text-2xl sm:text-3xl font-medium text-[#F3F5F8]"
            >
              {project.slug}
              <span className="text-[#34D399]">_</span>
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#A0A9B8]">{project.title}</p>
            {project.context && (
              <p className="mt-1 font-mono text-xs text-[#34D399]">{project.context}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.1] text-[#A0A9B8] hover:border-[#34D399]/50 hover:text-[#F3F5F8] transition-colors shrink-0 cursor-pointer"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-mono text-xs text-[#687488] mb-3">Overview &amp; implementation</h4>
            <ul className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#D8DEE9]">
              {project.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#34D399] shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-white/[0.08]">
            <h4 className="font-mono text-xs text-[#687488] mb-2">Skills applied</h4>
            <p className="font-mono text-xs sm:text-sm leading-relaxed text-[#C7D0DE]">
              {project.skillsApplied.join(' · ')}
            </p>
          </div>

          <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#34D399] px-5 py-2.5 text-sm font-medium text-[#07110E] hover:bg-[#2EE59D] transition-colors whitespace-nowrap shrink-0"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>Open GitHub repository</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono text-[#A0A9B8] hover:text-[#F3F5F8] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

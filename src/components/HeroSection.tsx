import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24"
    >
      <div className="relative overflow-hidden border border-white/[0.08] bg-[#0D1119] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Subtle corner bracket accents inspired by reference template */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-[#34D399]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r border-t border-[#34D399]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#34D399]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#34D399]/50"
        />

        {/* Quiet ambient radial sheen — no photos, no space imagery */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.06),transparent_58%)]"
        />

        <div className="relative z-10 flex flex-col justify-between min-h-[480px] sm:min-h-[540px]">
          {/* Top framing metadata row */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs font-mono text-[#687488]">
            <span>{PROFILE.headlineRole}</span>
            <span>{PROFILE.domains.join(' · ')}</span>
          </div>

          {/* Center display anchor */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="my-12 sm:my-16 text-center max-w-3xl mx-auto"
          >
            <p className="font-mono text-xs tracking-wide text-[#A0A9B8] mb-5">
              B.Tech in AI &amp; Data Science · CGPA 9.53
            </p>

            <h1 className="font-editorial font-normal tracking-tight text-[#F3F5F8] leading-[0.94] text-[clamp(3.25rem,8.5vw,6.25rem)] text-balance">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block text-[#A0A9B8]">
                {PROFILE.lastName}
                <span className="text-[#34D399]">.</span>
              </span>
            </h1>

            <p className="mt-7 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#A0A9B8]">
              Building backend services, REST APIs, SQL-backed systems, and applied machine learning
              applications with Python, FastAPI, Node.js, and TypeScript.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-[#34D399] px-6 py-3 text-sm font-medium text-[#07110E] hover:bg-[#2EE59D] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-white/[0.14] bg-transparent px-6 py-3 text-sm font-medium text-[#F3F5F8] hover:border-[#34D399]/50 hover:text-[#34D399] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Bottom four-corner architectural links & focus */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-end pt-6 border-t border-white/[0.06]">
            <div>
              <p className="font-mono text-xs text-[#687488] mb-2.5">Connect</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#A0A9B8]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="font-mono text-xs text-[#687488] mb-2.5">Core focus</p>
              <div className="flex flex-wrap sm:justify-end gap-x-4 gap-y-1 text-xs font-mono text-[#A0A9B8]">
                {PROFILE.focusAreas.map((area, idx) => (
                  <span key={area}>
                    {area}
                    {idx < PROFILE.focusAreas.length - 1 && (
                      <span aria-hidden="true" className="ml-4 text-white/20 hidden sm:inline">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

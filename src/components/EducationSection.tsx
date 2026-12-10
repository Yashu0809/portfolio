import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
      >
        {/* Left editorial bio — strictly no placeholder image */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[#687488] mb-4">About &amp; background</p>
          <h2
            id="education-heading"
            className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight text-[#F3F5F8] leading-[1.06] text-balance"
          >
            Hi, I’m Yashwanth<span className="text-[#34D399]">.</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#F3F5F8]/90 max-w-2xl">
            B.Tech graduate in AI &amp; Data Science focused on dependable backend architecture,
            data pipelines, and applied machine learning.
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A0A9B8] max-w-2xl">
            {PROFILE.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-[#F3F5F8] hover:text-[#34D399] transition-colors py-1"
            >
              <span>Say hello</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#A0A9B8] hover:text-[#34D399] transition-colors py-1"
            >
              <span>Download resume PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right education record */}
        <div className="lg:col-span-5">
          <div className="border border-white/[0.08] bg-[#0F141D] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#A0A9B8]">
                <GraduationCap className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                <span>Education</span>
              </div>
              <span className="font-mono text-xs text-[#687488] tabular-nums">
                {EDUCATION.period}
              </span>
            </div>

            <div className="pt-6">
              <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#F3F5F8] leading-snug">
                {EDUCATION.institution}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#A0A9B8]">{EDUCATION.degree}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-baseline justify-between gap-4">
              <span className="font-mono text-xs text-[#687488]">Cumulative GPA</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-3xl sm:text-4xl font-medium text-[#34D399] tabular-nums">
                  {EDUCATION.cgpa}
                </span>
                <span className="font-mono text-xs text-[#687488] tabular-nums">/ 10.0</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

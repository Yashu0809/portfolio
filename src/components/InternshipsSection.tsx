import { ArrowUpRight, Award, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { INTERNSHIPS } from '../data/portfolioData';

interface InternshipsSectionProps {
  onOpenCertificate: (certificateId: string) => void;
}

export function InternshipsSection({ onOpenCertificate }: InternshipsSectionProps) {
  return (
    <section
      id="internships"
      aria-labelledby="internships-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#687488] mb-3">Hands-on experience</p>
          <h2
            id="internships-heading"
            className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#F3F5F8] leading-[1.06]"
          >
            Internships<span className="text-[#34D399]">.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#687488] tabular-nums">
          {INTERNSHIPS.length} internships · Applied ML &amp; Data Science
        </p>
      </div>

      <div className="mt-10 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
        {INTERNSHIPS.map((internship, idx) => (
          <motion.article
            key={internship.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-9 sm:py-11"
          >
            {/* Left column: Index, role, company, period */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-[#687488] tabular-nums mb-3">
                  <span>{internship.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{internship.period}</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-[2.1rem] font-normal text-[#F3F5F8] leading-tight">
                  {internship.role}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#34D399]">
                  {internship.company}
                </p>
              </div>

              {(internship.certificateId || internship.repoUrl) && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono">
                  {internship.certificateId && (
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(internship.certificateId!)}
                      className="inline-flex items-center gap-1.5 text-[#F3F5F8] hover:text-[#34D399] transition-colors py-1.5 cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                      <span>View internship certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {internship.repoUrl && (
                    <a
                      href={internship.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A0A9B8] hover:text-[#34D399] transition-colors py-1.5"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{internship.repoLabel ?? 'GitHub'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right column: Detailed description & Skills applied */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <ul className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#A0A9B8]">
                {internship.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 rounded-full bg-[#34D399]/80 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/[0.06]">
                <p className="font-mono text-xs text-[#687488] mb-2">Skills applied</p>
                <p className="text-xs sm:text-sm font-mono leading-relaxed text-[#C7D0DE]">
                  {internship.skillsApplied.join(' · ')}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

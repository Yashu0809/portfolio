import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ADDITIONAL_RESUME_CERTIFICATIONS, CERTIFICATES } from '../data/portfolioData';

interface CertificatesSectionProps {
  onSelectCertificate: (certificateId: string) => void;
}

export function CertificatesSection({ onSelectCertificate }: CertificatesSectionProps) {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#687488] mb-3">Verified credentials</p>
          <h2
            id="certificates-heading"
            className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#F3F5F8] leading-[1.06]"
          >
            Certificates<span className="text-[#34D399]">.</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[#687488]">
          Select any certificate to view its image
        </p>
      </div>

      {/* Show names only; click opens the certificate image */}
      <ul className="mt-10 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
        {CERTIFICATES.map((certificate, idx) => (
          <motion.li
            key={certificate.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => onSelectCertificate(certificate.id)}
              className="group flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left transition-colors duration-150 hover:bg-white/[0.02] px-2 -mx-2 rounded-sm cursor-pointer"
            >
              <span className="flex items-baseline gap-5 min-w-0">
                <span className="font-mono text-xs text-[#687488] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-editorial text-xl sm:text-2xl font-normal text-[#F3F5F8] group-hover:text-[#34D399] transition-colors duration-150">
                  {certificate.name}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#687488] group-hover:text-[#34D399] transition-colors shrink-0">
                <span className="hidden sm:inline">View</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      {/* Quiet unboxed listing of additional certifications mentioned on the resume without attached image files */}
      <p className="mt-6 text-xs sm:text-sm text-[#687488]">
        Also listed on resume:{' '}
        <span className="text-[#A0A9B8]">
          {ADDITIONAL_RESUME_CERTIFICATIONS.join(' · ')}
        </span>
      </p>
    </section>
  );
}

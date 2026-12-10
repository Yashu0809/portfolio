import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 border-t border-white/[0.06]"
    >
      {/* Centered Contact CTA inspired by reference screenshot 4 */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl text-center py-8 sm:py-14"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#34D399]/25 bg-[#0F141D] text-[#34D399]">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs text-[#687488] mb-4">Get in touch</p>

        <h2
          id="contact-heading"
          className="font-editorial text-4xl sm:text-6xl font-normal tracking-tight leading-[1.04] text-balance"
        >
          <span className="block text-[#F3F5F8]">Let’s build something</span>
          <span className="block text-[#687488]">
            reliable together<span className="text-[#34D399]">.</span>
          </span>
        </h2>

        <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#A0A9B8] max-w-lg mx-auto">
          Seeking a Software Development Engineer internship — open to backend engineering,
          full-stack AI, and data science conversations.
        </p>

        {/* Interactive email bar matching reference screenshot 4 */}
        <div className="mt-9 mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 rounded-sm border border-white/[0.1] bg-[#0F141D] p-2 max-w-xl">
          <div className="flex items-center justify-between gap-3 px-3 py-2 min-w-0 flex-1">
            <span className="font-mono text-xs sm:text-sm text-[#D8DEE9] truncate">
              {PROFILE.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A0A9B8] hover:text-[#34D399] transition-colors shrink-0 py-1 px-2 cursor-pointer"
              aria-label="Copy email address"
            >
              {copiedEmail ? (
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

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#34D399] px-5 py-3 text-sm font-medium text-[#07110E] hover:bg-[#2EE59D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Send email</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Direct profile links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-mono text-[#A0A9B8]">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>linkedin.com/in/yashwanthjillella</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>github.com/Yashu0809</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors py-1"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Bottom editorial bar */}
      <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-editorial text-xl font-medium text-[#F3F5F8] whitespace-nowrap shrink-0"
          >
            {PROFILE.monogram}
            <span className="text-[#34D399]">_</span>
          </a>
          <span className="text-xs text-[#687488]">
            {PROFILE.fullName} · B.Tech AI &amp; Data Science
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#687488]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F3F5F8] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F3F5F8] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#F3F5F8] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

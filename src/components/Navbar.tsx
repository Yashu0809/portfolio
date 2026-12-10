import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'internships', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0E14]/88 backdrop-blur-md border-b border-white/[0.06]">
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-editorial text-2xl font-medium tracking-tight text-[#F3F5F8] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
          aria-label={PROFILE.fullName}
        >
          {PROFILE.monogram}
          <span className="text-[#34D399]">_</span>
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0F141D]/90 px-2 py-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3.5 py-1.5 text-xs font-mono tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 rounded-full ${
                  isActive
                    ? 'bg-white/[0.08] text-[#F3F5F8]'
                    : 'text-[#A0A9B8] hover:text-[#F3F5F8]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-[#A0A9B8] hover:text-[#34D399] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-md border border-white/[0.08] bg-[#0F141D] text-[#F3F5F8] hover:border-[#34D399]/40 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#0B0E14] px-4 py-4"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`py-3.5 text-sm font-mono transition-colors ${
                  activeSection === link.id ? 'text-[#34D399]' : 'text-[#A0A9B8] hover:text-[#F3F5F8]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-sm font-mono text-[#34D399] flex items-center justify-between"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { useEffect, useState } from 'react';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import { InternshipsSection } from './components/InternshipsSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './types/portfolio';

const SECTION_IDS = [
  'education',
  'skills',
  'internships',
  'projects',
  'certificates',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#F3F5F8]">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <EducationSection />
        <SkillsSection />
        <InternshipsSection onOpenCertificate={setSelectedCertificateId} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CertificatesSection onSelectCertificate={setSelectedCertificateId} />
      </main>

      <ContactFooter />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateLightbox
        certificateId={selectedCertificateId}
        onClose={() => setSelectedCertificateId(null)}
        onChangeCertificate={setSelectedCertificateId}
      />
    </div>
  );
}

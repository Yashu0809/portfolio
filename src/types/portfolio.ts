export interface SkillCategory {
  id: string;
  index: string;
  label: string;
  items: string[];
}

export interface InternshipItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
  skillsApplied: string[];
  repoUrl?: string;
  repoLabel?: string;
  certificateId?: string;
}

export type ProjectCategory = 'All' | 'Backend & API' | 'AI / ML' | 'Computer Vision' | 'iOS & Full-Stack';

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  tagline: string;
  period: string;
  context?: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  summary: string;
  highlights: string[];
  skillsApplied: string[];
  repoUrl: string;
  snippetLabel: string;
  snippetLanguage: string;
  snippetCode: string;
}

export interface CertificateItem {
  id: string;
  name: string;
  imageUrl: string;
  pdfUrl: string;
  issuer: string;
  date: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  supportingHeadline: string;
  rotatingTitles: string[];
  intro: string;
  summary: string;
  currentRole: string;
  currentOrganization: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  githubUsername: string;
  portraitUrl: string;
  portraitAlt: string;
  resumeUrl: string;
  resumeFilename: string;
  highlights: { label: string; detail: string }[];
}

export interface ExperienceRole {
  id: string;
  title: string;
  employmentType?: string;
  duration: string;
  isCurrent?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface ExperienceGroup {
  id: string;
  organization: string;
  location: string;
  progressionNote?: string;
  roles: ExperienceRole[];
}

export type SkillCategory =
  | 'All Skills'
  | 'Programming'
  | 'AI & LLM'
  | 'Backend'
  | 'Frontend'
  | 'Databases'
  | 'Cloud & DevOps'
  | 'Quality Engineering'
  | 'Security';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All Skills'>;
  description: string;
}

export type ProjectCategory =
  | 'All'
  | 'Generative AI'
  | 'Backend'
  | 'Full Stack'
  | 'Java'
  | 'Web Development'
  | 'Research';

export type ProjectClassification =
  | 'Featured AI Application'
  | 'Full-Stack Application'
  | 'Academic / Desktop Application'
  | 'Frontend Project'
  | 'IEEE Research';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  sectionGroup: 'featured' | 'additional' | 'research';
  classification: ProjectClassification;
  accentColor: string;
  summary: string;
  problemStatement: string;
  solution: string;
  architectureSteps: { label: string; detail: string }[];
  techStack: string[];
  keyFeatures: string[];
  verifiedNotes: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface ResearchPublication {
  title: string;
  conference: string;
  year: string;
  summary: string;
  repositoryUrl: string;
  semanticScholarUrl: string;
  concepts: string[];
  note: string;
}

export interface EducationEntry {
  degree: string;
  specialization?: string;
  institutionOrBoard: string;
  duration: string;
  scoreLabel: string;
  isPrimary?: boolean;
}

export interface CertificationEntry {
  id: string;
  title: string;
  category: string;
  credentialUrl: string;
  summary: string;
}

export interface GitHubUserSummary {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  fork: boolean;
}

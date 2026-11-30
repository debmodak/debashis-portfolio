import type { ExperienceGroup } from '../types/portfolio';

export const experienceData: ExperienceGroup[] = [
  {
    id: '366pi-technologies',
    organization: '366Pi Technologies',
    location: 'Ranchi, Jharkhand, India',
    progressionNote:
      'Career Progression: Engineer Intern → AI & Data Apprentice → Dev5 – Quality Engineering & Cybersecurity',
    roles: [
      {
        id: '366pi-dev5',
        title: 'Dev5 – Quality Engineering & Cybersecurity',
        employmentType: 'Full-time',
        duration: 'Nov 2026 – Present',
        isCurrent: true,
        responsibilities: [
          'Focuses on AI-driven quality assurance and automated testing workflows.',
          'Supports vulnerability assessment and security testing initiatives.',
          'Documents actionable quality and security findings for engineering teams.',
        ],
        technologies: [
          'Pytest',
          'Automated Testing',
          'LLM Evaluation',
          'RBAC',
          'Vulnerability Assessment',
          'Security Testing Support',
        ],
      },
      {
        id: '366pi-apprentice',
        title: 'AI & Data Apprentice',
        employmentType: 'Apprenticeship',
        duration: 'Aug 2026 – Oct 2026',
        responsibilities: [
          'Contributed to an internal AI skill platform for copyediting and prompt improvement.',
          'Worked on ORM migration, model configuration, and staging validation.',
          'Supported blockchain infrastructure monitoring, wallet and node synchronization, and deployment troubleshooting.',
        ],
        technologies: [
          'Python',
          'SQLAlchemy',
          'Alembic',
          'Model Configuration',
          'Staging Validation',
          'Blockchain Monitoring',
        ],
      },
      {
        id: '366pi-intern',
        title: 'Engineer Intern',
        employmentType: 'Internship',
        duration: 'Jun 2026 – Jul 2026',
        responsibilities: [
          'Contributed to engineering and technology development initiatives.',
          'Participated in AI application development workflows.',
          'Prepared structured technical documentation.',
        ],
        technologies: ['Python', 'FastAPI', 'AI Applications', 'Technical Documentation'],
      },
    ],
  },
  {
    id: 'nash-industries',
    organization: 'Nash Industries Pvt Ltd',
    location: 'Chennai, India',
    roles: [
      {
        id: 'nash-inspector',
        title: 'Quality – Final Inspector',
        duration: 'Aug 2025 – Oct 2025',
        responsibilities: [
          'Served in final quality inspection prior to transitioning into software engineering and AI systems.',
        ],
        technologies: ['Quality Inspection'],
      },
    ],
  },
];

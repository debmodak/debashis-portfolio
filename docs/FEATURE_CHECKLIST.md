# Feature Checklist

| Feature | Implementation Status | Test Status | Evidence | Remaining Work |
| :--- | :--- | :--- | :--- | :--- |
| Sticky Navigation & Active Section Indicator | Done | Tested (Unit + Browser) | `src/components/layout/Navbar.tsx` | None |
| Mobile Navigation Drawer | Done | Tested (Browser `390x844`) | `src/components/layout/Navbar.tsx` | None |
| Hero Section & Real WebP Portrait | Done | Tested (Unit + Browser) | `src/components/sections/HeroSection.tsx`, `public/images/profile/debashis-modak.webp` | None |
| About & Capability Pillars | Done | Tested (Unit + Browser) | `src/components/sections/AboutSection.tsx` | None |
| 366Pi Progression & Nash Experience Timeline | Done | Tested (Unit + Browser) | `src/components/sections/ExperienceSection.tsx` | None |
| Categorized Interactive Skills Grid | Done | Tested (Unit + Browser) | `src/components/sections/SkillsSection.tsx` | None |
| Projects Grid, Filters & Quick Spec Modal | Done | Tested (Unit + Browser) | `src/components/sections/ProjectsSection.tsx` | None |
| Dedicated Case Study Routes (`/projects/:slug`) | Done | Tested (Unit + Browser) | `src/pages/ProjectDetails.tsx` | None |
| IEEE EDKCON 2024 Research Section | Done | Tested (Unit + Browser) | `src/components/sections/ResearchSection.tsx` | None |
| Education & Certifications Sections | Done | Tested (Unit + Browser) | `EducationSection.tsx`, `CertificationsSection.tsx` | None |
| Live GitHub Integration (`debmodak`) + Fallback | Done | Tested (Unit mocked + Browser) | `src/services/github.ts`, `GitHubSection.tsx` | None |
| Privacy-Reviewed Resume Modal & Download | Done | Tested (Browser) | `ResumeModal.tsx`, `public/documents/Debashis_Modak_Resume.pdf` | None |
| Contact Form (RHF + Zod + Netlify Forms + Copy Email) | Done | Tested (Unit + Browser validation) | `ContactSection.tsx`, `index.html` | Live Netlify submit on deploy |
| Dark / Light / System Theme Switcher | Done | Tested (Unit + Browser) | `src/hooks/useTheme.ts` | None |
| Simulated Developer Terminal Modal | Done | Implemented | `DeveloperTerminalModal.tsx` | None |
| SEO, Open Graph, Robots, Sitemap, Netlify Config | Done | Verified in `dist/` | `index.html`, `netlify.toml`, `robots.txt`, `sitemap.xml` | Update `sitemap.xml` if custom domain chosen |

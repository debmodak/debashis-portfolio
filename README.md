# Debashis Modak — Software Engineer Portfolio

Production-ready personal portfolio website for **Debashis Modak** (`Dev5 – Quality Engineering & Cybersecurity` at `366Pi Technologies`), built with React, TypeScript, Vite, and Tailwind CSS.

## Technology Stack
- **Frontend:** React 19, TypeScript (strict), Vite 6, Tailwind CSS v4, Motion
- **Routing & Forms:** React Router v7, React Hook Form, Zod
- **Icons:** Lucide React
- **Testing:** Vitest, React Testing Library, Playwright
- **Hosting & CI:** Netlify (`netlify.toml`, Netlify Forms) & GitHub Actions

## Local Development
```bash
npm install
npm run dev
```

## Verification & Testing
```bash
npm run lint        # ESLint checks
npm run typecheck   # Strict TypeScript check
npm run test        # Vitest + React Testing Library unit tests
npm run test:e2e    # Playwright E2E suite (requires browser binary)
npm run build       # Production build to dist/
```

## Deployment (Netlify)
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22` (configured in `netlify.toml`)
- **SPA Routing & Headers:** Configured in `netlify.toml`
- **Contact Form:** Uses Netlify Forms (`name="contact"`, `netlify-honeypot="bot-field"`) with static form definition in `index.html`.

## Updating Portfolio Content
All personal, professional, and project data is centralized in `src/data/`:
- **Profile & Contact:** `src/data/profile.ts`
- **Experience Timeline:** `src/data/experience.ts`
- **Technical Skills:** `src/data/skills.ts`
- **Projects & Case Studies:** `src/data/projects.ts`
- **Research Publication:** `src/data/research.ts`
- **Education:** `src/data/education.ts`
- **Certifications:** `src/data/certifications.ts`
- **Profile Photograph:** Replace `public/images/profile/debashis-modak.webp` (strip EXIF metadata).
- **Resume PDF:** Replace `public/documents/Debashis_Modak_Resume_2027.pdf` and update `resumeUrl`/`resumeFilename` in `src/data/profile.ts` if the filename changes.

## Known Limitations
- Live Netlify Forms submission (`POST /`) can only be verified end-to-end once deployed to Netlify.
- GitHub API integration uses unauthenticated public REST endpoints (`api.github.com/users/debmodak`) with `sessionStorage` caching and offline fallback if rate-limited.
- Automated Playwright CLI execution inside restricted Windows sandboxes requires running outside the sandbox or using a pre-installed Playwright browser binary.

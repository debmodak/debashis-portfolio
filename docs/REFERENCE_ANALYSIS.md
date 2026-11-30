# Phase 1 — Reference Website Analysis (`https://deveshprofile.netlify.app/`)

Inspected live via browser agent across desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) viewports, including `#experience` and interactive modals/filters.

## 1. Visual & Editorial Design Language
- **Palette (Light Editorial):**
  - Primary background: `#f6f4f0` (warm cream)
  - Secondary section surface: `#efeae1` (warm sand/beige, used in `#experience`)
  - Primary ink text: `#171412`
  - Primary accent: `#ff4829` (vermilion / coral-red) for hero display highlight, active nav indicator (`•`), heading highlights, CTAs, and interactive pill hover states
  - Editorial card accents: `#466482` (slate blue), `#75a8a3` (muted teal), `#f07c56` (coral-salmon) with dark `#171412` monospace tech pills
- **Typography:**
  - Display (`h1`–`h3`): `Inter` (`font-weight: 900` for `h1`/`h2`, `-0.025em` tracking, `h2` at `48px` / `60px` line-height; `h3` at `26px` bold)
  - Body: `Figtree` / `Plus Jakarta Sans`, `16px`, `line-height: 1.5`
  - Technical labels & pills: `IBM Plex Mono` / `JetBrains Mono`, `12px`, `font-weight: 500`
- **Dark Theme Companion:** Paired with a complementary dark engineering theme (`#080B14` main, `#0F172A` secondary, `#111827` cards, `#38BDF8` & `#8B5CF6` accents, `#F8FAFC` / `#94A3B8` text) via an accessible theme switcher.

## 2. Feature Matrix

| Feature | Verified Reference Evidence | Implementation Approach | Priority |
| :--- | :--- | :--- | :--- |
| Sticky navigation & active indicator | Present (`fixed top-0 h-[84px] backdrop-blur-sm`, active item `#ff4829` with `•` dot) | Sticky header with `DM` logo, section links, `Resume` button, theme toggle, IntersectionObserver active state | P0 |
| Mobile navigation drawer | Present (hamburger button on `<1024px`, centered brand, right Resume pill) | Accessible slide-down / drawer mobile menu with Escape & focus management | P0 |
| Hero section with portrait | Present (bold editorial display heading, real portrait, monospace tags, tagline, social links) | Real optimized WebP portrait (`debashis-modak.webp`), `DM` / Debashis Modak headline, rotating focus areas, CTAs, factual highlights | P0 |
| Experience vertical timeline (`#experience`) | Present (left vertical rail, circular `1px` icon nodes, org + location pill, role `h3`, date range, narrative, dark `#171412` tech pills with `#ff4829` hover) | Grouped **366Pi Technologies** progression (`Dev5 – Quality Engineering & Cybersecurity` ← `AI & Data Apprentice` ← `Engineer Intern`) + **Nash Industries Pvt Ltd** | P0 |
| Categorized Technical Skills | Present (grouped stack grid below timeline) | Interactive filterable skills grid (`All`, `Programming`, `AI & LLM`, `Backend`, `Frontend`, `Databases`, `Cloud & DevOps`, `Quality Engineering`, `Security`) without fake percentages | P0 |
| Projects & filtering | Present (filter pills + 2-column `rounded-[2rem]` cards with hover lift) | Categorized projects (`Featured AI`, `Additional Software`, `Academic & Research`) + filter pills + card hover lift | P0 |
| Project case study views | Present (rich 2-column architectural modal with `Escape`/`X` close) | Dedicated routes (`/projects/:slug`) AND quick-inspect modal dialogs | P0 |
| About section | Present (structured profile summary card + narrative card) | Concise engineering bio + structured profile card | P0 |
| Research, Education & Certifications | Integrated Education in timeline; no separate Research/Certs in reference | Dedicated Research (IEEE EDKCON 2024), Education (B.Tech ECE, CGPA 7.81/10), and Certifications sections with verified resume links | P0 |
| Live GitHub integration | Absent in reference (static link only) | Live `debmodak` GitHub profile & repo fetcher with caching, loading, error, and fallback states | P1 |
| Contact section | Direct email, copy email, social links (no form in reference) | React Hook Form + Zod + Netlify Forms + honeypot + Copy Email + LinkedIn/GitHub/mailto | P0 |
| Resume preview & download | Present (header `RESUME` opens in-page modal + download) | In-page Resume modal + privacy-reviewed download (no unredacted mobile number) | P0 |
| Theme switcher | Absent in reference (single light theme) | Light (editorial reference palette), Dark (`#080B14` / `#38BDF8`), System preference with `localStorage` persistence | P1 |
| Back-to-top & scroll progress | Back-to-top present in footer; scroll progress absent | Footer back-to-top button + subtle top scroll progress bar | P1 |

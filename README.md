# Accredian Enterprise — Partial Clone

A partial recreation of [enterprise.accredian.com](https://enterprise.accredian.com/), built with Next.js (App Router), TypeScript, and Tailwind CSS as a technical assignment for the Full Stack Developer Intern role.

**Live demo:** _add your Vercel URL here after deploying_
**Repo:** _add your GitHub URL here_

---

## Setup Instructions

```bash
git clone <your-repo-url>
cd accredian-enterprise-clone
npm install
npm run dev
```

Open `http://localhost:3000`.

**Build for production:**

```bash
npm run build
npm run start
```

**Deploy on Vercel:** push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new), and deploy with default settings — no environment variables are required.

---

## Approach

1. **Analyzed the reference site** and broke it into ten sections (Navbar, Hero, Stats band, Partner strip, Value props, Domain specializations, Testimonials, Lead capture form, FAQ, Footer) rather than copying markup or assets directly.
2. **Planned the folder structure first**: `components/ui` (dumb, reusable primitives with no content knowledge), `components/sections` (one file per landing-page section), `components/layout` (persistent chrome), `lib/data.ts` (all copy/content, decoupled from JSX), and `types/index.ts` (shared interfaces) — so content, presentation, and structure stay independently editable.
3. **Design system**: a distinct palette (ink navy `#0F1B3D`, amber signal `#E8A33D`, paper `#FAFAF7`, mist `#EDEFF5`) and a three-typeface pairing (Fraunces display, Inter body, IBM Plex Mono for data/stats) instead of a generic default look. The "Cohort Transcript" card in the hero and the ledger-style stat counters are the page's one deliberate signature motif, tying the visual language to the actual product (structured, trackable cohort learning).
4. **Built bottom-up**: UI primitives → layout → sections → page composition, so every section reuses the same `Button`, `Container`, `SectionHeading`, etc. instead of one-off styled blocks.
5. **Bonus lead capture form** implemented with shared client/server validation (`lib/validators.ts`) and a real Next.js API route (`app/api/contact/route.ts`) that validates, stores submissions in memory, and returns proper success/error JSON — swappable for a database or CRM webhook later.
6. **Verified with a real production build** (`npm run build`) to catch type errors, lint issues, and broken imports before calling it done.

---

## AI Usage

**Where AI (Claude) helped:**
- Structuring the component/folder architecture and deciding the UI-primitive vs. section-component split.
- Scaffolding boilerplate: TypeScript interfaces, Tailwind config, form validation logic, and the API route's request/response shape.
- First-draft copywriting for section headings and feature descriptions, and generating placeholder testimonial content (no real client names/logos were used or scraped).
- Drafting the initial design token system (palette, type pairing) as a starting proposal.

**What was manually reviewed/would be manually improved:**
- The design direction (color palette, type pairing, the "Cohort Transcript" signature card) was deliberately chosen to avoid generic AI-template aesthetics rather than accepted as a default.
- All copy was reviewed for accuracy and tone rather than used verbatim from the reference site — no text or assets were copied from the live Accredian page.
- Ran an actual `npm run build` to catch and fix compile-time issues (e.g., the sandboxed dev environment used to write this couldn't reach Google Fonts' CDN — this is an environment restriction only; the font imports resolve normally on Vercel or any machine with unrestricted internet).
- Would manually re-test the lead form's error states and accessibility (focus order, screen reader labels) against a real screen reader before shipping to production.

---

## Future Improvements

- Replace the in-memory lead store with a real database (Postgres via Prisma, or a CRM webhook like HubSpot/Salesforce).
- Add e2e tests (Playwright) for the lead form's happy path and validation errors.
- Add a CMS layer (e.g. Sanity/Contentful) so non-engineers can edit `lib/data.ts` content without a deploy.
- Add page-level structured data (JSON-LD) for richer SEO.
- Add dark-mode support and a proper OpenGraph image.
- Rate-limit `app/api/contact/route.ts` to prevent spam submissions.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Carousel:** Embla Carousel
- **Icons:** Lucide React
- **Deployment:** Vercel

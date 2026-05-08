# STOTRADHWANI Context

## Project Overview

STOTRADHWANI is currently a fully public devotional learning website prototype built in Next.js App Router. The codebase presents a spiritual content portal for learning shlokas and stotras, with a homepage, an about page, a contact page, a join-class form, and a library section that highlights individual works such as `Vishnu Sahasranamam` and `Narayaneeyam`.

The current implementation is content-first and mostly static. It does **not** contain authentication, user profiles, dashboards, API routes, a database client, or storage integration code. The app appears to be a stitched or converted visual prototype whose main goal is to establish route structure, page composition, typography, color system, and section layouts before real content and backend wiring are added.

### Target Users

- Students of Sanskrit and Tamil shloka classes
- Visitors exploring devotional learning resources
- Potential students interested in joining live classes

### Current Development Status

- Public marketing pages: present
- Library browsing UI: present
- Specific shloka detail UIs: present
- Join/contact forms: present as static UI only
- Class schedule page: missing
- Data model implementation: missing
- Backend persistence: missing
- Cloudflare R2 integration: not yet implemented
- YouTube embed implementation: implied by copy, not yet implemented

## Tech Stack

| Area | Current State | Notes |
| --- | --- | --- |
| Framework | Next.js `16.2.6` | App Router under [`src/app`](/D:/Projects/extras/stotradhwani/src/app) |
| React | React `19.2.4` / `react-dom` `19.2.4` | Standard server component setup |
| Language | TypeScript | `strict: true`, `moduleResolution: bundler` in [`tsconfig.json`](/D:/Projects/extras/stotradhwani/tsconfig.json) |
| Styling | Tailwind CSS `4` + custom CSS theme tokens | Tailwind imported via `@import "tailwindcss"` in [`src/app/globals.css`](/D:/Projects/extras/stotradhwani/src/app/globals.css) |
| Fonts | `next/font/google` + manual Material Symbols stylesheet | Montserrat + Playfair Display in [`src/app/layout.tsx`](/D:/Projects/extras/stotradhwani/src/app/layout.tsx) |
| Linting | ESLint `9` + `eslint-config-next` `16.2.6` | Core Web Vitals + TypeScript presets |
| Hosting | Not explicitly configured, but clearly Vercel-ready | Standard Next build works without extra config |
| Video | No embedded player implementation yet | Several pages visually mock a video player and reference YouTube in copy |
| Storage | Not implemented | No R2 SDK, S3 client, presigned URL logic, or env vars present |
| Database | Not implemented | No Prisma, Supabase, SQL, migrations, or ORM packages/files |
| Auth | Not implemented | No Clerk, middleware, session checks, or auth libraries |

### Dependency Inventory

#### Runtime dependencies

```json
{
  "next": "16.2.6",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

#### Development dependencies

```json
{
  "@tailwindcss/postcss": "^4",
  "@types/node": "^20",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "eslint": "^9",
  "eslint-config-next": "16.2.6",
  "tailwindcss": "^4",
  "typescript": "^5"
}
```

## Site Map

### Implemented routes

| Route | File | Purpose | Status |
| --- | --- | --- | --- |
| `/` | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Homepage with hero, featured cards, shloka categories, latest videos, announcements, about, testimonials, CTA | Partial |
| `/about` | [`src/app/about/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/about/page.tsx) | About page with mission, founder note, team, CTA | Partial |
| `/contact` | [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx) | Contact info, map placeholder, contact form UI | Partial |
| `/join` | [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx) | Class registration form UI | Partial |
| `/library` | [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx) | Main shloka library listing | Partial |
| `/library/vishnu-sahasranamam` | [`src/app/library/vishnu-sahasranamam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/vishnu-sahasranamam/page.tsx) | Vishnu Sahasranamam detail page | Partial |
| `/library/narayaneeyam` | [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx) | Narayaneeyam landing page with featured dasakams | Partial |
| `/library/narayaneeyam/all-dasakams` | [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx) | Full dasakam grid preview | Partial |
| `/library/narayaneeyam/[dasakamId]` | [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx) | Individual dasakam detail view | Partial |

### Referenced but missing routes

| Route | Referenced In | Notes |
| --- | --- | --- |
| `/classes` | [`src/components/Navbar.tsx:25`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx:25), [`src/components/Footer.tsx:26`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:26) | Planned navigation item but page does not exist |
| `/events` | [`src/components/Footer.tsx:27`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:27) | Missing |
| `/resources` | [`src/components/Footer.tsx:28`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:28) | Missing |

### Product-direction mismatch to note

> ⚠️ Inferred — verify this with the latest product decision.
>
> The current codebase uses `/library` and `/library/...` routes, while the newer desired public information architecture described in the project brief prefers `/shlokas`, `/shlokas/[slug]`, `/shlokas/[slug]/[part]`, `/classes`, `/about`, `/contact`, and `/join`. Future work will likely include a route rename or structural reorganization.

## Annotated Directory Tree

```text
stotradhwani/
├─ AGENTS.md                         # Repo-local instruction to read bundled Next.js docs first
├─ CLAUDE.md                         # Persistent project context file
├─ README.md                         # Default create-next-app README; not project-specific
├─ package.json                      # Scripts and dependency manifest
├─ package-lock.json                 # NPM lockfile
├─ tsconfig.json                     # TypeScript config with strict mode and @/* alias
├─ next.config.ts                    # Empty Next config export
├─ next-env.d.ts                     # Next.js TypeScript ambient types
├─ postcss.config.mjs                # Tailwind CSS v4 PostCSS plugin config
├─ eslint.config.mjs                 # ESLint config using Next core-web-vitals + TypeScript presets
├─ lint-output.txt                   # Older lint output captured from a prior workspace path
├─ missing_styles.css                # Imported/generated style reference from conversion workflow
├─ convert.js                        # Script that converted stitched HTML pages into JSX route files
├─ fix-n-links.js                    # Post-conversion script to patch Narayaneeyam links
├─ fix-n-titles.js                   # Post-conversion script to wrap Narayaneeyam titles with links
├─ fix-quotes.js                     # Post-conversion script to escape problematic quotes
├─ fix-styles.js                     # Post-conversion script to transform inline style strings to JSX objects
├─ public/
│  ├─ file.svg                       # Default scaffold asset
│  ├─ globe.svg                      # Default scaffold asset
│  ├─ next.svg                       # Default scaffold asset
│  ├─ vercel.svg                     # Default scaffold asset
│  └─ window.svg                     # Default scaffold asset
├─ src/
│  ├─ app/
│  │  ├─ favicon.ico                 # App favicon
│  │  ├─ globals.css                 # Global theme tokens, utility classes, and imported conversion CSS
│  │  ├─ layout.tsx                  # Root layout with fonts, metadata, navbar, footer
│  │  ├─ page.tsx                    # Homepage
│  │  ├─ about/
│  │  │  └─ page.tsx                 # About page
│  │  ├─ contact/
│  │  │  └─ page.tsx                 # Contact page with static form
│  │  ├─ join/
│  │  │  └─ page.tsx                 # Join Class page with static form
│  │  └─ library/
│  │     ├─ page.tsx                 # Main shloka library listing
│  │     ├─ vishnu-sahasranamam/
│  │     │  └─ page.tsx              # Vishnu Sahasranamam detail page
│  │     └─ narayaneeyam/
│  │        ├─ page.tsx              # Narayaneeyam overview page
│  │        ├─ all-dasakams/
│  │        │  └─ page.tsx           # Full/extended dasakam listing preview
│  │        └─ [dasakamId]/
│  │           └─ page.tsx           # Individual dasakam detail UI
│  └─ components/
│     ├─ Footer.tsx                  # Shared footer across all routes
│     └─ Navbar.tsx                  # Shared top navigation across all routes
└─ docs/
   ├─ API.md                         # API status reference
   ├─ AUTH.md                        # Auth status reference
   ├─ COMPONENTS.md                  # Reusable component inventory
   ├─ CONTENT-MODEL.md               # Current and proposed content model
   ├─ CONVENTIONS.md                 # Observed coding patterns
   ├─ DATABASE.md                    # Database status reference
   ├─ FEATURES.md                    # Feature inventory by user-facing area
   ├─ FORMS.md                       # Form documentation
   ├─ PAGES.md                       # Route-by-route page reference
   ├─ REMOVAL-LIST.md                # What to delete/refactor/keep when removing unused infrastructure
   ├─ ROADMAP.md                     # Completed/partial/missing work inferred from code
   └─ STORAGE.md                     # Cloudflare R2/storage status reference
```

## Architecture Notes

### Current architecture

- The application is a static App Router site with shared global chrome.
- Nearly all content is hardcoded directly inside route files.
- No server actions, route handlers, or data loading abstractions are present.
- The pages primarily act as visual prototypes with placeholder external imagery.

### Infrastructure verdict

#### Does this project need a database right now?

**No, not for the current implementation.**

The present codebase stores all content directly in JSX. For the simplified public website described in the product brief, a database is unnecessary unless one of the following becomes a requirement:

- non-technical admins need to manage shlokas, class schedules, announcements, or PDFs
- the join form needs submission persistence
- classes, shlokas, or parts change frequently enough that code deployments become burdensome

#### Is Supabase needed?

**No evidence of Supabase exists in this repo.**

Because there is no auth, no dynamic content layer, and no existing Supabase client or schema, Supabase is not currently required.

#### Is Clerk needed?

**No.**

There is no auth in the repository, and the stated project direction explicitly removes sign-in, sign-up, profiles, and accounts.

#### Recommended content management approach

For the simplified public site, the most practical near-term approach is:

1. keep content in structured local files such as JSON or TypeScript modules
2. model shlokas, parts, classes, and announcements centrally
3. render route pages from that content model
4. add R2 only for PDFs and other downloadable study assets

If the client later needs self-service editing, then introduce a lightweight CMS or database-backed admin workflow.

### Why a flat-file content model is a strong fit

- The site is public and read-heavy.
- The current page structure maps cleanly to static generation.
- Most entities are editorial, not transactional.
- Vercel-hosted static content reduces complexity and cost.
- It avoids unnecessary auth, connection pooling, and admin tooling.

### YouTube vs self-hosted video

The current UI repeatedly references recorded classes and video study content, but there is no custom video infrastructure in the code. For this project, YouTube embeds are the sensible default because they avoid:

- storage costs for large video files
- transcoding complexity
- bandwidth concerns
- custom playback implementation

## Environment Variables

No `.env`, `.env.example`, or `process.env` usage exists in the repository.

### Current env inventory

| Variable | Public or Secret | Purpose | Status |
| --- | --- | --- | --- |
| None | — | No environment variables are currently used | Present state |

### Expected future env vars if R2 is added

> ⚠️ Inferred — verify exact names before implementation.

| Variable | Public or Secret | Likely Purpose |
| --- | --- | --- |
| `R2_ACCOUNT_ID` | Secret | Cloudflare account identifier |
| `R2_ACCESS_KEY_ID` | Secret | R2 access key |
| `R2_SECRET_ACCESS_KEY` | Secret | R2 secret key |
| `R2_BUCKET_NAME` | Secret | Primary PDF bucket |
| `R2_PUBLIC_BASE_URL` or `NEXT_PUBLIC_R2_PUBLIC_BASE_URL` | Usually public | Base URL for public file access |

## Development Commands

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
```

## Build and Lint Status

### Verified locally

- `npm run build`: passes
- `npm run lint`: fails only on the root helper scripts using CommonJS `require()`

### Lint caveat

The application source itself now builds, but the conversion scripts are not aligned with the repository ESLint rules because `@typescript-eslint/no-require-imports` is active for plain `.js` files.

## High-Signal Risks

- Navigation references non-existent routes such as `/classes`, `/events`, and `/resources`.
- Forms do not submit anywhere.
- “Video” sections are visual placeholders, not real YouTube embeds.
- “PDF” and “Download” CTAs are placeholders, not real file links.
- Shloka data is duplicated across route files instead of modeled centrally.
- The dynamic route `/library/narayaneeyam/[dasakamId]` does not yet read `params`; it always renders Dasakam 1 copy.
- The codebase still reflects the older `/library` naming instead of the newer desired `/shlokas` information architecture.

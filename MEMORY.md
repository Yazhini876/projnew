# Project Memory

## Project Snapshot

- Project: `STOTRADHWANI`
- Repo path: `D:\Projects\extras\stotradhwani`
- Framework: Next.js App Router on Next.js `16.2.6`
- Language: TypeScript
- Styling: Tailwind CSS v4 with custom theme tokens in [src/app/globals.css](/D:/Projects/extras/stotradhwani/src/app/globals.css)
- Hosting target: Vercel

## Current Product Direction

- This is a fully public devotional learning website.
- There should be no sign-in, sign-up, user accounts, profiles, or dashboards.
- The homepage should stay simple: overview, featured library items, announcements/latest videos later, and footer.
- Core public sections are library/shlokas, classes, about, contact, and join-class flows.

## Confirmed Architecture Decisions

- Keep using Next.js App Router.
- Default local run scripts should favor lower RAM usage over fastest possible bundling:
  - `npm run dev` uses webpack plus a `1536 MB` Node heap cap.
  - `npm run build` uses webpack plus a `2048 MB` Node heap cap.
  - Turbopack remains available only through opt-in `dev:turbo` and `build:turbo` scripts.
- Keep Cloudflare R2 for PDFs and downloadable study assets when file delivery is wired.
- Use YouTube embeds for teaching videos instead of self-hosted media.
- Avoid adding auth unless product scope changes significantly.
- A database is not currently required for the simplified public site.
- Prefer structured local content files over Supabase while the site remains editorial and developer-managed.

## Current Repo Reality

- The repository now has a basic admin dashboard (`/admin`), a Supabase database integration (`src/lib/supabase.ts`), and Cloudflare R2 integration (`src/lib/r2.ts`). Authentication for `/admin` is handled via JWT.
- The `shlokas` table has been flattened and updated in Supabase to serve dynamic content for the library, including video URLs and metadata. Admin can now add shlokas directly via the dashboard.
- The route structure still uses `/library` instead of the newer desired `/shlokas` naming.
- Live routes currently implemented:
  - `/`
  - `/about`
  - `/classes`
  - `/contact`
  - `/join`
  - `/library`
  - `/library/vishnu-sahasranamam`
  - `/library/narayaneeyam`
  - `/library/narayaneeyam/all-dasakams`
  - `/library/narayaneeyam/[dasakamId]`
- Shared content/config now lives in:
  - [src/content/site.ts](/D:/Projects/extras/stotradhwani/src/content/site.ts)
  - [src/content/classes.ts](/D:/Projects/extras/stotradhwani/src/content/classes.ts)
  - [src/content/shlokas.ts](/D:/Projects/extras/stotradhwani/src/content/shlokas.ts)
  - [src/content/narayaneeyam.ts](/D:/Projects/extras/stotradhwani/src/content/narayaneeyam.ts)
- Shared display components added:
  - [src/components/ShlokaCard.tsx](/D:/Projects/extras/stotradhwani/src/components/ShlokaCard.tsx)
  - [src/components/ClassCard.tsx](/D:/Projects/extras/stotradhwani/src/components/ClassCard.tsx)
  - [src/components/MobileMenu.tsx](/D:/Projects/extras/stotradhwani/src/components/MobileMenu.tsx)

## Cleanup Decisions

- Removed one-off conversion helper scripts and leftover scaffold assets that were no longer part of the app.
- Replaced large hardcoded JSX blocks in library and Narayaneeyam pages with shared typed content.
- Added a real `/classes` page and wired navigation/footer links to shared site config.
- Simplified [src/app/globals.css](/D:/Projects/extras/stotradhwani/src/app/globals.css) by removing duplicated converted CSS sections.
- Dynamic Narayaneeyam detail pages now use `generateStaticParams()` and content from `src/content/narayaneeyam.ts`.

## Desired Information Architecture

> Inferred from user guidance; verify before a route rename pass.

- `/`
- `/shlokas`
- `/shlokas/[slug]`
- `/shlokas/[slug]/[part]`
- `/classes`
- `/about`
- `/contact`
- `/join`

## Known Gaps

- Forms still do not submit to a backend; they now have client-side validation and success feedback but no actual email/API delivery.
- Library search/filter UI is still presentational only (inputs disabled, chips non-interactive).
- R2-backed PDF links are not integrated into the frontend UI yet, though the upload backend exists.
- Several library entries still intentionally show `Coming Soon` and do not have detail pages yet.

## Verification Status

- `npm run lint` passes.
- `npm run build` passes.
- Verified again after switching default scripts to webpack with capped Node heap sizes.

## Existing Documentation

- [CLAUDE.md](/D:/Projects/extras/stotradhwani/CLAUDE.md) contains the broader project context and infra verdict.
- The [docs](/D:/Projects/extras/stotradhwani/docs) folder contains structured references for pages, features, forms, conventions, storage, and roadmap.

## Working Rules For Future Sessions

- Consult `MEMORY.md` before making architectural assumptions or continuing prior planning.
- Refresh `MEMORY.md` after major product, routing, infrastructure, or workflow decisions.
- Refresh `MEMORY.md` before ending the conversation or compacting memory.

## Next Best Steps

1. Decide whether to rename `/library` to `/shlokas` now or after content solidifies.
2. Implement real form handling for `/join` and `/contact`.
3. Replace mock media panels with real YouTube embeds.
4. Integrate the newly added R2 logic into the frontend shloka detail pages to download uploaded PDFs/Audio.
5. Expand the content model so more shlokas have dedicated detail pages instead of `Coming Soon`.

## UI/UX Audit Patch Summary

Completed a senior-level UI/UX audit focusing on mobile responsiveness, honest UI, and accessibility.

Key changes:
- Added `MobileMenu` drawer with active route highlighting, aria attributes, and body scroll lock.
- Integrated mobile menu into `Navbar` and tightened mobile header layout.
- Improved `globals.css` with responsive `clamp()` typography, mobile spacing tokens, and `focus-visible` form styles.
- Made homepage hero height responsive; softened dead `WATCH VIDEOS` CTA; removed hover/fake affordances from non-interactive cards and deity categories; added `Coming Soon` badges where appropriate.
- Made library search/filter honest: disabled input, inactive filter chips, explanatory note.
- Rewrote `ShlokaCard` with larger tap target (entire card is a `Link` when `href` exists) and conditional hover states.
- Rewrote `contact` and `join` forms as client components with validation, error states, success banners, and calmer copy.
- Made map placeholder and dead PDF/video buttons visually honest across detail pages.
- Updated `Footer` social icons with `aria-label`s, `min-w-[44px] min-h-[44px]` tap targets, and `focus-visible` rings.
- Added `focus-visible:ring` to quick links and contact links in footer.
- Verified `npm run lint` and `npm run build` pass cleanly.

## Last Updated

- Updated after Supabase/R2 Environment and Type Fixes:
  - Configured `.env.local` using actual Supabase credentials.
  - Hardened client initialization in `src/lib/supabase.ts` and `src/lib/r2.ts` by using a Proxy pattern.
  - Removed insecure fake values/placeholders from admin login and upload routes.
  - Resolved TypeScript type-checking errors on the Narayaneeyam library page.
- Updated after runtime hardening: default `dev` and `build` scripts now cap Node memory and use webpack.
- Updated after Excel seeding pipeline fix:
  - Root cause: YouTube URLs in the Excel file are stored as **hyperlinks** (`.l.Target`), not cell text ("▶ Watch"). Old seed script read cell text and inserted nothing useful.
  - `scripts/seed-supabase.ts` completely rewritten: extracts hyperlinks, uses `fileURLToPath(import.meta.url)` for ESM-safe `__dirname`, resolves `.env.local` relative to project root.
  - `tsconfig.scripts.json` added: Node16 module resolution for scripts (separate from app's bundler config).
  - `package.json`: added `"seed"` script → `tsx --tsconfig tsconfig.scripts.json scripts/seed-supabase.ts`.
  - `supabase-schema.sql`: added explicit `INSERT` RLS policy so anon key can seed without service-role key.
  - **Action required**: Run SQL schema in Supabase dashboard, then `npm run seed`.
- Updated after videos Excel seeding script setup:
  - `scripts/seed.ts` rewritten to match user requirements. It reads `stotradhwani_videos.xlsx` and inserts into the `videos` table.
  - Implemented auto-detection of the header row and fuzzy, case-insensitive, space/hyphen-tolerant header mapping.
  - Extracts YouTube hyperlinks (`cell.l.Target`) and handles missing/invalid values row-by-row.
  - Inserts are executed sequentially row-by-row with try/catch blocks so one failure doesn't halt the pipeline.
  - **Database Note**: The Supabase `videos` table currently lacks `subcategory` and `sub_subcategory` columns. The user must run the provided SQL commands to add these columns and grant privileges before executing the seed script.


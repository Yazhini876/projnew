# Roadmap

## Built and Working

- Next.js App Router application boots and builds successfully
- global layout with shared navbar and footer
- homepage route
- about route
- contact route
- join route
- library route
- Vishnu Sahasranamam detail route
- Narayaneeyam overview route
- Narayaneeyam all-dasakams route
- Narayaneeyam dynamic dasakam route
- global typography and theme token system

## Partial / In Progress

- homepage latest videos section is visual only, not real embedded video
- homepage announcements are hardcoded cards
- library search bar is static
- library filter chips are static
- most library cards do not lead to implemented detail pages
- Vishnu detail page contains mock media/resources, not working files
- Narayaneeyam overview shows only sample cards and placeholder PDF/download buttons
- Narayaneeyam all-dasakams page previews 20 generated cards, not a real 100-item dataset
- Narayaneeyam `[dasakamId]` route does not consume route params
- contact form is static
- join form is static
- newsletter/community capture UIs are static

## Not Started but Required for the Simplified Public Site

Based on the updated product direction in the project brief:

- `/classes` page showing current active batches
- route structure aligned to `/shlokas`, `/shlokas/[slug]`, `/shlokas/[slug]/[part]` if that naming is chosen
- centralized shloka and class content model
- real YouTube embed implementation
- R2-backed PDF links
- announcements data source
- homepage section fed by real content data instead of inline copy
- accessible mobile navigation
- text-size toggle for older student demographic

## Inferred Gaps

> ⚠️ Inferred — verify this against the current client expectation.

- The project brief says the homepage should surface current batches, announcements, and latest YouTube videos, but the repo still uses placeholder media and static event copy.
- The brief says there is no need for auth or profiles; the repo already matches that, but it still has traces of a more complex “approval” style join flow in copy.
- The brief says R2 remains in scope; the repo has no storage integration yet.
- The brief says the site may not need a database; the repo confirms that none is currently necessary.

## Recommended Next Steps

1. Define a centralized content layer for shlokas, shloka parts, classes, and announcements.
2. Build the missing `/classes` page and decide whether `/library` should be renamed to `/shlokas`.
3. Refactor `/library/narayaneeyam/[dasakamId]` to read the route param and render from data.
4. Replace placeholder links and dead CTA buttons with either real destinations or explicit non-clickable UI.
5. Implement real form handling for `/join` and `/contact`.
6. Add Cloudflare R2 integration for PDF assets.
7. Replace mock player artwork with real YouTube embeds.
8. Improve mobile navigation and accessibility features, especially larger-text support.

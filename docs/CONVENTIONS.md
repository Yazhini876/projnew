# Conventions

## Naming Conventions

### Files and folders

- App Router pages use the standard `page.tsx` convention
- Shared components use PascalCase filenames:
  - [`Navbar.tsx`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx)
  - [`Footer.tsx`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx)
- Dynamic route folder uses bracket syntax:
  - [`src/app/library/narayaneeyam/[dasakamId]`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId])

### Components

- Default-exported function components
- Most route components are simply named `Page`

## Import Patterns

Observed order is generally:

1. framework imports
2. font or CSS imports
3. local component imports

Examples:

- [`src/app/layout.tsx`](/D:/Projects/extras/stotradhwani/src/app/layout.tsx)
- page files often import `Link` and `Image` even when not used

## Styling Conventions

### Approach

- Tailwind CSS v4 imported in global CSS
- heavy use of custom theme tokens via `@theme`
- utility classes mixed with custom semantic utility classes

### Token families in `globals.css`

- color tokens
- spacing tokens
- typography font tokens
- typography size/line-height/weight tokens

### Custom semantic classes

- `sacred-glow`
- `hero-gradient`
- `gold-flourish`
- `glass-panel`
- `shloka-text`
- `contact-shadow`
- `tonal-layer`
- `hero-pattern`
- `glass-card`
- `lilac-shadow`
- `glass-effect`

### CSS quality notes

The global stylesheet contains:

- repeated `.material-symbols-outlined` definitions
- repeated utility definitions copied from converted source files
- comments referencing original imported design source names

This suggests the CSS was assembled from multiple stitched exports rather than hand-curated.

## Layout Pattern

- One root layout wraps every page
- Navbar and Footer are globally mounted
- Each route renders its own long-form content sections directly inside the page file

## Data Fetching Pattern

There is no real data fetching pattern yet.

Current state:

- no `fetch()` calls for app data
- no SWR
- no React Query
- no server actions
- no static content module imports
- no `generateStaticParams`

## State Management

No client-side state management library is used.

Current state:

- no Zustand
- no Context usage
- no local React `useState` in current pages
- UI is essentially static markup

## Form Handling Pattern

No handling pattern exists yet.

Current state:

- native form elements only
- no validation library
- no submit handler
- no success/error state

## Error Handling Pattern

No explicit error handling pattern exists yet.

There are:

- no `error.tsx` files
- no loading boundaries
- no try/catch around data operations
- no route handlers returning error payloads

## Routing Conventions

- App Router under `src/app`
- Nested route folders map directly to URL structure
- Dynamic routes use bracket syntax
- No route groups, no private folders, no colocated route-specific component folders yet

## Reuse Pattern

Low reuse at present.

Most markup is page-local, with duplication across:

- cards
- CTA blocks
- forms
- content section headings

## Utility Modules

No shared utility modules exist under `src/lib`, `src/utils`, or similar.

## Observed Prototype/Conversion Patterns

- Many route files still import `Image` from `next/image` but render plain `<img>`
- Many sections contain comments like `Hero Section`, `Footer`, or imported source names
- Root-level helper scripts reveal the pages were converted from exported HTML artifacts

## Recommended Conventions for Future Work

To make future AI-assisted changes safer and faster:

1. move all content into typed data modules
2. extract common section and card components
3. use real `next/image` only when remote domains and image strategy are finalized
4. replace placeholder buttons and `href="#"` links with explicit TODOs or actual routes
5. remove unused imports from page files
6. normalize route naming around the intended public IA (`/shlokas`, `/classes`, etc.)

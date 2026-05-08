# Pages

## Route Inventory

### `/`

- File: [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx)
- Purpose: public landing page introducing the platform
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- hardcoded homepage copy
- hardcoded category names
- hardcoded latest videos
- hardcoded announcements
- hardcoded testimonials

#### Key sections

- hero banner
- four featured cards
- deity categories
- latest videos grid
- announcements panel
- about teaser
- testimonials
- community CTA

#### Mobile considerations

- desktop nav collapses by hiding nav links, but there is no mobile menu replacement
- card grids stack naturally via responsive classes

### `/about`

- File: [`src/app/about/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/about/page.tsx)
- Purpose: explain mission, heritage, founder, and team
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- hardcoded story copy
- hardcoded mission values
- hardcoded founder note
- hardcoded faculty/team entries

### `/contact`

- File: [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx)
- Purpose: provide contact details and accept inquiries
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- static phone, email, and location
- static map placeholder image
- static form markup

#### Important notes

- form posts to `#`, so it does nothing
- no validation, no success state, no anti-spam

### `/join`

- File: [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx)
- Purpose: collect registration interest for classes
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- static form fields
- hardcoded class dropdown options
- static info panel and WhatsApp CTA

#### Important notes

- no submit destination
- wording still reflects an approval workflow that is not implemented

### `/library`

- File: [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx)
- Purpose: primary shloka discovery page
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- hardcoded search/filter UI
- hardcoded shloka cards

#### Key components/patterns

- faux search bar
- filter chips
- shloka card grid
- newsletter signup block

#### Important notes

- only Vishnu Sahasranamam and Narayaneeyam cards have real internal destinations
- other cards still use `href="#"`

### `/library/vishnu-sahasranamam`

- File: [`src/app/library/vishnu-sahasranamam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/vishnu-sahasranamam/page.tsx)
- Purpose: detail page for Vishnu Sahasranamam
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- hardcoded player mockup
- hardcoded stotra description
- hardcoded metadata cards
- hardcoded related shlokas section

#### Important notes

- no real YouTube embed
- no PDF URLs
- live-session CTA does not navigate anywhere meaningful

### `/library/narayaneeyam`

- File: [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx)
- Purpose: landing page for the Narayaneeyam collection
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- hardcoded hero copy
- hardcoded featured dasakam cards
- hardcoded sample PDF/download buttons
- hardcoded study-group newsletter block

#### Important notes

- “Start Reciting” links to `/library/narayaneeyam/1`
- “View PDF” and “Download” actions are placeholders
- only a subset of the 100-dasakam concept is actually represented

### `/library/narayaneeyam/all-dasakams`

- File: [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx)
- Purpose: broader dasakam listing page
- Rendering: static
- Auth required: no
- Build status: compiles and prerenders successfully
- Product status: partial

#### Data used

- generated `Array.from({ length: 20 })` card loop
- inline list of 15 rotating sample titles

#### Important notes

- page claims 20 of 100 chapters, but only preview content exists
- “LOAD ALL DASAKAMS” is a dead button

### `/library/narayaneeyam/[dasakamId]`

- File: [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx)
- Purpose: detail page for a single dasakam
- Rendering: dynamic route
- Auth required: no
- Build status: compiles successfully
- Product status: partial

#### Data used

- fully hardcoded Dasakam 1 content
- static video mockup
- static PDF mockup
- static Sanskrit verse text
- placeholder tools links

#### Important notes

- the route param is not read
- every route instance currently renders the same Dasakam 1 content
- this is the clearest candidate for refactoring into a real data-driven page

## Missing but Clearly Planned Routes

### `/classes`

- Referenced in global nav and footer
- Not implemented
- Matches the simplified product brief

### `/events`

- Referenced in footer only
- Not implemented
- May no longer be needed if scope is reduced

### `/resources`

- Referenced in footer only
- Not implemented
- May overlap with PDF/downloadable study materials

## Desired Route Model from Product Direction

> ⚠️ Inferred — verify before refactoring URLs.

The newer brief suggests the current route system should probably evolve toward:

```text
/
/shlokas
/shlokas/[slug]
/shlokas/[slug]/[part]
/classes
/about
/contact
/join
```

That model is simpler and better aligned with a public content site than the current `/library` naming.

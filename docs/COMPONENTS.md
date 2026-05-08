# Components

## Overview

The component layer is minimal. Only two reusable shared components exist today: a top navigation bar and a footer. All other UI is embedded directly inside page route files.

## Layout Components

### `Navbar`

- File: [`src/components/Navbar.tsx`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx)
- Props: none
- Type: shared site navigation

#### Renders

- brand link to `/`
- desktop nav links to `/`, `/library`, `/classes`, `/about`, `/contact`
- primary CTA link to `/join`

#### Used in

- [`src/app/layout.tsx`](/D:/Projects/extras/stotradhwani/src/app/layout.tsx)

#### Important notes

- `Classes` points to a missing route: [`src/components/Navbar.tsx:25`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx:25)
- Mobile-specific navigation is not implemented; nav is hidden on small screens except for the `Join Class` CTA

### `Footer`

- File: [`src/components/Footer.tsx`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx)
- Props: none
- Type: shared site footer

#### Renders

- site title and tagline
- three social icon links using Material Symbols
- quick links
- contact details
- copyright notice
- privacy/terms placeholders

#### Used in

- [`src/app/layout.tsx`](/D:/Projects/extras/stotradhwani/src/app/layout.tsx)

#### Important notes

- Contains placeholder `href="#"` links for social items and legal links
- Links to missing `/classes`, `/events`, and `/resources` pages:
  - [`src/components/Footer.tsx:26`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:26)
  - [`src/components/Footer.tsx:27`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:27)
  - [`src/components/Footer.tsx:28`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:28)

## Root Shell

### `RootLayout`

- File: [`src/app/layout.tsx`](/D:/Projects/extras/stotradhwani/src/app/layout.tsx)
- Props:

```ts
{
  children: React.ReactNode
}
```

#### Renders

- `<html>` and `<body>`
- Next font variables for Montserrat and Playfair Display
- metadata title and description
- Material Symbols stylesheet via manual `<head>` injection
- global navbar
- page content inside `<main>`
- global footer

#### Important notes

- Uses `next/font/google` correctly for site fonts
- Also manually injects a Google Fonts stylesheet for icon symbols
- Global nav and footer mean every route shares the same shell

## UI Primitives

No standalone primitives such as `Button`, `Card`, `Input`, `Modal`, or `Container` components exist yet.

Instead, the project currently relies on repeated Tailwind utility markup inside each page.

## Feature-Specific Components Embedded in Pages

These are not reusable components yet, but they are recurring UI patterns worth extracting later:

### Homepage patterns in [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx)

- hero section
- featured quick-access cards
- deity category grid
- latest videos card grid
- announcements cards
- testimonials cards
- newsletter/community CTA

### Library patterns in [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx)

- search bar
- category filter chips
- shloka card grid
- newsletter signup strip

### Narayaneeyam patterns

- featured dasakam cards in [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx)
- dasakam grid cards in [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx)
- learning detail layout in [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx)

### Form patterns

- contact form block in [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx)
- join form block in [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx)

## Suggested Extraction Order

If the team starts refactoring the codebase, these components would provide the biggest payoff:

1. `SectionHeading`
2. `PrimaryButton` and `SecondaryButton`
3. `ContentCard` / `ShlokaCard`
4. `AnnouncementCard`
5. `VideoCard`
6. `InputField` / `TextareaField` / `SelectField`
7. `PageHero`
8. `ShlokaPartCard`

## Component Gaps Relative to Product Direction

Based on the newer public-site brief, future reusable components will likely be needed for:

- classes listing cards
- shloka part accordion/list rows
- YouTube embed player
- downloadable PDF panel
- announcements strip
- accessible mobile navigation
- text-size toggle

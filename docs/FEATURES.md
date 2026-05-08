# Features

## Overview

This document inventories user-facing features based on the current codebase, not the future product brief.

## Implemented Feature Areas

### Global shell

- Shared navigation across all routes
- Shared footer across all routes
- Global typography and color system

### Homepage

- Hero marketing section
- Featured quick-access cards
- Deity category showcase
- Latest videos showcase
- Announcements showcase
- About teaser
- Testimonials
- Community CTA

### Shloka library

- Main library listing page
- Detail page for Vishnu Sahasranamam
- Detail flow for Narayaneeyam
- Dynamic dasakam route for Narayaneeyam

### Informational pages

- About page
- Contact page

### Lead capture

- Join Class form UI
- Contact form UI
- Newsletter/community CTA UIs

## Feature Matrix

| Feature | Route | Purpose | Auth | Data Source | Main Files | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Global navigation | All pages | Route discovery and Join CTA | No | Hardcoded links | [`src/components/Navbar.tsx`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx) | Partial |
| Global footer | All pages | Supplemental links and contact summary | No | Hardcoded content | [`src/components/Footer.tsx`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx) | Partial |
| Homepage hero | `/` | Introduce brand and primary CTA | No | Hardcoded copy | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| Featured cards | `/` | Highlight library, videos, events, parayanam | No | Hardcoded copy | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| Deity categories | `/` | Thematic shloka browsing teaser | No | Hardcoded categories | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| Latest videos | `/` | Showcase recorded content | No | Hardcoded titles and thumbnails | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| Announcements | `/` | Show important updates | No | Hardcoded notices | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| Testimonials | `/` | Social proof | No | Hardcoded quotes | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) | Partial |
| About page | `/about` | Explain mission and team | No | Hardcoded content | [`src/app/about/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/about/page.tsx) | Partial |
| Contact details | `/contact` | Provide phone/email/location | No | Hardcoded info | [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx) | Partial |
| Contact form | `/contact` | Capture messages | No | Static form only | [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx) | In progress |
| Join Class form | `/join` | Capture enrollment interest | No | Static form only | [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx) | In progress |
| Library search UI | `/library` | Shloka discovery | No | Static input only | [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx) | In progress |
| Library filters UI | `/library` | Filter discovery | No | Static buttons only | [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx) | In progress |
| Shloka cards | `/library` | Navigate to library items | No | Hardcoded cards | [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx) | Partial |
| Vishnu detail | `/library/vishnu-sahasranamam` | Show video/resources/info | No | Hardcoded content | [`src/app/library/vishnu-sahasranamam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/vishnu-sahasranamam/page.tsx) | In progress |
| Narayaneeyam overview | `/library/narayaneeyam` | Entry point to dasakam study | No | Hardcoded content | [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx) | In progress |
| All dasakams preview | `/library/narayaneeyam/all-dasakams` | Browse many dasakams | No | Local generated array + sample titles | [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx) | In progress |
| Dasakam detail view | `/library/narayaneeyam/[dasakamId]` | Show one dasakam’s learning content | No | Hardcoded Dasakam 1 content | [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx) | In progress |

## Not Implemented Yet

- classes page
- structured shloka parts model
- real YouTube embeds
- real PDF viewing and downloads
- actual newsletter signup
- actual contact submission
- actual join-class submission
- mobile menu
- accessibility font-size toggle from the newer brief

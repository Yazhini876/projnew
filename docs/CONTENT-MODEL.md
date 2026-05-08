# Content Model

## Overview

The current repository does **not** implement a centralized content model. Content is hardcoded directly inside page-level JSX files. This document captures:

1. the effective content entities implied by the current UI
2. where each entity currently lives
3. the recommended normalized model for future work

## Current Source of Truth

| Entity Type | Current Source |
| --- | --- |
| Homepage hero, categories, announcements, testimonials | [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx) |
| About content, founder note, team | [`src/app/about/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/about/page.tsx) |
| Contact details | [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx) |
| Join form field definitions and class options | [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx) |
| Shloka library cards | [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx) |
| Vishnu Sahasranamam detail content | [`src/app/library/vishnu-sahasranamam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/vishnu-sahasranamam/page.tsx) |
| Narayaneeyam overview and featured dasakams | [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx) |
| Narayaneeyam all-dasakams preview | [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx) |
| Narayaneeyam dasakam detail view | [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx) |

## Entity: Shloka

### Purpose

Represents a major devotional work or study track shown in the library.

### Current examples

- Vishnu Sahasranamam
- Narayaneeyam
- Lalitha Sahasranamam
- Shiva Mahimna Stotram
- Ganesha Pancharatnam
- Ashtalakshmi Stotram
- Hanuman Chalisa

### Current effective fields

| Field | Type | Observed? | Notes |
| --- | --- | --- | --- |
| `slug` | string | Yes | Implied by routes such as `/library/vishnu-sahasranamam` |
| `title` | string | Yes | Card and page headings |
| `summary` | string | Yes | Library card and detail description text |
| `coverImageUrl` | string | Yes | External `googleusercontent` image URLs |
| `badge` | string | Sometimes | Examples: `Popular`, `100 Dasakams` |
| `durationLabel` | string | Sometimes | Example: `15 mins` |
| `metaLabel` | string | Sometimes | Example: `1,000 Names`, `Sanskrit/Tamil` |
| `deity` | string | Sometimes | Explicit on Vishnu detail page |
| `language` | string | Sometimes | Explicit on Vishnu detail page |
| `origin` | string | Sometimes | Explicit on Vishnu detail page |
| `hasParts` | boolean | Inferred | Needed for route behavior |
| `partCount` | number | Inferred | Narayaneeyam implies `100` |

### Current storage mode

Static, in-repo, hardcoded JSX.

### Recommended future model

```ts
type Shloka = {
  slug: string
  title: string
  shortTitle?: string
  summary: string
  longDescription?: string
  coverImageUrl?: string
  deity?: string
  language?: string[]
  origin?: string
  tags?: string[]
  difficulty?: "beginner" | "intermediate" | "advanced"
  hasParts: boolean
  partCount?: number
  featured: boolean
  published: boolean
}
```

## Entity: Shloka Part

### Purpose

Represents one learnable sub-unit under a larger shloka or text. In the desired product direction, this is the core entity for `/shlokas/[slug]/[part]`.

### Current equivalent

Only Narayaneeyam dasakams act like a part model right now.

### Current effective fields

| Field | Type | Observed? | Notes |
| --- | --- | --- | --- |
| `parentSlug` | string | Inferred | `narayaneeyam` |
| `partId` | string or number | Yes | Dynamic segment `[dasakamId]` |
| `partNumber` | number | Yes | Visible in card UIs |
| `title` | string | Yes | Example: `Bhagavat-Swarupa` |
| `description` | string | Yes | Featured in overview and detail pages |
| `videoTitle` | string | Yes | Example: `Practice Chanting: Dasakam 1` |
| `videoUrl` | string | No | Not implemented yet |
| `videoDuration` | string | Yes | Mock labels like `12:45` |
| `pdfFileKey` | string | Inferred | UI references `Dasakam_1_Lyrics.pdf` |
| `downloadUrl` | string | No | Placeholder only |
| `audioUrl` | string | No | Placeholder only |
| `translationUrl` | string | No | Placeholder only |
| `isAvailable` | boolean | Inferred | Needed once content completeness varies |

### Current storage mode

Static, split across:

- [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx)
- [`src/app/library/narayaneeyam/all-dasakams/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/all-dasakams/page.tsx)
- [`src/app/library/narayaneeyam/[dasakamId]/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/[dasakamId]/page.tsx)

### Important implementation gap

> ⚠️ Inferred — verify this in runtime behavior.
>
> The dynamic page file does not currently read `params` and renders Dasakam 1 content for every `[dasakamId]` request.

### Recommended future model

```ts
type ShlokaPart = {
  parentSlug: string
  slug: string
  partNumber: number
  title: string
  summary: string
  body?: string
  youtubeVideoId?: string
  youtubeEmbedUrl?: string
  pdfKey?: string
  audioKey?: string
  published: boolean
}
```

## Entity: Class / Batch

### Purpose

Represents live or active classes shown on the future `/classes` page.

### Current implementation status

No dedicated data structure exists. Only fragments of class information appear in homepage announcements, join page copy, and Vishnu detail promo copy.

### Evidence in current UI

- Homepage announcements mention class starts and recurring activities
- Join page says classes are mostly held on weekends via Zoom
- Vishnu page includes a “Live Session” promotional card
- Navigation already links to `/classes`

### Recommended fields

```ts
type ClassBatch = {
  slug: string
  title: string
  summary: string
  description?: string
  shlokaSlugs: string[]
  teacherName?: string
  deliveryMode: "online" | "offline" | "hybrid"
  platform?: string
  scheduleText: string
  timezone?: string
  status: "active" | "upcoming" | "completed"
  startDate?: string
  endDate?: string
  joinLink?: string
}
```

### Recommended storage mode

Static JSON or TypeScript content module unless the client needs self-service editing.

## Entity: Announcement

### Purpose

Supports the homepage “Announcements” section.

### Current examples

- New Batch: Vishnu Sahasranamam
- Hanuman Chalisa Parayanam
- Monthly Spiritual Get-together

### Current effective fields

| Field | Type |
| --- | --- |
| `title` | string |
| `body` | string |
| `icon` | string |
| `variant` | string |
| `dateText` | string |

### Recommended future model

```ts
type Announcement = {
  id: string
  title: string
  body: string
  dateText?: string
  isPinned: boolean
  published: boolean
}
```

## Entity: Testimonial

### Purpose

Supports social proof on the homepage.

### Current effective fields

| Field | Type |
| --- | --- |
| `quote` | string |
| `authorName` | string |
| `location` | string |
| `rating` | number |

### Status

Hardcoded in [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx).

## Entity: Team Member

### Purpose

Supports the About page team/faculty section.

### Current effective fields

| Field | Type |
| --- | --- |
| `name` | string |
| `role` | string |
| `imageUrl` | string |

### Status

Hardcoded in [`src/app/about/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/about/page.tsx).

## Entity: Join Class Submission

### Purpose

Captures prospective student information.

### Current collected fields

| Field | Type | Required in UI? |
| --- | --- | --- |
| `fullName` | string | No validation currently |
| `email` | string | No validation currently |
| `phone` | string | No validation currently |
| `preferredClass` | enum-like string | No validation currently |

### Current destination

None. The form has no submission handler, no server action, and no API route.

### Recommended destination options

1. Email notification for simplest workflow
2. Google Sheets if the client wants low-friction operational tracking
3. Lightweight database table only if reporting or workflow history becomes necessary

## Entity: Contact Submission

### Purpose

Captures general inquiries from the contact form.

### Current collected fields

| Field | Type |
| --- | --- |
| `name` | string |
| `email` | string |
| `subject` | string |
| `message` | string |

### Current destination

None. The form posts to `action="#"`.

## Recommended Central Content Layout

If the team keeps the site database-free, a structure like this would fit the current product direction:

```text
src/content/
├─ shlokas.ts
├─ shloka-parts/
│  ├─ narayaneeyam.ts
│  └─ vishnu-sahasranamam.ts
├─ classes.ts
├─ announcements.ts
├─ testimonials.ts
└─ site.ts
```

Or as JSON:

```text
src/content/
├─ shlokas.json
├─ classes.json
├─ announcements.json
└─ testimonials.json
```

## Verdict

The content model is currently implicit and duplicated. The highest-value structural improvement for future AI-assisted work is to move all editorial data out of JSX into centralized typed content modules before adding backend complexity.

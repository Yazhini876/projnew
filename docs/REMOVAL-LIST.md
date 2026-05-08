# Removal / Refactor List

## Summary

The repository already appears to be free of Clerk and Supabase. There is no auth layer to remove. The higher-value cleanup work is removing prototype leftovers, placeholder links, and conversion artifacts.

## Clerk References

No Clerk references found.

| Item | Action | Reason |
| --- | --- | --- |
| `@clerk/*` packages | KEEP absent | No packages installed |
| middleware auth config | KEEP absent | No middleware exists |
| sign-in / sign-up pages | KEEP absent | No routes exist |
| session/profile/dashboard code | KEEP absent | No code exists |

## Supabase References

No Supabase references found.

| Item | Action | Reason |
| --- | --- | --- |
| `@supabase/*` packages | KEEP absent | No packages installed |
| database client files | KEEP absent | None exist |
| RLS or migrations | KEEP absent | None exist |
| auth tables / profile tables | KEEP absent | No schema exists |

## Auth/UI Concepts to Remove or Reframe

These are not auth features, but some copy implies workflows more complex than the simplified public-site plan.

| File | Action | Reason |
| --- | --- | --- |
| [`src/app/join/page.tsx:78`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx:78) | REFACTOR | “Upon Approval” implies a process not implemented in code |
| [`src/app/join/page.tsx:85`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx:85) | REFACTOR | Confirmation-email copy implies backend behavior that does not exist |

## Prototype / Conversion Cleanup

| File | Action | Reason |
| --- | --- | --- |
| [`convert.js`](/D:/Projects/extras/stotradhwani/convert.js) | KEEP or MOVE | Useful provenance of how pages were generated, but not part of runtime app |
| [`fix-n-links.js`](/D:/Projects/extras/stotradhwani/fix-n-links.js) | KEEP or DELETE after stabilization | One-off patch script |
| [`fix-n-titles.js`](/D:/Projects/extras/stotradhwani/fix-n-titles.js) | KEEP or DELETE after stabilization | One-off patch script |
| [`fix-quotes.js`](/D:/Projects/extras/stotradhwani/fix-quotes.js) | KEEP or DELETE after stabilization | One-off patch script |
| [`fix-styles.js`](/D:/Projects/extras/stotradhwani/fix-styles.js) | KEEP or DELETE after stabilization | One-off patch script |
| [`missing_styles.css`](/D:/Projects/extras/stotradhwani/missing_styles.css) | REVIEW | Appears related to conversion workflow, not imported by app |
| [`lint-output.txt`](/D:/Projects/extras/stotradhwani/lint-output.txt) | DELETE or archive | Snapshot from an older workspace path, not authoritative |

## Route and Link Cleanup

| File | Action | Reason |
| --- | --- | --- |
| [`src/components/Navbar.tsx:25`](/D:/Projects/extras/stotradhwani/src/components/Navbar.tsx:25) | REFACTOR | `/classes` route does not exist yet |
| [`src/components/Footer.tsx:26`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:26) | REFACTOR | `/classes` route missing |
| [`src/components/Footer.tsx:27`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:27) | REFACTOR or DELETE | `/events` route missing |
| [`src/components/Footer.tsx:28`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:28) | REFACTOR or DELETE | `/resources` route missing |
| [`src/components/Footer.tsx:11`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:11) | REFACTOR | Social links are placeholders |
| [`src/components/Footer.tsx:41`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:41) | REFACTOR | Privacy Policy placeholder |
| [`src/components/Footer.tsx:42`](/D:/Projects/extras/stotradhwani/src/components/Footer.tsx:42) | REFACTOR | Terms of Use placeholder |
| [`src/app/library/page.tsx:99`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx:99) | REFACTOR | Lalitha detail card is placeholder |
| [`src/app/library/page.tsx:119`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx:119) | REFACTOR | Shiva detail card is placeholder |
| [`src/app/library/page.tsx:139`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx:139) | REFACTOR | Ganesha detail card is placeholder |
| [`src/app/library/page.tsx:159`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx:159) | REFACTOR | Ashtalakshmi detail card is placeholder |
| [`src/app/library/page.tsx:179`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx:179) | REFACTOR | Hanuman detail card is placeholder |

## Form Plumbing Still Needed

| File | Action | Reason |
| --- | --- | --- |
| [`src/app/contact/page.tsx:73`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx:73) | REFACTOR | `action="#"` placeholder |
| [`src/app/join/page.tsx:25`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx:25) | REFACTOR | No submit destination |

## Verdict

There is no auth/database removal migration to perform in the current repo. The practical cleanup scope is:

1. remove or archive one-off conversion tooling
2. replace placeholder links and dead routes
3. centralize hardcoded content
4. implement real form submissions and storage links only if the product needs them

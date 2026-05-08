# API Status

## Summary

There are **no API routes** and no `route.ts` files in the repository.

## Current App Router Route Handlers

None.

## Server Actions

None observed.

## External Fetch Calls

No runtime data fetching is implemented in page code.

## Implications

- forms cannot submit anywhere
- R2 upload/download orchestration does not exist
- newsletter capture does not exist
- contact workflow does not exist
- join-class workflow does not exist

## Likely Future API Surface

> ⚠️ Inferred — verify before implementation.

If the public-site brief is followed, the first useful endpoints or server actions would likely be:

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/join` | Receive join-class submissions |
| `POST` | `/api/contact` | Receive contact submissions |
| `GET` | `/api/shlokas` | Optional content API if content moves out of route files |
| `GET` | `/api/classes` | Optional classes listing API |
| `GET` | `/api/files/[key]` | Optional proxy/signed URL endpoint for R2 assets |

## Recommendation

Do not add an API layer until there is a concrete need for:

- form handling
- storage integration
- admin editing
- external system integration

For now, server actions or minimal route handlers would be enough when the forms become real.

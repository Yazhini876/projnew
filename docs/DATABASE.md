# Database Status

## Summary

This repository currently has **no database layer**.

There are:

- no SQL files
- no Prisma schema
- no Supabase client
- no migrations
- no ORM dependencies
- no data access utilities
- no environment variables for a database connection

## Schema Overview

No tables exist in the codebase.

## Entity Relationship Status

No implemented database relationships exist.

## Row Level Security (RLS)

Not applicable. No Supabase or Postgres policy files are present.

## Supabase Configuration

Not present.

### Evidence

- `package.json` contains no `@supabase/*` dependencies
- repo-wide text search found no `supabase` references
- no `.env.example` or Supabase connection variables exist

## PgBouncer Notes

Not applicable in the current codebase.

## When a database would become justified

A database would only become worthwhile if one or more of these become requirements:

- staff need to manage shlokas, parts, class schedules, and announcements outside code
- forms need persistent submission records
- multiple editors need concurrent content changes
- uploads need metadata tracking
- advanced search/filtering needs server-side querying

## Recommended Near-Term Alternative

For the simplified public website, use typed static content modules instead of a database:

```ts
export const shlokas = [...]
export const classes = [...]
export const announcements = [...]
```

This keeps the architecture aligned with the current repo and avoids unnecessary operational overhead.

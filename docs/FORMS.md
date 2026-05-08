# Forms

## Overview

The codebase contains two explicit forms and several email/signup-style CTA inputs. None are wired to a backend.

## Join Class Form

- Route: `/join`
- File: [`src/app/join/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/join/page.tsx)
- Form status: UI only

### Fields

| Field | Type | UI Element | Validation in Code |
| --- | --- | --- | --- |
| `name` | string | text input | none |
| `email` | string | email input | none |
| `phone` | string | tel input | none |
| `class` | string | select | none |

### Class options

- `Vishnu Sahasranamam (Beginners)`
- `Lalitha Sahasranamam`
- `Hanuman Chalisa & Sankat Mochan`
- `Basic Sanskrit Pronunciation`

### Submission behavior

- No `action`
- No `onSubmit`
- No server action
- No route handler
- No success or error messaging

### Observed UI messaging

- “Submit Application”
- “Upon Approval” panel
- “you'll receive a confirmation email”

> ⚠️ Inferred — verify this copy against the simplified public-site plan.
>
> The current wording suggests a review/approval workflow, but no such workflow exists in code.

## Contact Form

- Route: `/contact`
- File: [`src/app/contact/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx)
- Form status: UI only

### Fields

| Field | Type | UI Element | Validation in Code |
| --- | --- | --- | --- |
| `name` | string | text input | none |
| `email` | string | email input | none |
| `subject` | string | text input | none |
| `message` | string | textarea | none |

### Submission behavior

- Form uses `action="#"` at [`src/app/contact/page.tsx:73`](/D:/Projects/extras/stotradhwani/src/app/contact/page.tsx:73)
- No submit handler
- No success/error state
- No persistence

## Newsletter / Community Capture Patterns

These look like forms or lead-capture UIs but are not functional:

### Homepage community CTA

- File: [`src/app/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/page.tsx)
- Fields: one email input
- Buttons: `Subscribe`, `JOIN WHATSAPP GROUP`
- Status: static UI only

### Library newsletter CTA

- File: [`src/app/library/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/page.tsx)
- Fields: one email input
- Button: `SUBSCRIBE NOW`
- Status: static UI only

### Narayaneeyam study-group CTA

- File: [`src/app/library/narayaneeyam/page.tsx`](/D:/Projects/extras/stotradhwani/src/app/library/narayaneeyam/page.tsx)
- Fields: one email input
- Button: `Subscribe Now`
- Status: static UI only

## Spam Protection

No spam protection exists.

### Missing protections

- honeypot field
- rate limiting
- CAPTCHA
- bot scoring
- server-side validation

## Recommended Submission Destinations

### Join Class

Best options, from simplest to most complex:

1. email notification
2. Google Sheets
3. database table if operational tracking becomes important

### Contact Form

Best options:

1. email notification
2. simple route handler forwarding to an email service
3. database only if inquiry history matters

## Recommended Validation Rules

### Join Class

- name: required, min length 2
- email: required, valid email
- phone: optional unless business process requires it
- preferred class: required

### Contact

- name: required
- email: required, valid email
- subject: required
- message: required, min length threshold

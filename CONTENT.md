# Content inventory and handover

Source: ramakrishnapublicschool.com (pages, public content API and public disclosure), collected 7 December 2026.

## Pages

| Section              | Routes                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Home                 | `/`                                                                                                                                |
| Campus               | `/about-campus` `/our-founder` `/chairpersons-message` `/directors-message` `/principals-message` `/our-faculty` `/school-tour`    |
| Admission            | `/admission-process` `/fee-structure` `/prospectus` `/admission-enquiry` `/admission-instructions` `/admission-form`               |
| Activities           | `/activities/vocational-club` `/activities/sports-club` `/activities/houses` `/activities/subject-enrichment` `/activities/events` |
| Parent Zone          | `/circulars-notices` `/ptms` `/school-timings` `/holiday-calendar` `/transport-information` `/uniform-books`                       |
| Main                 | `/facilities` `/gallery` `/gallery/[event]` `/news-events` `/news-events/[item]`                                                   |
| Also on the old site | `/curriculum` `/co-curricular` `/achievements` `/public-disclosure` `/contact` `/refer-a-friend`                                   |

Old URL redirects are in `public/.htaccess` (Apache hosting).

## Reused from the old site

- About text, vision, mission, houses, clubs, sports, curriculum, co-curricular text
- Director's and Principal's messages, both founders' names and portraits
- Admission process, admission form fields, 2027–28 fee announcement
- Facility descriptions, public disclosure tables, contacts, social links, school video
- 745 gallery photos in 62 events, slider and campus photos, achievement photos, logo
- 17 PDFs: PTM circular, 2 academic documents, 14 disclosure documents

Section headings and short introductory lines are new wording.

## Please confirm with the school

1. **Principal:** the message is by Ms. Shevata Puri, but the public disclosure still names Ms. Kalpana Raghav.
2. **Dance room:** it is in the new facility list, but the public disclosure says "Dance rooms: No".
3. **Elevator, AC rooms, AC buses:** listed as requested; the old site says nothing about them. Same for CCTV inside classrooms specifically (it says the entire campus).
4. **Classes IX–XII:** the gallery filter and curriculum mention senior classes, while enrolment is published only up to Class VIII and the admission form up to Class X.

## Missing, needs client input

- Chairperson's name, photo and message
- Individual faculty profiles
- Founders' biographies
- Class-wise composite fee
- Prospectus PDF
- Student timings, date-wise holiday list, bus routes and charges
- Uniform details and book list
- Which gallery event belongs to which block (add in `lib/gallery.ts`, `albumBlocks`)
- Photos of computer lab, maths lab, dance room, sports, elevator, AC rooms

## Forms and hosting

There is no API or database. Enquiry, fee, contact and referral forms open the visitor's email app (they must press Send). The admission form is printed or saved as PDF.

`next.config.mjs` does not currently set `output: 'export'`, so the build needs a Node host (for example Vercel). For plain Apache hosting such as Hostinger, add that line and upload the `out/` folder. On a Node host the old-URL redirects in `.htaccess` do not apply.

## Editing content

Content is in `lib/` (no CMS). New photos go in `public/images/`, new PDFs in `public/documents/` with an entry in `lib/documents.ts`.

## Commands

`pnpm dev` · `pnpm build` · `pnpm typecheck` · `pnpm format`

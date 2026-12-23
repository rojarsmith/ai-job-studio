# Mercor (work.mercor.com)

AI-training marketplace (expert listings for AI labs). Checked 2026-12-20 through an attached, logged-in Chrome.

## Reading the listings

- The explore page (`/explore`) shows 15 cards a page over about 25 pages. Paging through it is slow; the page's own feed is faster.
- From the explore tab, `fetch('https://aws.api.mercor.com/work/listings-explore-page', {credentials: 'include'})` returns every active listing in one JSON (`{listings: [...]}`, 360 on the day checked). It is read-only and needs no extra header.
- Useful fields per listing: `title`, `listingDomain` (for example "Software Engineering", or null), `rateMin`, `rateMax`, `payRateFrequency` (hourly, yearly, per-task, one-time), `hoursPerWeek`, `commitment`, `eligibleLocation` / `eligibleResidenceLocation` (ISO-3 country lists such as `["USA"]`; null means no limit in the data), `ineligibleLocation`, `remainingSlots`, `postedAt`, `description` (markdown).
- `listingDomain` is null for about a third of the listings, so filter on the title as well.
- A null `eligibleLocation` is not proof that a country is accepted: some descriptions still say "US-based". Read the description of each listing kept.
- `submittedOn` was null for every listing, including one already applied to, so it does not show which listings the account applied to.
- Dead end: `work/candidates`, `work/jobs` and `work/saved-listings` answer 403 to the same plain `fetch`; the page calls them with its own authorization header.

## Listing page and application status (`/jobs/<listingId>`)

- Each listing page has an "Application" panel: "Submitted on <date>" or "N of M steps completed", with each step listed (Resume, Work Authorization, an AI interview such as "General Interview" or "Domain Expert Interview", and role-specific screening forms). This panel, not the explore feed, is where to check whether a listing was already applied to.
- Steps are shared: a résumé upload, the work-authorization form and an interview done for one listing count for every listing that needs the same step, so later applications can be complete with no new input.
- **Profile editing (verified 2026-12-23)**: `/profile` fields save on their own after a change (toast "Work experience updated successfully!"); there is no Save button. Uploading a file to `#resume-upload` parses it again and overwrites profile fields: the current job's end year `Present` was cleared and some titles and project lines were reworded. Dump every field before the upload, compare after it and repair. The year pickers are comboboxes that open only on a real click with the tab in front.
- A step's title can carry limits the listing card does not show (seen: "… (30–40 hrs/week, Remote US)" on a listing whose feed data had no location limit).
- `/jobs/<listingId>` redirects to `/jobs/<listingId>/<slug>`; open it in the same tab with `p.goto` and wait about 4 s before reading.

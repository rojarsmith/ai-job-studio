# Google Careers (www.google.com/about/careers/applications)

Checked 2026-12-20 through an attached, logged-in Chrome (`tab-run`). The Cake note ([cake.md](cake.md)) has the profile and résumé-swap recipe from 2026-11 and 2026-12-09; this note adds what the apply flow and the read-only pages need.

## Reading pages

- `google.com` enforces Trusted Types: `new DOMParser().parseFromString(html)` inside the page throws ("This document requires 'TrustedHTML' assignment"). Strip tags from a fetched HTML string with a regex instead.
- `p.locator('main').innerText()` can hang for 30 s on the apply pages; `p.evaluate(() => document.body.innerText)` does not.
- Job search: `/about/careers/applications/jobs/results?location=Taiwan&sort_by=date&page=<n>`. Each card links `jobs/results/<id>-<slug>` with `aria-label="Learn more about <title>"`; about 20 per page, stop when a page adds no new id.
- A job page (`jobs/results/<id>`) is server-rendered: "Minimum qualifications", "Preferred qualifications", "About the job" and "Responsibilities" come back in the fetched HTML; the level badge (Early / Mid / Advanced / Director+) sits above them.
- The applications dashboard (`/about/careers/applications/dashboard`) renders from `AF_initDataCallback` script data: each application is an array with a uuid, "<title> - <city>", a `[seconds, nanos]` "updated" timestamp and a small number that is the **tab, not the outcome** (1 = Submitted tab, 4 = Draft tab). Whether a submitted application is still open ("Submitted") or closed ("Not proceeding") shows only in the rendered list: read `document.body.innerText` of the dashboard tab after it has loaded. The profile résumé file name and the profile cover letter are in the same script data.
- Google allows only a few applications per rolling 30 days (three, per its hiring FAQ at the time of writing; the page was not found at the paths tried); check the dashboard dates before choosing roles.

## Apply flow (`/apply/<uuid>/form|role|vsi|review`)

- The job page's Apply is `a[aria-label="Apply"]` (an icon link with no text). Clicking it creates a draft at once (listed on the dashboard) and opens the first step that is not complete.
- Steps: Careers profile → Role Information → Voluntary self-identification → Review & apply. The step tabs are `button[role=tab][aria-label="Step <n> - <name>"]`; the DOM keeps hidden copies of earlier steps, so always add `:visible` (or take the last match). The same goes for Next / Back and "Submit profile & continue" (two elements with that name).
- Role Information: preferred location (one option is preselected when the role has one city) and two radio groups, `WorkAuthEligibleQuestion` and `WorkAuthSponsorQuestion`.
- Careers profile → `Edit profile` opens the long profile form inside the flow. The résumé swap and the parse checkbox behave as in cake.md; `Upload résumé` → `My computer` raises a real file chooser, so wait for Playwright's `filechooser` event and `setFiles`. The cover letter is the form's only `textarea` and is shared by later applications. "I hereby certify…" must be ticked before `Submit profile & continue`, which then moves to Role Information.
- Voluntary self-identification can show "Completed" on the stepper while none of its answers are filled in for the new application. Four required questions (gender and disability and military are radios; race is a checkbox group named `2`); each has "I choose not to disclose". **Next stays disabled until "I consent to the processing of my self-identification information…" is ticked**, even when every answer is "I choose not to disclose".
- Review & apply lists everything (résumé file name, profile, cover letter, self-ID status, role answers) and ends with the privacy-policy consent checkbox (not ticked by default; `Apply` stays disabled until it is) and `Apply`. Success lands on the dashboard with the role under Submitted ("Updated 1 second ago"). "You can't change your application for this job after you click Submit." Leave the final consent and `Apply` to the person.

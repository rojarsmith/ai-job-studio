# Vettedlance (vettedlance.com)

Contractor marketplace for AI-lab work (coding evaluation, RL environments). Checked 2026-11-22 through an attached, logged-in Chrome (`tab-run`).

## Apply form (`/jobs/<slug>/apply`)

- Needs an account first (sign-up and ID checks are done by the person). The account name and email prefill the first two fields.
- Fields, in page order: name, email, phone (international format; the page reformats it), country (select), city, CV file (PDF or Word, up to 5 MB), LinkedIn URL (required, or tick "I don't have a LinkedIn"), portfolio or website, highest qualification (select), years of relevant experience (number, required), professional headline, hours per week (number, required), expected rate in USD (optional; "rates are agreed before you work starts"), "Why are you a good fit?" (textarea), and a required consent checkbox ("my details are accurate ... may verify them").
- Labels are not tied to the inputs with `for=`; the field order above is stable. Tag each visible input with a `data-fi` index, find it by its label text, then `fill` / `selectOption` / `setInputFiles` (recipe that worked).
- Choosing the CV file starts an upload at once ("Uploading your file…", button reads "Uploading CV…"); wait about 6 s before reading the form again. It does not submit the application.
- The submit button is "Submit application". Leave the consent checkbox and the submit click to the person.
- After applying: a short English video interview, ID and credential check, a paid coding assessment, then paid projects (paid weekly in USD).

## Before the form can complete

- The dashboard (`/dashboard`) shows "Add your profile photo, Required": every member needs a clear photo of their own face before applying to a role, starting an interview or adding a payout account. Browsing stays open. Add it first, by hand.
- `/dashboard/applications` lists submitted applications ("No applications yet" until one goes through). It is the place to confirm a submit, not the apply page.

## Profile photo upload (worked 2026-11-22)

- `/dashboard/profile#photo` has two image inputs: `input[accept="image/*,.heic,.heif"]` (from files) and one with `capture="user"` (camera). `setInputFiles` on the first opens a "Crop your photo" dialog; click 「Save photo」. The Required badge then disappears.
- Photo rules on the page: a recent photo of the person only, face about 60% of the frame, no filters, cartoons, avatars, stock images or someone else. Identity and credential checks follow later.

## Profile CV (checked 2026-12-20)

- `/dashboard/profile` has a "CV / résumé (optional)" block: "On file: <file name> · Download", a file input (PDF or Word, up to 5 MB) and 「Save CV」. The public profile never shows the CV.
- The file on record is served at `/files/cv/<id>` (the "Download" link). To check which local file is on record without saving anything, fetch it in-page with `credentials: 'include'`, hash it with `crypto.subtle.digest('SHA-256', …)`, and compare the hash and byte size with the local PDFs. The upload keeps the original bytes, so an identical hash means the same file.

## Submitting (worked)

- With the photo saved, fill the form, tick the consent box with `locator('label', { hasText: 'My details are accurate' }).locator('input[type=checkbox]').check()`, wait for any "Uploading your file…" overlay to finish first (it intercepts clicks and makes `check()` time out), click 「Submit application」, and wait about 15 s. The page then shows "Application sent".
- Confirm in `/dashboard/applications`: the role appears as "Interview pending, 3 of 6 steps completed"; the next step is a ~20-minute interview.

## Dead ends

- Clicking "Submit application" without the profile photo: the page showed "Sending your application…" for over a minute and the application never appeared under `/dashboard/applications`. Do not click a second time; open `/dashboard` in another tab to check.

# Braintrust (app.usebraintrust.com)

## Talent registration

Checked 2026-12-20 in an attached Chrome session. Start from [For Talent](https://www.usebraintrust.com/for-talent) and choose **Join the Network**. The talent link redirected from `/auth/sign_up/goals` to `/signup`. The main site also has a separate employer flow.

- Check for an existing signed-in talent tab first. If needed, open a background target using the method in [Wellfound](wellfound.md#applying-from-a-job-page). Keep the target ID in the session only.
- The signup fields `first_name` and `last_name` request legal given and family names. Confirm name order from a reliable source before filling. The professional name on the resume can differ. Use the verified contact email in `email`.
- The password hint specifies at least 10 characters. Leave password creation, review of terms and privacy policy, and account verification to the account holder. Existing members can use **Sign in**. Never log credentials, verification URLs or codes.
- The signup page says profile creation uses a resume. Check the PDF text against the workspace redaction rules before uploading and verify parsed fields after import.

## Resume import and review

- On the talent dashboard, **Complete profile** opens `/complete_profile`. A single PDF up to 10 MB is accepted. Wait through the checking and reading stages. Parsing took over a minute in the observed session.
- Draft counts include unsaved records. Save each section before leaving. The headline limit is 55 characters and the bio limit is 1,000. A generated headline can exceed the limit.
- Edit location via **Edit your name** and select an autocomplete result. Unselected text clears on blur. Suggestions may contain a district or village. Confirm ambiguous matches with the user and check the city displayed after saving.
- Verify role and years independently of the current title. **Review and add** opens the role selector. Save the primary role explicitly. Check imported skills for unrelated dictionary matches. Save at least five skills and star three or four, then use **Save skills**.
- Open each work entry individually, verify months and current employment, and replace title-only summaries with supported accomplishments. The work history form is inline. Scope Save to the row with Cancel to avoid accidentally using the separate phone form.
- The site selector changes the link placeholder. Verify the selected site and full URL, then use **Save link**. Check the saved count after each change.
- **Looks good, start applying** was an anchor that led to `/profile` after review. It did not apply to a job. Recheck the resume filename under `/profile/resume`.

## Profile completion and availability

- A 100% profile can still show **Not available for work**. Check **Set work availability** separately. Confirm the job types, local time window and UTC offset with the user. The AI training interest radio is separate from SMS consent.
- Check Education and Projects on the About tab even after a successful import. Education required a full calendar date to record a graduation year. Confirm missing date details before entry. The add button text can change case after the first save. Project name and description are required. URLs can be added without thumbnails.
- Profile completion and talent approval are separate. In this session the site described screening after the first application. Do not use an application to test profile completion.
- The cover image and avatar use separate file inputs. Target `input[aria-label="Choose avatar image"]`, wait for the preview and use **Crop**. The editing tab can still show initials or Processing after upload. Verify the avatar image on a fresh profile view before retrying.

## Searching for remote contracts

- Check both the role list and **All jobs**. Combine **Work from anywhere** with **Jobs in my location** and select a country from the location picker. Wait for results to settle. Recommendations can include jobs outside the chosen locations, and the displayed total can differ from the filtered results.
- Follow the visible pagination links. In this session, navigating directly to a page URL sometimes reset the list. Verify that the first job changed and deduplicate by job link.
- Open each promising listing. A card can collapse several countries into a single count. Check the location warning on the detail page even for recommended jobs. Read **Location and time zone** at the end of the description. Some regions are preferences only. Check the body for stricter residency rules or conflicting weekly hours, and verify mandatory time zone overlap separately. Freelance contracts can require a full week.
- Confirm application status, payment unit and scope in the full description. A network may advertise an hourly rate and weekly hours while only recruiting for certification and future matching. Report these separately from funded assignments. Keep searches read-only unless the user requests an application.

## Applying from a job detail page

- **Apply** opened a separate proposal form. Check the job title and the selected resume before entering answers. The saved resume can already be selected. Extra attachments and a calendar link were optional.
- Read every client question before choosing a rate and start date. Questions can specify a weekly commitment and duration missing from the listing. Keep the rate in the answer consistent with the selected hourly amount.
- The work authorization and sponsorship questions refer to the job location. Confirm the applicable work country for a cross-border contract. A location preference alone does not establish authorization. Verify personal experience, dates and client-facing examples with the applicant when the resume leaves gaps.
- **Send application** can appear enabled with required answers missing. Check the selected radio buttons, resume and all required responses before sending. Confirm the outcome separately for each job and distinguish a screening invitation from client review.

### Confirming submission

- Leaving the booking calendar blank triggered a confirmation after **Send application**. **Okay** proceeded without a calendar and submitted the proposal. Check the dialog text before confirming.
- The success dialog showed **APPLICATION RECEIVED** while the original form and submit button remained visible. Avoid resubmitting. Follow **View application** to **My work → Applications** and verify the title and proposed rate for each entry. A receipt confirms platform submission only.

## Replacing the resume and editing work history (verified 2026-12-23)

- `/profile/resume`: set the file on `input[aria-label="Choose resume PDF"]`. The page uploads, then checks the file; `Save` appears only after that (about 10 s). Leaving earlier raises a `beforeunload` dialog and nothing is stored.
- On `/profile` each work entry has its own `Edit`, which opens inline with `Save changes`. Replacing the resume did not change the work entries.

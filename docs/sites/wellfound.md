# Wellfound (wellfound.com)

Checked 2026-12-20 on public job pages. [Candidate terms and FAQ](https://wellfound.com/candidates/overview) say profiles and job applications are free. Check any external application portal separately.

## Finding part-time remote work

Search for `site:wellfound.com/jobs "Everywhere" "Remote only" "part-time" "<skill>"`. Open the actual `/jobs/<id>-<slug>` page. Keep candidate-specific filters, job IDs, recruiter details and outcomes in the private workspace.

1. Confirm the page still shows the intended role and **Apply Now**. Several recent search results returned HTTP 410 on a direct GET. Drop confirmed closed roles. Mark login walls, HTTP 403 and timeouts as unverified.
2. Compare **Hires remotely in**, **Remote Work Policy** and **About the job**. An Everywhere listing required US residence in the body. Exclude conflicting residency requirements. Distinguish explicit country eligibility from worldwide eligibility and preferred time zones from mandatory overlap.
3. Check the actual schedule. A Full Time header can coexist with explicit part-time terms in the description. Flag the conflict. A contract alone does not establish part-time hours. Record weekly minimums and daily availability separately.
4. Use the compensation text for the actual engagement. Separate hourly pay, accepted-task equivalents, equity-only work and rates with no stated pay period. Check if the role starts immediately or only when a project matches.
5. Follow public application links before recommending a role. A redirect to a generic talent pool is only a lead. Check for application charges before classifying an external site as free. A live application button does not establish that the employer is still reviewing candidates.

Keep product development, code evaluation and developer support in separate groups. Record the date checked, application URL and unresolved conditions in private notes.

## Editing a candidate profile

Checked 2026-12-20 in an existing signed-in Chrome tab. For background work, attach with `connectCdp` from `browser/launch.mjs` and select the existing Wellfound tab. The current `scripts/tab-run.mjs` calls `bringToFront()`. Avoid that helper when the user needs to keep focus. Use the existing tab's profile links and wait for the target field to render after navigation. An empty section during loading does not mean the profile is blank.

| Profile section | Path | Fields and checks |
| --- | --- | --- |
| Profile | `/profile/edit` | `[name=bio]` allows 160 characters, `[name=whatIveBuilt]` allows 1,000. Imported text can exceed the limit and show a negative count. Social fields include `githubUrl`, `linkedinUrl` and `onlineBioUrl`. |
| Culture | `/profile/edit/culture` | `[name=criteria]` allows 300 characters and appears as Looking for in Overview. Preserve unrelated culture answers. |
| Preferences | `/profile/edit/preferences` | Job type, willingness to work remotely and remote preference are separate. A checked remote box can still leave the preference unset. Click on placeholder text alone may do nothing. Focus the input whose ID ends in `remotePreference-input`, use ArrowDown and choose the exact displayed option. |
| Resume / CV | `/profile/edit/resume` | Check the existing filename before uploading. The page accepts DOC, DOCX, PDF and TXT. |
| Overview | `/profile/edit/overview` | Check the recruiter preview for Looking for, Achievements, skills and remote status. Verify job type in Preferences. Get the public URL from View public profile. |

Each section has its own form. Fill the visible input, blur, and use Save in the same form if offered. Reopen the section and compare persisted values. A changed counter alone does not confirm a save. Social links in Overview can use icons and internal redirects. Verify the actual URL in the edit field. Keep individual profile URLs, salaries, contact details and application history in the private workspace.

Checked 2026-12-23: work entries on `/profile/edit` show shortened text ("Read more"). Each has an `Edit` link that opens an inline form with `[name=title]`, `[name=description]` and `Save`. A resume upload saves at once ("Your resume has been updated!"), then the site reads it and only offers additions; it does not overwrite the profile.

## Applying from a job page

Checked 2026-12-20 with a signed-in account. Use the specific role URL and check the employer and title against the requested role. Check [Applied](https://wellfound.com/jobs/applications) for an existing entry before sending.

- For background use, CDP `Target.createTarget` with `background: true` leaves the active tab alone. Track each new target ID. Avoid activating the tab or using OS input.
- Both **Apply** and **Apply now** can open the same form. Clicking both can stack duplicate dialogs. In a hidden tab, `[role="dialog"][aria-modal="true"]` may exist with no children while rendering waits. Check the dialog count before retrying. Temporarily enabling CDP `Emulation.setFocusEmulationEnabled` on the job target allowed rendering without foregrounding Chrome. Disable it in a finally block.
- Require one populated application dialog for the intended role. Verify the location and job type there. Match questions by prompt and scope each textarea to that dialog. Field names contained a variable question ID. The forms checked referred to the profile and offered no separate file picker. Verify the profile and resume in advance.
- Application-specific prompts can appear above the question even when **Send application** is enabled. If the location is too broad, use the autocomplete inside the dialog. A region and a city can have similar names. Select the city that matches the verified profile, wait for the warning to clear, and re-query the form before filling the answer. This may also update the primary profile location.
- A role mismatch advisory can be addressed with relevant hands-on examples in the note. Leave the primary role alone unless a change is requested. If the job type conflicts with the description, state the arrangement the candidate is applying for and ask the employer to clarify required overlap.
- With submission authorized, read back the exact answers and click **Send application** once. An optional video prompt may follow. **Maybe later** skips recording. A navigation link named Applied is present even before applying.
- Open `/jobs/applications` and match both the company and role. **Scheduled** with an **Undo** countdown (about five minutes here) means the submission is queued. Let the countdown expire and reload to verify the resulting status. Both tested entries changed to **Pending** with a recent timestamp. This confirms submission only. Never resubmit on the basis of a delayed page update.

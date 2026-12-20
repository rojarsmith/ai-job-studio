# Upwork (upwork.com)

Checked 2026-12-20 in the five-step profile setup. Use the existing signed-in tab. A page transition can invalidate the browser execution context. Check the new page and completion state before retrying a submission.

## Manual profile setup

- Under `/nx/create-profile/glidepath/`, choose **Fill out manually** and continue. Select a category and specialties before searching for skills. The skills picker accepts 3–15 tags. Check the visible tag count after selecting each exact match.
- In work history and education, clicking a placeholder search input activates a different input (`input.air3-typeahead-input-main`). Re-query it within the same record by its label after the click. Multiple active inputs can coexist and new records appear first. Text displayed in the placeholder can fail validation on Next.
- Choose degrees and fields from the offered options. Match case-insensitively and verify the resulting value. Check city autocomplete separately from free-text employment cities.
- The profile photo dialog uses `input[name=imageUpload]`. Check the crop and wait for **Attach photo** to finish saving. Keep contact details, address and date of birth in the private step only.
- The final questionnaire reveals one question at a time. Freelance experience and professional experience are separate. Confirm public submission with the user and verify the landing page.

## Cost check

Free profile creation does not establish free bidding. Check account setup and [Connects requirements](https://support.upwork.com/hc/en-us/articles/211062898). Some accounts require a qualifying purchase even for [invited proposals](https://support.upwork.com/hc/en-us/articles/211063018). Separate [direct offers](https://support.upwork.com/hc/en-us/articles/30113729524499) from marketplace proposals. Keep purchase-gated applications out of a free-only shortlist.

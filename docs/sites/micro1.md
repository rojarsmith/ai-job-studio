# micro1 (jobs.micro1.ai, talent.micro1.ai)

AI-training data lab hiring domain experts as contractors (coding evaluation, RL environments). Checked 2026-12-20 through an attached, logged-in Chrome (`tab-run`).

## Job post and screening form (`jobs.micro1.ai/post/<uuid>`)

- The job text and the "Answer a few questions to complete your application" form are on the same page; it has `Back` and `Submit`. With a signed-in account no résumé upload or contact fields were asked on this page.
- The questions are numbered labels `Q1.`, `Q2.` … Each input sits right after its label: `label:has-text("Q4.") + div input` finds it (recipe that worked). Text answers are single-line `<input type=text>`, not textareas; long answers are accepted.
- Yes/No questions are radio pairs with ids `<question-uuid>_yes` / `<question-uuid>_no`; click `label[for="<id>"]`.
- The hourly-rate question is `<input type=number>` and can come prefilled from the account; read it before changing anything.
- Choice questions are react-select comboboxes (`#react-select-N-input`). Click the input, type part of the option text, press Enter, then Escape. Options are `[id^="react-select-N-option"]`; read them with `allInnerTexts()` after clicking.
  - An option whose text contains commas shows as several chips after it is chosen (the text is split at each comma). That is how the page renders it; choosing it again or removing chips is not needed.
  - The "tools you have experience with" list on a coding role was simulation and EDA software (Gmsh, OpenFOAM, LAMMPS, Yosys, Verilator, KiCAD …) with an `Other` entry.
- `Submit` posts to `prod-api.micro1.ai/api/v1/job/portal`, shows `/post/processing` ("Processing your application…") for some seconds, then `/post/success`.

## Reading a job post without the browser

- `jobs.micro1.ai/post/<uuid>` is server-rendered: a plain HTTP GET returns the full description inside the page's script data (`"description":"…"`, HTML with escaped quotes), plus `ideal_hourly_rate.max`. The "Location:" line of the description carries country limits (for example "Remote, Based in United States or Canada").
- The talent dashboard (`talent.micro1.ai/jobs`) lists cards whose Apply links are `jobs.micro1.ai/post/<uuid>`; cards already applied to read "Applied".

## After applying

- The success page asks for an AI interview: voice with camera, microphone and screen sharing, "up to 9 minutes" on the role seen, with a last date about 48 hours after submitting. The same link is emailed. The person takes it; the tools do not.

## Profile page (verified 2026-12-23)

- `/profile` on `talent.micro1.ai`: `[aria-label="Edit about section"]` opens a Quill editor (`contenteditable`, not a textarea) with `Save changes`; `[aria-label="Edit resume"]` opens a dialog with one PDF input (up to 5 MB) and `Save`.
- The site keeps its own file name for the resume whatever the upload is called. Confirm a replacement by the "Last updated" time. The About text and education stayed as they were after an upload.

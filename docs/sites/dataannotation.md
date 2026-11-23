# DataAnnotation (app.dataannotation.tech)

Worker-facing site for AI-training contract work. Some third-party articles say it shares a system with the Surge AI worker app (`app.surgehq.ai`); that is unverified. Checked 2026-11-22 through an attached, logged-in Chrome (`tab-run`).

## After the starter assessment

- `/workers/starter_assessment_complete`: steps Assessment, We review, Start working. Nothing to do until an email arrives (check spam). Projects (`/workers/projects`) stays empty until accepted.
- Optional while waiting: PayPal email (payment data, leave to the person) and skills.

## Profile (`/me`)

- About you (textarea `user[skills_and_background]`), LinkedIn URL, languages (written and spoken proficiency selects per language, both optional-looking but worth setting), skills, licenses, availability (`user[hours_available]` select), account, contact, notifications, security. One 「Save changes」 button at the bottom saves the whole page; after saving, reload to confirm.
- Skills: existing ones show as fixed rows; 「+ Add another skill」 appends a `select[name*=user_skills_attributes][name$=[skill_id]]` with about 200 options labelled `Category > Item` (for example `Software Engineering > TypeScript`, `Artificial Intelligence & Machine Learning > Machine Learning`). Pick with `selectOption({ label })`; after each pick click the add link again, because the last select must be empty before the next one is added. The page's own skill count does not change until Save.

## Dead ends

- `/swe/apply` on surgehq.ai and `app.surgehq.ai/users/sign_in` lead to a worker app that said "No open opportunities ... for your account through this application"; entry to Surge work is reportedly invite-based. Use DataAnnotation instead.

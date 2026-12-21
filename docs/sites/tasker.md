# 出任務 Tasker (tasker.com.tw)

Taiwanese freelance marketplace: clients post cases with a budget in TWD, experts send proposals.

- Auth: the case list is public; a case detail page shows only the summary and "登入後即可完整查看" without a login. Proposing needs a completed expert profile (status, identity, nickname, title, bio, avatar).
- URLs: list `/cases/top`, keyword search `/cases/top?keyword=<text>`, case `/cases/TK<id>`. Help: how to propose `/help/article/110`, expert profile `/help/article/34`, plans `/pricing`.
- Data model (list card): company badge `企業` for business clients, title `span.line-clamp-1`, posted date or "N小時" `p.text-tertiary`, budget `p.text-emphasis`, place `p.text-primary.f-body-xs` (`可遠端` or a city), summary `p.case-content`, flags `p.f-caption1` (需開立發票, 長期合作, 急件, 接受 AI 協作), category tags `li`, "N人提案中", and a point figure next to a coin icon.
- Limits and cost (checked 2026-12-21 on `/pricing`): the free plan allows 1 general proposal and 1 reply to a client enquiry a month; monthly, quarterly and yearly subscriptions give unlimited proposals and come with T Points. A sent proposal cannot be edited or sent again. The point figure on each card (120 to 6,000, rising with budget) is not explained on the help pages; it is probably the T Points price of a priority proposal (搶先提案). Treat any proposal beyond the free one as a purchase.
- Recipes:
  - The list is server-rendered (Nuxt), so `fetch` plus `DOMParser` reads it without clicking. The header shows "最新 N 筆" for the search.
  - Paging is cumulative: `&page=N` returns the first 15×N cards, so one fetch with `page=ceil(N/15)` gets a whole search. Scrolling the live page does the same and rewrites the URL to `&page=2`.
  - The keyword search matches titles and text loosely: `C++` returned 600+ cases (it matches far more than C++), and `LINE Bot` matched every case mentioning LINE. Use specific terms for the skill you look for and filter by the card's category tags (軟體程式設計, 韌體開發設計, 硬體程式設計, 後端開發, 全端系統開發, AI 系統開發, 資訊系統整合建置, IOT物聯網設計).
  - Old cases (months back) stay in the list; read the posted date before spending a proposal.
- Dead ends: there is no separate category filter on the case list; `/expert/<category>` and `/services/<category>` list experts and service packages, not cases.
- Verified: 2026-12-21, read-only, not logged in.

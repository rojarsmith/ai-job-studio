# 电鸭 / Eleduck (eleduck.com)

Chinese remote-work community. Postings are community posts, not an ATS: there is no apply form. Checked 2026-11-21 through an attached, logged-in Chrome (`tab-run`).

## Jobs list

- `https://eleduck.com/jobs-channel` is the 机会 board; it renders client-side, so a plain fetch returns only the page shell. Read it from an attached browser.
- Filters are text labels in groups (招聘类型, 工作方式 全职远程 / 线上兼职, 城市 incl. 海外, 职业 incl. 开发 and AI工程师, 领域). Clicking a label updates the list and the URL (`?tags=...`). A script finds the leaf element whose text equals the label and whose ancestor row starts with the group name, then clicks it.
- Post links look like `/posts/<6 chars>`. Strip the page's fixed links (发布规则, 社区规则, 关于电鸭, 人才推荐, 关于我们) when collecting.
- Each post has fields at the bottom: 招聘类型 (企业直招, 外包零活, 员工内推, 组队合伙, 猎头中介), 职业, 工作方式, 城市, 领域.

## Applying

- The button is 「申请该职位」 and shows `需消耗电量 5`. 电量 is the site's credit; the account page (`/profile/info`) shows the balance and a 充电 link. A new account may start with fewer than 5 points, which is less than one application. How to earn or buy more was not explored.
- Users can also comment under a post; many authors answer with "get the contact details and write to me". Comments are public.
- Menu (click the username): 个人主页, 我的消息, 我的简历 (`talent.eleduck.com/me/profile`), 我的申请 (`/applications/jobs_channel`, tabs 智能招聘岗位 / 专人服务岗位), 招聘管理.
- The posting page carries a warning about QQ/Telegram/headhunter high-pay offers and interview scams; the board also marks reported posts in the title (e.g. 用户举报，涉面试诈骗). Skip those.

## Dead ends

- `page.goto('https://talent.eleduck.com/me/profile')` through `tab-run` timed out at 30 s; open it by hand or give `goto` a shorter timeout and a fallback.
- A plain `fetch` / `web_fetch` of `/categories/5` returns the shell with no posts.
- Pay is mostly in RMB per month and well below USD contract rates; several posts are one-off projects, on-site, or ask for work that is ethically doubtful (game cheats, anti-cheat bypass). Read each post before spending 电量.

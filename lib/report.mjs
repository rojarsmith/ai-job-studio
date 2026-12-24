// reports/NNN-company-title.md : one file per job. YAML frontmatter is the machine-readable part.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { P } from './paths.mjs';
import { payFront, withAnnual } from './salary.mjs';

const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
export const slug = (s, max = 40) => String(s ?? '').normalize('NFKC')
  .replace(/[（(].*?[)）]/g, ' ').replace(/\*\*.*?\*\*/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, max).replace(/-+$/g, '') || 'x';

export function listReports(dir = P.reports) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^\d{3,}-.*\.md$/.test(f)).sort();
}
export function nextId(dir = P.reports) {
  const ids = listReports(dir).map((f) => parseInt(f, 10)).filter(Number.isFinite);
  return String((ids.length ? Math.max(...ids) : 0) + 1).padStart(3, '0');
}
/** Report file name → its id. Ids pass 999, so never cut the name at three characters. */
export const reportId = (file) => String(file ?? '').match(/^\d{3,}(?=-)/)?.[0] ?? '';
export function parseReport(text) {
  const m = text.match(FM_RE);
  if (!m) return { front: {}, body: text };
  return { front: yaml.load(m[1]) ?? {}, body: m[2] };
}
export function readReport(file, dir = P.reports) {
  return parseReport(fs.readFileSync(path.join(dir, file), 'utf8'));
}
export function writeReport(file, { front, body }, dir = P.reports) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, file), `---\n${yaml.dump(front, { lineWidth: 120, noRefs: true })}---\n${body.replace(/^\n+/, '')}`);
}

export function buildReport(id, job, { found, pay = null }) {
  const front = {
    id, url: job.url, company: job.company, title: job.title, source: job.source, found,
    location: job.location ?? '', salary: job.salary ?? '', pay, posted: job.posted ?? '',
    score: null, action: null,
    scores: { skills: null, seniority: null, location: null, compensation: null, red_flags: null },
    deal_breaker: null, scored_at: null, scored_by: null,
  };
  const meta = job.meta && Object.keys(job.meta).length
    ? '\n## Meta\n\n' + Object.entries(job.meta).map(([k, v]) => `- ${k}: ${typeof v === 'string' ? v.replace(/\n+/g, ' ') : JSON.stringify(v)}`).join('\n') + '\n'
    : '';
  const body = `# ${job.company} — ${job.title}

${job.url}

## Score

(filled by modes/score.md: one line per dimension with evidence, then overall and action)

## Gaps

(S3 reviewer writes keywords that cv.md cannot support)

## Job description

${job.description || '(empty)'}
${job.requirements ? `\n## Requirements\n\n${job.requirements}\n` : ''}${meta}
## Materials

(S3)
`;
  return { front, body };
}

/** Text of one "## Heading" section of a report body, or ''. */
export const section = (body, heading) => String(body ?? '').split(new RegExp(`^## ${heading}\\s*$`, 'm'))[1]?.split(/^## /m)[0]?.trim() ?? '';

/** The report's pay block: the stored `pay` (as parsed) re-annualised with the current settings, so fx and months changes apply
 *  at once; else parsed now from the salary field and the job text. recompute re-parses even when `pay` is stored. */
export function reportPay({ front, body }, opts, { recompute = false } = {}) {
  if (front.pay && !recompute) return withAnnual(front.pay, opts);
  return payFront({ salary: front.salary, source: front.source, location: front.location,
    description: section(body, 'Job description'), requirements: section(body, 'Requirements') }, opts);
}

/** Replace the body's "## <heading>" section with text, or insert it before "## <before>" (else append). Idempotent. */
export function setSection(body, heading, text, { before = 'Score' } = {}) {
  const lines = String(body ?? '').split('\n');
  const isHead = (l, h) => l.trim() === `## ${h}`;
  const block = [`## ${heading}`, '', ...String(text).trim().split('\n'), ''];
  const from = lines.findIndex((l) => isHead(l, heading));
  if (from >= 0) {
    let to = lines.findIndex((l, i) => i > from && l.startsWith('## '));
    if (to < 0) to = lines.length;
    lines.splice(from, to - from, ...block);
  } else {
    const at = lines.findIndex((l) => isHead(l, before));
    if (at >= 0) lines.splice(at, 0, ...block);
    else lines.push('', ...block);
  }
  return lines.join('\n');
}

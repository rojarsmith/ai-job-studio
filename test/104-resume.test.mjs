// Choosing the online resume in the 104 apply window, against a local copy of its structure. Skips when no Chrome is resolvable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { choose_resume } from '../adapters/104.mjs';

let chrome = null;
try { chrome = (await import('../browser/launch.mjs')).resolveChrome(); } catch { chrome = null; }

test('104: the named online resume is chosen; a missing, unknown or unapplied choice stops', { skip: !chrome && 'no Chrome configured' }, async () => {
  const { chromium } = await import('patchright');
  const url = 'file:///' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', '104-apply.html').replace(/\\/g, '/');
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url);
    assert.equal(await choose_resume(page, 'Resume A'), 'Resume A');
    assert.equal(await page.locator('.text-region').innerText(), 'Resume A');
    assert.equal(await choose_resume(page, 'Resume A'), 'Resume A', 'already chosen: no change');
    assert.equal(await choose_resume(page, 'Resume A 2'), 'Resume A 2', 'a longer name with the same start');
    await assert.rejects(choose_resume(page), /3 online resumes \(Resume B \| Resume A \| Resume A 2\)/);
    await assert.rejects(choose_resume(page, 'Resume C'), /no online resume named "Resume C"/);
    await page.goto(url + '?stuck');   // the page ignores the click
    await assert.rejects(choose_resume(page, 'Resume A'), /still shows/);
    await page.goto(url);
    await page.evaluate(() => { [...document.querySelectorAll('.multiselect__element')].slice(1).forEach((e) => e.remove()); });
    assert.equal(await choose_resume(page), 'Resume B', 'a single resume needs no name');
  } finally { await browser.close(); }
});

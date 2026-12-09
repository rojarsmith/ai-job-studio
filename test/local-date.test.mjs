import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localDate, today } from '../lib/config.mjs';

test('localDate formats the local calendar day, not the UTC one', () => {
  const d = new Date(2026, 10, 16, 0, 23); // 00:23 local on 16 Nov
  assert.equal(localDate(d), '2026-11-16');
  assert.equal(localDate(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.match(today(), /^\d{4}-\d{2}-\d{2}$/);
});

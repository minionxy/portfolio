import test from 'node:test';
import assert from 'node:assert/strict';
import { activityDays, emailDraft, validateContact } from '../src/utils.js';

test('contact validation rejects blank names, malformed email, and short messages', () => {
  assert.deepEqual(Object.keys(validateContact({ name: '  ', email: 'not-an-email', message: 'Hi' })), ['name', 'email', 'message']);
  assert.deepEqual(validateContact({ name: 'Recruiter', email: 'hello@example.org', message: 'I would like to discuss an opportunity.' }), {});
});

test('email drafts preserve special characters without changing URL parameters', () => {
  const draft = emailDraft({ name: 'A & B', email: 'a@example.org', message: 'Hello? This has & and # characters.' }, 'owner@example.org');
  const url = new URL(draft);
  assert.equal(url.pathname, 'owner@example.org');
  assert.equal(url.searchParams.get('subject'), 'Portfolio enquiry from A & B');
  assert.match(url.searchParams.get('body'), /Hello\? This has & and # characters\./);
  assert.equal([...url.searchParams.keys()].length, 2);
});

test('public activity includes all 30 UTC days and excludes events outside the window', () => {
  const days = activityDays([{ created_at: '2026-12-11T10:00:00Z' }, { created_at: '2026-12-11T11:00:00Z' }, { created_at: '2026-11-12T12:00:00Z' }, { created_at: '2026-11-11T12:00:00Z' }, {}], new Date('2026-12-11T23:00:00Z'));
  assert.equal(days.length, 30);
  assert.equal(days[0].date, '2026-11-12');
  assert.equal(days[0].count, 1);
  assert.equal(days[29].count, 2);
  assert.equal(days.reduce((sum, day) => sum + day.count, 0), 3);
});

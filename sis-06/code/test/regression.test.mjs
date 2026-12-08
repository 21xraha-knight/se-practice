// Regression tests for the review findings of report.md section 6. Each test has its own store.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENTS } from '../src/events.js';
import { createStore, reserve } from '../src/logic.js';

const fresh = () => createStore(EVENTS);

test('finding 1: S100 then s100 on the same event is a duplicate', () => {
  const s = fresh();
  assert.equal(reserve(s, { eventId: 'E1', studentId: 'S100', seats: '1' }).reason, 'accepted');
  const r = reserve(s, { eventId: 'E1', studentId: 's100', seats: '1' });
  assert.equal(r.reason, 'duplicate');
  assert.equal(s.remaining.E1, 9);
});

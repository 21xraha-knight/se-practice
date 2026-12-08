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

test('finding 2: seats must be digits only, 1 to 4', () => {
  for (const seats of [' 2 ', '1e0', '0x2', '+2', '2.0', '2\n', '02', '5', '-1', '']) {
    const s = fresh();
    const r = reserve(s, { eventId: 'E1', studentId: 'ABC', seats });
    assert.equal(r.reason, 'invalid_seats', JSON.stringify(seats));
    assert.equal(s.reservations.length, 0);
  }
  for (const seats of ['1', '2', '3', '4']) {
    assert.equal(reserve(fresh(), { eventId: 'E1', studentId: 'ABC', seats }).reason, 'accepted');
  }
});

test('finding 3: inherited property names are not events', () => {
  for (const eventId of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'E9', '']) {
    const s = fresh();
    const r = reserve(s, { eventId, studentId: 'ABC', seats: '1' });
    assert.equal(r.reason, 'invalid_event', eventId);
    assert.equal(s.reservations.length, 0);
    assert.deepEqual(s.remaining, { E1: 10, E2: 4, E3: 3 });
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENTS } from '../src/events.js';
import { createStore, reserve } from '../src/logic.js';
import { messageFor } from '../src/view.js';

// One shared store, cases in the order of report.md section 5.
const store = createStore(EVENTS);
const run = (eventId, studentId, seats) => {
  const r = reserve(store, { eventId, studentId, seats });
  return { ...r, message: messageFor(r) };
};

test('T1 normal: 2 seats on E1', () => {
  const r = run('E1', 'S100', '2');
  assert.equal(r.accepted, true);
  assert.equal(r.message, 'Reserved 2 seats. 8 left.');
  assert.equal(r.remaining, 8);
});
test('T2 boundary: 4 seats fill E2 exactly', () => {
  const r = run('E2', 'S200', '4');
  assert.equal(r.reason, 'accepted');
  assert.equal(r.message, 'Reserved 4 seats. 0 left.');
  assert.equal(r.remaining, 0);
});
test('T3 boundary: 0 seats is rejected', () => {
  const r = run('E1', 'S101', '0');
  assert.equal(r.reason, 'invalid_seats');
  assert.equal(r.message, 'Choose 1 to 4 seats.');
  assert.equal(r.remaining, 8);
});
test('T4 invalid: seats "abc"', () => {
  const r = run('E1', 'S102', 'abc');
  assert.equal(r.reason, 'invalid_seats');
  assert.equal(r.remaining, 8);
});
test('T5 invalid: empty student ID', () => {
  const r = run('E1', '', '2');
  assert.equal(r.reason, 'invalid_student');
  assert.equal(r.message, 'Student ID must be 3 to 12 letters or digits.');
  assert.equal(r.remaining, 8);
});
test('T6 repeated: the T1 request again', () => {
  const r = run('E1', 'S100', '2');
  assert.equal(r.reason, 'duplicate');
  assert.equal(r.message, 'You already have a reservation for this event.');
  assert.equal(r.remaining, 8);
});
test('T7 error: 4 seats on the 3-seat event', () => {
  const r = run('E3', 'S300', '4');
  assert.equal(r.reason, 'full');
  assert.equal(r.message, 'Only 3 seats left for this event.');
  assert.equal(r.remaining, 3);
});
test('T8 invalid: script tag as student ID', () => {
  const r = run('E1', '<script>alert(1)</script>', '2');
  assert.equal(r.reason, 'invalid_student');
  assert.equal(r.remaining, 8);
});

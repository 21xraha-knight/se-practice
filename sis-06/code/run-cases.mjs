// Runs the eight cases of report.md section 5 against the real logic and prints what happened.
import { EVENTS } from './src/events.js';
import { createStore, reserve } from './src/logic.js';
import { messageFor } from './src/view.js';

export const CASES = [
  ['T1', { eventId: 'E1', studentId: 'S100', seats: '2' }],
  ['T2', { eventId: 'E2', studentId: 'S200', seats: '4' }],
  ['T3', { eventId: 'E1', studentId: 'S101', seats: '0' }],
  ['T4', { eventId: 'E1', studentId: 'S102', seats: 'abc' }],
  ['T5', { eventId: 'E1', studentId: '', seats: '2' }],
  ['T6', { eventId: 'E1', studentId: 'S100', seats: '2' }],
  ['T7', { eventId: 'E3', studentId: 'S300', seats: '4' }],
  ['T8', { eventId: 'E1', studentId: '<script>alert(1)</script>', seats: '2' }],
];

const store = createStore(EVENTS);
for (const [id, input] of CASES) {
  const r = reserve(store, input);
  console.log(`${id} input=${JSON.stringify(input)}`);
  console.log(`   -> accepted=${r.accepted} reason=${r.reason} remaining=${r.remaining} message="${messageFor(r)}"`);
}

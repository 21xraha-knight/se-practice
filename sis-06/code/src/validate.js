// Input validation: turns raw form text into a clean request, or says which field is wrong.
// Pure function: no DOM, no state.
import { MIN_SEATS, MAX_SEATS } from './events.js';

export function validateRequest(raw, events) {
  // own keys only: events['constructor'] and events['__proto__'] are truthy on a plain object
  if (typeof raw.eventId !== 'string' || !Object.hasOwn(events, raw.eventId)) {
    return { ok: false, reason: 'invalid_event' };
  }
  const studentId = String(raw.studentId ?? '').trim();
  if (!/^[A-Za-z0-9]{3,12}$/.test(studentId)) {
    return { ok: false, reason: 'invalid_student' };
  }
  // digits only, no sign, no leading zero, no spaces: the contract says the text is a whole number
  if (typeof raw.seats !== 'string' || !/^[1-9][0-9]*$/.test(raw.seats)) {
    return { ok: false, reason: 'invalid_seats' };
  }
  const seats = Number(raw.seats);
  if (seats < MIN_SEATS || seats > MAX_SEATS) {
    return { ok: false, reason: 'invalid_seats' };
  }
  return { ok: true, value: { eventId: raw.eventId, studentId: studentId.toUpperCase(), seats } };
}

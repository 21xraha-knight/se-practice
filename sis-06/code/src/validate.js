// Input validation: turns raw form text into a clean request, or says which field is wrong.
// Pure function: no DOM, no state.
import { MIN_SEATS, MAX_SEATS } from './events.js';

export function validateRequest(raw, events) {
  if (!events[raw.eventId]) {
    return { ok: false, reason: 'invalid_event' };
  }
  const studentId = String(raw.studentId ?? '').trim();
  if (!/^[A-Za-z0-9]{3,12}$/.test(studentId)) {
    return { ok: false, reason: 'invalid_student' };
  }
  const seats = Number(raw.seats);
  if (!Number.isInteger(seats) || seats < MIN_SEATS || seats > MAX_SEATS) {
    return { ok: false, reason: 'invalid_seats' };
  }
  return { ok: true, value: { eventId: raw.eventId, studentId: studentId.toUpperCase(), seats } };
}

// Core logic: the rules of the contract, in order. No DOM, no text for the user.
import { validateRequest } from './validate.js';

export function createStore(events) {
  const remaining = {};
  for (const id of Object.keys(events)) remaining[id] = events[id].capacity;
  return { events, remaining, reservations: [] };
}

export function reserve(store, raw) {
  const checked = validateRequest(raw, store.events);
  if (!checked.ok) {
    return { accepted: false, reason: checked.reason, remaining: Object.hasOwn(store.remaining, raw.eventId) ? store.remaining[raw.eventId] : null };
  }
  const { eventId, studentId, seats } = checked.value;
  const already = store.reservations.some((r) => r.eventId === eventId && r.studentId === studentId);
  if (already) {
    return { accepted: false, reason: 'duplicate', remaining: store.remaining[eventId] };
  }
  if (seats > store.remaining[eventId]) {
    return { accepted: false, reason: 'full', remaining: store.remaining[eventId] };
  }
  store.remaining[eventId] -= seats;
  store.reservations.push({ eventId, studentId, seats });
  return { accepted: true, reason: 'accepted', seats, remaining: store.remaining[eventId] };
}

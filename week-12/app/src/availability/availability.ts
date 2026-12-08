import type { AvailabilityDecision, AvailabilityRequest, Booking, ReasonCode } from './types';
import { MAX_DURATION_MINUTES, formatTime, validateRequest } from './validation';

/** Fictional room. */
export const ROOM = {
  id: 'A-101',
  name: 'Room A-101',
  building: 'Lakeside Learning Centre',
  capacity: 12,
} as const;

/** The fixed, fictional booking list. Frozen so a check cannot change it. */
export const FIXED_BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: 'B1', label: 'Study group', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', label: 'Robotics club', start: '14:00', end: '15:00' }),
]) as readonly Booking[];

/** The default "current time" the page starts with. Not the system clock. */
export const DEFAULT_NOW = '09:00';

/**
 * Half-open overlap test: [start, end) against [bookingStart, bookingEnd).
 * Touching is not overlapping: 13:00-14:00 does not overlap 14:00-15:00.
 */
export function overlaps(
  startMinutes: number,
  endMinutes: number,
  bookingStartMinutes: number,
  bookingEndMinutes: number,
): boolean {
  return startMinutes < bookingEndMinutes && endMinutes > bookingStartMinutes;
}

/**
 * The single source of truth for the decision. Pure: same inputs -> same
 * output, no clock, no I/O, no mutation of `request` or `request.bookings`.
 *
 * Rule order is the contract's order and must not be reshuffled:
 *   1 invalid_time  2 past_time  3 too_long  4 room_blocked  5 overlap  6 available
 */
export function checkAvailability(request: AvailabilityRequest): AvailabilityDecision {
  const base = {
    start: request.start,
    now: request.now,
    durationMinutes: request.durationMinutes,
  };

  const deny = (
    reasonCode: ReasonCode,
    end: string | null,
    conflict: Booking | null = null,
  ): AvailabilityDecision => ({ ...base, isAvailable: false, reasonCode, end, conflict });

  // Rule 1 — unusable input.
  const validated = validateRequest(request);
  if (!validated.ok) return deny('invalid_time', null);

  const { startMinutes, endMinutes, nowMinutes, bookings } = validated;
  const end = formatTime(endMinutes);

  // Rule 2 — the start must be strictly after the current time.
  if (startMinutes <= nowMinutes) return deny('past_time', end);

  // Rule 3 — length cap.
  if (request.durationMinutes > MAX_DURATION_MINUTES) return deny('too_long', end);

  // Rule 4 — administrative block.
  if (request.roomBlocked) return deny('room_blocked', end);

  // Rule 5 — clash with an existing booking.
  const clash = bookings.find((parsed) =>
    overlaps(startMinutes, endMinutes, parsed.startMinutes, parsed.endMinutes),
  );
  if (clash) return deny('overlap', end, clash.booking);

  // Rule 6 — free.
  return { ...base, isAvailable: true, reasonCode: 'available', end, conflict: null };
}

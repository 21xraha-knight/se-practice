import type { AvailabilityRequest, Booking } from './types';

export const MINUTES_IN_DAY = 24 * 60; // 1440 === "24:00"
export const MAX_DURATION_MINUTES = 120;

/** Strict "HH:MM" on a 24-hour clock, 00:00 through 23:59. */
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * "HH:MM" -> minutes since midnight, or null if it is not a valid time.
 * A booking may END at "24:00" (the edge of the day), which `parseTime` rejects because a
 * request may not START there; `parseBoundary` is the variant used for stored bookings (R3).
 */
export function parseTime(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const match = TIME_PATTERN.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** Minutes since midnight -> "HH:MM". 1440 is rendered as the day edge "24:00". */
export function formatTime(minutes: number): string {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > MINUTES_IN_DAY) {
    throw new RangeError(`cannot format ${minutes} as a time of day`);
  }
  if (minutes === MINUTES_IN_DAY) return '24:00';
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

/** Like parseTime, but "24:00" is accepted: a stored booking may end at the edge of the day. */
export function parseBoundary(value: unknown): number | null {
  if (typeof value === 'string' && value.trim() === '24:00') return MINUTES_IN_DAY;
  return parseTime(value);
}

export interface ParsedBooking {
  readonly booking: Booking;
  readonly startMinutes: number;
  readonly endMinutes: number;
}

/** Why validation failed. All of these map to reasonCode 'invalid_time'. */
export type ValidationProblem =
  | 'start_not_a_time'
  | 'now_not_a_time'
  | 'duration_not_whole_number'
  | 'duration_not_positive'
  | 'end_past_midnight'
  | 'booking_not_a_time';

export type ValidationOutcome =
  | {
      readonly ok: true;
      readonly startMinutes: number;
      readonly endMinutes: number;
      readonly nowMinutes: number;
      readonly bookings: readonly ParsedBooking[];
    }
  | { readonly ok: false; readonly problem: ValidationProblem };

/**
 * Rule 1 of the contract, in full: is this request usable at all?
 * Nothing here knows about availability, rooms or messages.
 */
export function validateRequest(request: AvailabilityRequest): ValidationOutcome {
  const startMinutes = parseTime(request.start);
  if (startMinutes === null) return { ok: false, problem: 'start_not_a_time' };

  const nowMinutes = parseTime(request.now);
  if (nowMinutes === null) return { ok: false, problem: 'now_not_a_time' };

  const duration = request.durationMinutes;
  if (typeof duration !== 'number' || !Number.isInteger(duration)) {
    return { ok: false, problem: 'duration_not_whole_number' };
  }
  if (duration <= 0) return { ok: false, problem: 'duration_not_positive' };

  const endMinutes = startMinutes + duration;
  if (endMinutes > MINUTES_IN_DAY) return { ok: false, problem: 'end_past_midnight' };

  const bookings: ParsedBooking[] = [];
  for (const booking of request.bookings) {
    const bookingStart = parseTime(booking.start);
    const bookingEnd = parseBoundary(booking.end);
    if (bookingStart === null || bookingEnd === null) {
      return { ok: false, problem: 'booking_not_a_time' };
    }
    // Note: a new object per booking. The input list is never touched.
    bookings.push({ booking, startMinutes: bookingStart, endMinutes: bookingEnd });
  }

  return { ok: true, startMinutes, endMinutes, nowMinutes, bookings };
}

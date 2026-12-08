import { checkAvailability } from './availability';
import type { Booking, ReasonCode } from './types';

/**
 * Adapter: the old minute-based interface on top of the one set of rules.
 *
 * The project had the same five rules written twice — once over minutes after midnight
 * (`booking.ts`), once over "HH:MM" strings and a duration (`availability.ts`). This adapter
 * converts a minute request into the current contract's request and lets `checkAvailability`
 * decide, so `too_long`, `room_blocked` and `overlap` exist in one place only.
 *
 * Two checks stay here on purpose, because the current contract cannot express them:
 *   - a time outside one day (negative, or an end past 24:00) is not a valid "HH:MM" at all;
 *   - `now` may be negative in the old interface, which no clock string can represent.
 * Both are rule 1 and rule 2 of the same order, so the outcome is unchanged.
 */

export type MinuteInterval = { start: number; end: number };

export type MinuteRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly MinuteInterval[];
};

const MINUTES_IN_DAY = 1440;

const hhmm = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

function withinOneDay(request: MinuteRequest): boolean {
  const { start, end } = request;
  if (!Number.isInteger(start) || !Number.isInteger(end)) return false;
  return 0 <= start && start < end && end <= MINUTES_IN_DAY;
}

/** The six reason codes, for a request expressed in minutes after midnight. */
export function reasonForMinutes(request: MinuteRequest): ReasonCode {
  // Rule 1, in the old interface's terms: the request must sit inside one day.
  if (!withinOneDay(request)) return 'invalid_time';
  // Rule 2, kept here because `now` may be any number, including a negative one.
  if (!(request.start > request.now)) return 'past_time';

  // A negative `now` has no "HH:MM" form. Shifting the whole request by the same number of
  // minutes keeps the duration and every overlap relation exactly as they were, so rules 3, 4
  // and 5 give the same answer; only rule 2, already decided above, would have differed.
  const shift = request.now < 0 ? -request.now : 0;
  if (request.end + shift > MINUTES_IN_DAY) {
    // The only request that cannot be shifted fills the rest of the day, so it is longer than
    // the 120-minute limit whatever else is true of it.
    return 'too_long';
  }

  const bookings: Booking[] = request.bookings.map((b, i) => ({
    id: `B${i + 1}`,
    label: 'existing booking',
    start: hhmm(b.start + shift),
    end: hhmm(b.end + shift),
  }));

  // Rules 3, 4 and 5 come from the single rule module.
  return checkAvailability({
    start: hhmm(request.start + shift),
    durationMinutes: request.end - request.start,
    roomBlocked: request.blocked,
    now: hhmm(request.now + shift),
    bookings,
  }).reasonCode;
}

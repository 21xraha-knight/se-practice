import { reasonForMinutes } from './availability/legacyAdapter';

export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

/** The only six reasons the deterministic checker can give. */
export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export const REASON_CODES = [
  'available',
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
] as const satisfies readonly ReasonCode[];

export const MAX_BOOKING_MINUTES = 120;
export const MINUTES_IN_DAY = 1440;

export function isReasonCode(value: unknown): value is ReasonCode {
  return typeof value === 'string' && (REASON_CODES as readonly string[]).includes(value);
}

/**
 * Deterministic, single source of truth. Returns exactly one code.
 * The order of the checks is the order the original canBook used, so
 * canBook's behaviour is unchanged.
 */
/**
 * Deterministic, single source of truth. Returns exactly one code.
 * Since the pattern decision of Task 3 the rules themselves live in
 * src/availability/availability.ts; this function adapts the minute-based
 * request to that module (src/availability/legacyAdapter.ts) and its answer
 * is unchanged, which the 28 tests of booking.test.ts check.
 */
export function availabilityReason(request: BookingRequest): ReasonCode {
  return reasonForMinutes(request);
}

// true = Available, false = Unavailable. Minutes after midnight (600 = 10:00, 1440 = 24:00).
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

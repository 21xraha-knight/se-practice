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
export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: BookingRequest): ReasonCode {
  if (!(0 <= start && start < end && end <= MINUTES_IN_DAY)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > MAX_BOOKING_MINUTES) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    if (start < b.end && end > b.start) return 'overlap';
  }
  return 'available';
}

// true = Available, false = Unavailable. Minutes after midnight (600 = 10:00, 1440 = 24:00).
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

/**
 * Smart Campus room-availability contract (fictional data only).
 *
 * The page takes a START TIME and a DURATION (minutes). The end time is
 * derived: end = start + durationMinutes.
 */

/** The six — and only six — reason codes in the contract. */
export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export const REASON_CODES: readonly ReasonCode[] = [
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
  'available',
] as const;

/** An existing booking. Times are "HH:MM", same day, end exclusive. */
export interface Booking {
  readonly id: string;
  readonly label: string;
  readonly start: string;
  readonly end: string;
}

/** Everything a single availability check is allowed to look at. */
export interface AvailabilityRequest {
  readonly start: string;
  readonly durationMinutes: number;
  readonly roomBlocked: boolean;
  /** "Current time" as entered on the page — never the system clock. */
  readonly now: string;
  /** Existing bookings. Read-only: a check never changes them. */
  readonly bookings: readonly Booking[];
}

/** The deterministic part of the answer: no user-facing prose. */
export interface AvailabilityDecision {
  readonly isAvailable: boolean;
  readonly reasonCode: ReasonCode;
  readonly start: string;
  /** Derived end time "HH:MM" (or "24:00"); null when input was unusable. */
  readonly end: string | null;
  readonly now: string;
  /** The first booking that overlapped, when reasonCode === 'overlap'. */
  readonly conflict: Booking | null;
  readonly durationMinutes: number;
}

/** Decision plus the sentence the student sees. */
export interface AvailabilityResult extends AvailabilityDecision {
  readonly message: string;
}

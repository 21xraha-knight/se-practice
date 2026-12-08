import { ROOM, checkAvailability } from './availability';
import { MAX_DURATION_MINUTES } from './validation';
import type { AvailabilityDecision, AvailabilityRequest, AvailabilityResult } from './types';

/** Short label for the badge / heading. */
export function headlineFor(decision: AvailabilityDecision): string {
  return decision.isAvailable ? 'Available' : 'Not available';
}

/**
 * The sentence the student sees. Presentation only: this function makes no
 * decisions, it only reads one that `checkAvailability` already made.
 */
export function messageFor(decision: AvailabilityDecision, roomName: string = ROOM.name): string {
  const slot = decision.end === null ? decision.start : `${decision.start}–${decision.end}`;

  switch (decision.reasonCode) {
    case 'invalid_time':
      return (
        'That request cannot be checked. Enter a start time as HH:MM (for example 11:30) ' +
        'and a duration as a whole number of minutes greater than zero that still ends by midnight.'
      );
    case 'past_time':
      return (
        `${slot} is in the past. The current time is ${decision.now}, ` +
        'so choose a start time later than that.'
      );
    case 'too_long':
      return (
        `${decision.durationMinutes} minutes is longer than the ${MAX_DURATION_MINUTES}-minute ` +
        `limit for one booking. Choose ${MAX_DURATION_MINUTES} minutes or less, or split it into ` +
        'shorter bookings.'
      );
    case 'room_blocked':
      return `${roomName} is blocked and cannot be booked, so ${slot} is not available.`;
    case 'overlap': {
      const clash = decision.conflict;
      const clashText = clash ? `${clash.start}–${clash.end} (${clash.label})` : 'an existing booking';
      return `${roomName} is already booked ${clashText}, so ${slot} is not available.`;
    }
    case 'available':
      return `${roomName} is available ${slot}. Nothing has been booked — this is a check only.`;
    default: {
      // Exhaustiveness guard: adding a seventh code becomes a compile error.
      const unreachable: never = decision.reasonCode;
      return unreachable;
    }
  }
}

/** Decision + message in one step, for the UI and for tests of the full output. */
export function describeAvailability(request: AvailabilityRequest): AvailabilityResult {
  const decision = checkAvailability(request);
  return { ...decision, message: messageFor(decision) };
}

import { describe, expect, it } from 'vitest';
import { DEFAULT_NOW, FIXED_BOOKINGS, checkAvailability, overlaps } from './availability';
import { describeAvailability } from './messages';
import { MINUTES_IN_DAY, formatTime, parseTime } from './validation';
import { REASON_CODES } from './types';
import type { AvailabilityRequest } from './types';

/** Build a request from the fixed scenario, overriding only what a case needs. */
function request(overrides: Partial<AvailabilityRequest> = {}): AvailabilityRequest {
  return {
    start: '11:30',
    durationMinutes: 60,
    roomBlocked: false,
    now: DEFAULT_NOW, // 09:00
    bookings: FIXED_BOOKINGS, // B1 10:00-11:00, B2 14:00-15:00
    ...overrides,
  };
}

const bookingsBefore = JSON.parse(JSON.stringify(FIXED_BOOKINGS)) as unknown;

describe('acceptance test cases T1-T8', () => {
  it('T1: 11:30 for 60 minutes is available', () => {
    const result = describeAvailability(request());
    expect(result.reasonCode).toBe('available');
    expect(result.isAvailable).toBe(true);
    expect(result.end).toBe('12:30');
    expect(result.message).toContain('available');
  });

  it('T2: 10:30 for 60 minutes overlaps B1', () => {
    const result = describeAvailability(request({ start: '10:30' }));
    expect(result.reasonCode).toBe('overlap');
    expect(result.isAvailable).toBe(false);
    expect(result.conflict?.id).toBe('B1');
  });

  it('T3: 11:30 for 60 minutes in a blocked room is room_blocked', () => {
    const result = describeAvailability(request({ roomBlocked: true }));
    expect(result.reasonCode).toBe('room_blocked');
    expect(result.isAvailable).toBe(false);
  });

  it('T4: 11:30 for 0 minutes is invalid_time', () => {
    const result = describeAvailability(request({ durationMinutes: 0 }));
    expect(result.reasonCode).toBe('invalid_time');
    expect(result.isAvailable).toBe(false);
    expect(result.end).toBeNull();
  });

  it('T5: 11:30 for 121 minutes is too_long', () => {
    const result = describeAvailability(request({ durationMinutes: 121 }));
    expect(result.reasonCode).toBe('too_long');
    expect(result.isAvailable).toBe(false);
  });

  it('T6: 08:00 for 30 minutes is past_time', () => {
    const result = describeAvailability(request({ start: '08:00', durationMinutes: 30 }));
    expect(result.reasonCode).toBe('past_time');
    expect(result.isAvailable).toBe(false);
  });

  it('T7: 13:00 for 60 minutes is available (touching B2 is not overlapping)', () => {
    const result = describeAvailability(request({ start: '13:00' }));
    expect(result.reasonCode).toBe('available');
    expect(result.isAvailable).toBe(true);
    expect(result.end).toBe('14:00');
  });

  it('T8: after T1-T7 the bookings are still exactly B1 and B2', () => {
    expect(FIXED_BOOKINGS).toHaveLength(2);
    expect(JSON.parse(JSON.stringify(FIXED_BOOKINGS))).toEqual(bookingsBefore);
    expect(FIXED_BOOKINGS.map((b) => [b.id, b.start, b.end])).toEqual([
      ['B1', '10:00', '11:00'],
      ['B2', '14:00', '15:00'],
    ]);
  });
});

describe('rule precedence', () => {
  it('invalid_time wins over past_time', () => {
    expect(checkAvailability(request({ start: '08:00', durationMinutes: -30 })).reasonCode).toBe(
      'invalid_time',
    );
  });

  it('past_time wins over too_long', () => {
    expect(checkAvailability(request({ start: '08:00', durationMinutes: 300 })).reasonCode).toBe(
      'past_time',
    );
  });

  it('too_long wins over room_blocked', () => {
    expect(
      checkAvailability(request({ durationMinutes: 150, roomBlocked: true })).reasonCode,
    ).toBe('too_long');
  });

  it('room_blocked wins over overlap', () => {
    expect(checkAvailability(request({ start: '10:30', roomBlocked: true })).reasonCode).toBe(
      'room_blocked',
    );
  });
});

describe('invalid input (SC6)', () => {
  it.each([
    ['empty start', { start: '' }],
    ['garbage start', { start: '25:00' }],
    ['hour-only start', { start: '11' }],
    ['garbage current time', { now: 'noon' }],
    ['fractional duration', { durationMinutes: 30.5 }],
    ['NaN duration', { durationMinutes: Number.NaN }],
    ['negative duration', { durationMinutes: -10 }],
    ['end after midnight', { start: '23:30', durationMinutes: 45 }],
  ])('%s is invalid_time', (_label, overrides) => {
    const result = describeAvailability(request(overrides as Partial<AvailabilityRequest>));
    expect(result.reasonCode).toBe('invalid_time');
    expect(result.message.length).toBeGreaterThan(0);
  });

  it('a slot ending exactly at midnight is allowed', () => {
    const result = checkAvailability(request({ start: '23:00', durationMinutes: 60 }));
    expect(result.reasonCode).toBe('available');
    expect(result.end).toBe('24:00');
  });
});

describe('duration boundaries (SC2)', () => {
  it('1 minute is accepted', () => {
    expect(checkAvailability(request({ durationMinutes: 1 })).reasonCode).toBe('available');
  });

  it('exactly 120 minutes is accepted', () => {
    expect(checkAvailability(request({ start: '11:30', durationMinutes: 120 })).reasonCode).toBe(
      'available',
    );
  });
});

describe('start time boundary (SC1)', () => {
  it('a start equal to the current time is past_time', () => {
    expect(checkAvailability(request({ start: '09:00', durationMinutes: 30 })).reasonCode).toBe(
      'past_time',
    );
  });

  it('one minute after the current time is fine', () => {
    expect(checkAvailability(request({ start: '09:01', durationMinutes: 30 })).reasonCode).toBe(
      'available',
    );
  });
});

describe('overlap edges (SC3)', () => {
  it('ending exactly when B1 starts does not overlap', () => {
    expect(checkAvailability(request({ start: '09:30', durationMinutes: 30 })).reasonCode).toBe(
      'available',
    );
  });

  it('starting exactly when B1 ends does not overlap', () => {
    expect(checkAvailability(request({ start: '11:00', durationMinutes: 60 })).reasonCode).toBe(
      'available',
    );
  });

  it('a slot enclosing B1 overlaps it', () => {
    const result = checkAvailability(request({ start: '09:30', durationMinutes: 120 }));
    expect(result.reasonCode).toBe('overlap');
    expect(result.conflict?.id).toBe('B1');
  });

  it('a slot inside B2 overlaps it', () => {
    const result = checkAvailability(request({ start: '14:15', durationMinutes: 30 }));
    expect(result.conflict?.id).toBe('B2');
  });

  it('overlaps() is a half-open interval test', () => {
    expect(overlaps(600, 660, 660, 720)).toBe(false);
    expect(overlaps(600, 661, 660, 720)).toBe(true);
  });
});

describe('purity (SC5)', () => {
  it('does not mutate the request or the booking list', () => {
    const input = request({ start: '10:30' });
    const snapshot = JSON.parse(JSON.stringify(input));
    checkAvailability(input);
    expect(JSON.parse(JSON.stringify(input))).toEqual(snapshot);
  });

  it('is deterministic for repeated checks', () => {
    const input = request({ start: '10:30' });
    expect(checkAvailability(input)).toEqual(checkAvailability(input));
  });
});

describe('helpers and codes', () => {
  it('exposes exactly the six reason codes', () => {
    expect([...REASON_CODES].sort()).toEqual(
      ['available', 'invalid_time', 'overlap', 'past_time', 'room_blocked', 'too_long'].sort(),
    );
  });

  it('parses and formats times', () => {
    expect(parseTime('00:00')).toBe(0);
    expect(parseTime('23:59')).toBe(1439);
    expect(parseTime('24:00')).toBeNull();
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(MINUTES_IN_DAY)).toBe('24:00');
  });

  it('produces a non-empty message for every reachable code', () => {
    const cases: Partial<AvailabilityRequest>[] = [
      {},
      { start: '10:30' },
      { roomBlocked: true },
      { durationMinutes: 0 },
      { durationMinutes: 121 },
      { start: '08:00', durationMinutes: 30 },
    ];
    const codes = new Set(cases.map((c) => describeAvailability(request(c)).reasonCode));
    expect(codes.size).toBe(6);
    for (const c of cases) {
      expect(describeAvailability(request(c)).message.trim().length).toBeGreaterThan(10);
    }
  });
});

describe('C3: the 121-minute message (issue #3)', () => {
  it('C3: 121 minutes is too_long and the message names the 120-minute limit', () => {
    const result = describeAvailability(request({ durationMinutes: 121 }));
    expect(result.reasonCode).toBe('too_long');
    expect(result.isAvailable).toBe(false);
    expect(result.message).toContain('121 minutes');
    expect(result.message).toContain('120-minute limit');
    expect(result.message).toContain('120 minutes or less');
    expect(result.message.toLowerCase()).toContain('split');
  });

  it('C3: a much longer request gets advice that is still true', () => {
    const result = describeAvailability(request({ durationMinutes: 500 }));
    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toContain('shorter bookings');
    expect(result.message).not.toContain('two bookings');
  });

  it('C2: exactly 120 minutes is still available, so the message change did not move the limit', () => {
    const result = describeAvailability(request({ durationMinutes: 120 }));
    expect(result.reasonCode).toBe('available');
    expect(result.isAvailable).toBe(true);
  });
});

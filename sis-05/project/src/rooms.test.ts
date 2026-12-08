import { describe, test, expect } from 'vitest';
import { ROOMS } from './rooms';
import { FIXED_BOOKINGS, checkAvailability } from './availability/availability';
import { canBook } from './booking';

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

describe('R1: both checkers on the page use the same booking data', () => {
  test('R1: Room A-101 on the page holds exactly the bookings of FIXED_BOOKINGS', () => {
    const a101 = ROOMS.find((r) => r.id === 'a101')!;
    expect(a101.bookings).toEqual(
      FIXED_BOOKINGS.map((b) => ({ start: toMinutes(b.start), end: toMinutes(b.end) })),
    );
  });

  test('R1: the old and the new checker agree about 14:15 for 30 minutes', () => {
    const a101 = ROOMS.find((r) => r.id === 'a101')!;
    const legacy = canBook({ start: 855, end: 885, now: 540, blocked: false, bookings: a101.bookings });
    const current = checkAvailability({
      start: '14:15',
      durationMinutes: 30,
      roomBlocked: false,
      now: '09:00',
      bookings: FIXED_BOOKINGS,
    });
    expect(legacy).toBe(current.isAvailable);
    expect(legacy).toBe(false);
  });
});

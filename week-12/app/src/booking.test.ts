import { describe, test, expect } from 'vitest';
import { canBook, type BookingRequest } from './booking';

// Fixed time: now = 540 (09:00) is a plain number. Fresh fixture for every test.
function req(start: number, end: number, overrides: Partial<BookingRequest> = {}): BookingRequest {
  return {
    start,
    end,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
    ...overrides,
  };
}

describe('AC1: valid interval, start after now', () => {
  test('T02 AC1: starts exactly at now is rejected', () => {
    expect(canBook(req(540, 570))).toBe(false);
  });
  test('T03 AC1: zero duration (start = end) is rejected', () => {
    expect(canBook(req(720, 720))).toBe(false);
  });
  test('T04 AC1: reversed interval (start after end) is rejected', () => {
    expect(canBook(req(750, 720))).toBe(false);
  });
  test('T05 AC1: end past the end of the day (1441) is rejected', () => {
    expect(canBook(req(1380, 1441))).toBe(false);
  });
  test('X1 AC1: ending exactly at 24:00 (1440) is accepted', () => {
    expect(canBook(req(1320, 1440))).toBe(true);
  });
  test('R1a AC1: start 0 is allowed when now is earlier (now = -1)', () => {
    expect(canBook(req(0, 30, { now: -1 }))).toBe(true);
  });
  test('R1b AC1: negative start is rejected even when now is earlier still', () => {
    expect(canBook(req(-30, 30, { now: -60 }))).toBe(false);
  });
  test('R1c AC1: start 0 with now = 0 is rejected, start must be strictly after now', () => {
    expect(canBook(req(0, 30, { now: 0 }))).toBe(false);
  });
  test('R4a AC1: a start before now (480-510) is rejected', () => {
    expect(canBook(req(480, 510))).toBe(false);
  });
  test('R4b AC1: starting one minute after now (541-571) is accepted', () => {
    expect(canBook(req(541, 571))).toBe(true);
  });
  test('R5 AC1: the shortest valid interval, 1 minute (720-721), is accepted', () => {
    expect(canBook(req(720, 721))).toBe(true);
  });
});

describe('AC2: at most 120 minutes', () => {
  test('T06 AC2: exactly 120 minutes is accepted', () => {
    expect(canBook(req(720, 840))).toBe(true);
  });
  test('T07 AC2: 121 minutes is rejected', () => {
    expect(canBook(req(720, 841))).toBe(false);
  });
});

describe('AC3: blocked room', () => {
  test('T13 AC3: a blocked room rejects an otherwise valid request', () => {
    expect(canBook(req(660, 720, { blocked: true }))).toBe(false);
  });
});

describe('AC4: overlap rejected, touching allowed', () => {
  test('T01 AC4: touching after the booking is accepted', () => {
    expect(canBook(req(660, 720))).toBe(true);
  });
  test('T08 AC4: touching before the booking is accepted', () => {
    expect(canBook(req(570, 600))).toBe(true);
  });
  test('T09 AC4: partial overlap is rejected', () => {
    expect(canBook(req(630, 690))).toBe(false);
  });
  test('T10 AC4: an interval that contains the booking is rejected', () => {
    expect(canBook(req(570, 690))).toBe(false);
  });
  test('T11 AC4: an interval inside the booking is rejected', () => {
    expect(canBook(req(615, 645))).toBe(false);
  });
  test('T12 AC4: the identical interval is rejected', () => {
    expect(canBook(req(600, 660))).toBe(false);
  });
  test('T14 AC4: the same 630-690 is accepted when there are no bookings', () => {
    expect(canBook(req(630, 690, { bookings: [] }))).toBe(true);
  });
  test('X2 AC4: touching two bookings at both ends is accepted', () => {
    const bookings = [{ start: 600, end: 660 }, { start: 720, end: 780 }];
    expect(canBook(req(660, 720, { bookings }))).toBe(true);
  });
});

describe('AC4 extra: one-minute overlaps and several bookings', () => {
  const two = () => [{ start: 600, end: 660 }, { start: 720, end: 780 }];
  test('R2a AC4: overlapping only the second of two bookings (700-760) is rejected', () => {
    expect(canBook(req(700, 760, { bookings: two() }))).toBe(false);
  });
  test('R2b AC4: overlapping only the first of two bookings (630-690) is rejected', () => {
    expect(canBook(req(630, 690, { bookings: two() }))).toBe(false);
  });
  test('R3a AC4: overlapping the last minute of the booking (659-719) is rejected', () => {
    expect(canBook(req(659, 719))).toBe(false);
  });
  test('R3b AC4: overlapping the first minute of the booking (541-601) is rejected', () => {
    expect(canBook(req(541, 601))).toBe(false);
  });
});

describe('AC5: booking data is not changed', () => {
  test('AC5: an Available request leaves the bookings equal to the copy taken before', () => {
    const r = req(660, 720);
    const before = structuredClone(r.bookings);
    expect(canBook(r)).toBe(true);
    expect(r.bookings).toEqual(before);
    expect(JSON.stringify(r.bookings)).toBe(JSON.stringify(before));
  });
  test('AC5 (unsorted): an Available request keeps two unsorted bookings in order and untouched', () => {
    const bookings = [{ start: 720, end: 780 }, { start: 600, end: 660 }];
    const r = req(660, 720, { bookings });
    const before = structuredClone(r);
    Object.freeze(bookings);
    bookings.forEach((b) => Object.freeze(b));
    expect(canBook(r)).toBe(true);
    expect(r.bookings).toBe(bookings);
    expect(r).toEqual(before);
  });
});

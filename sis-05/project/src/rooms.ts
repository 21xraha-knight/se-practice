import { FIXED_BOOKINGS } from './availability/availability';

export type PageInterval = { start: number; end: number };
export type PageRoom = { id: string; name: string; blocked: boolean; bookings: PageInterval[] };

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/**
 * The rooms the page shows. Room A-101's bookings are derived from the single
 * source of truth (FIXED_BOOKINGS), so the two checkers on the page cannot
 * answer differently about the same room (risk R1).
 */
export const ROOMS: PageRoom[] = [
  {
    id: 'a101',
    name: 'Room A-101',
    blocked: false,
    bookings: FIXED_BOOKINGS.map((b) => ({ start: toMinutes(b.start), end: toMinutes(b.end) })),
  },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

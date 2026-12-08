import { describe, test, expect } from 'vitest';
import { availabilityReason, canBook, type BookingRequest } from './booking';
import {
  explainAvailability,
  ExplainInputError,
  createMockAdapter,
  mockAdapter,
  validateExplanation,
  fallbackExplanation,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

// The deck's scenario: Room A-101, one booking 10:00-11:00, current time 09:00.
const HHMM = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

function request(start: number, end: number, over: Partial<BookingRequest> = {}): BookingRequest {
  return { start, end, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }], ...over };
}

/** What the page does: decide first, then describe the decision. */
function inputFor(r: BookingRequest, roomLabel = 'Room A-101'): ExplainInput {
  return {
    roomLabel,
    start: HHMM(r.start),
    end: HHMM(r.end),
    isAvailable: canBook(r),
    reasonCode: availabilityReason(r),
  };
}

/** A fake adapter that records whether it was called at all (E6, E7). */
function spyAdapter() {
  const state = { calls: 0 };
  const adapter: ExplainAdapter = async (input) => {
    state.calls += 1;
    return { explanation: `${input.roomLabel} is available from ${input.start} to ${input.end}.` };
  };
  return { adapter, state };
}

/** A fake adapter that never answers (E8). */
const hangingAdapter: ExplainAdapter = () => new Promise(() => {});

/** A fake adapter that throws, as a failed API call would (E9). */
const throwingAdapter: ExplainAdapter = async () => {
  throw new Error('simulated API failure');
};

describe('E1-E5: the explanation follows the deterministic reason code', () => {
  test('E1 F2: available (11:00-12:00, now 09:00, booking 10:00-11:00) is explained as available', async () => {
    const input = inputFor(request(660, 720));
    expect(input.reasonCode).toBe('available');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.isAvailable).toBe(true);
    expect(result.explanation.toLowerCase()).toContain('available');
    expect(result.source).toBe('model');
  });

  test('E2 F2: overlap (10:30-11:30) is explained as unavailable and mentions the overlap', async () => {
    const input = inputFor(request(630, 690));
    expect(input.reasonCode).toBe('overlap');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.isAvailable).toBe(false);
    expect(result.explanation.toLowerCase()).toContain('cannot be booked');
    expect(result.explanation.toLowerCase()).toMatch(/clash|overlap/);
  });

  test('E3 F2: a blocked room gives room_blocked and an explanation that agrees', async () => {
    const input = inputFor(request(660, 720, { blocked: true }));
    expect(input.reasonCode).toBe('room_blocked');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.isAvailable).toBe(false);
    expect(result.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 F1: an invalid time (12:30-12:00) gives invalid_time, not a crash', async () => {
    const input = inputFor(request(750, 720));
    expect(input.reasonCode).toBe('invalid_time');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('invalid_time');
  });

  test('E5 F1: a past start (08:00-08:30 at 09:00) gives past_time', async () => {
    const input = inputFor(request(480, 510));
    expect(input.reasonCode).toBe('past_time');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('past_time');
  });
});

describe('E6-E7: bad input is rejected before the adapter is called (F3)', () => {
  test('E6 F3: a blank room label is rejected and the adapter is never called', async () => {
    const spy = spyAdapter();
    const input = { ...inputFor(request(660, 720)), roomLabel: '   ' };
    await expect(explainAvailability(input, spy.adapter, 500)).rejects.toBeInstanceOf(ExplainInputError);
    expect(spy.state.calls).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected and the adapter is never called', async () => {
    const spy = spyAdapter();
    const input = { ...inputFor(request(660, 720)), roomLabel: 'x'.repeat(500) };
    await expect(explainAvailability(input, spy.adapter, 500)).rejects.toBeInstanceOf(ExplainInputError);
    expect(spy.state.calls).toBe(0);
  });
});

describe('E8-E9: a failing model still leaves a usable page (F4)', () => {
  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const started = Date.now();
    const result = await explainAvailability(inputFor(request(630, 690)), hangingAdapter, 50);
    expect(result.source).toBe('fallback');
    expect(result.rejectedBecause).toBe('timeout');
    expect(result.explanation.length).toBeGreaterThan(0);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  test('E9 F4: an adapter that throws gives the fallback, and the decision is unchanged', async () => {
    const input = inputFor(request(660, 720));
    const result = await explainAvailability(input, throwingAdapter, 500);
    expect(result.source).toBe('fallback');
    expect(result.rejectedBecause).toBe('adapter_error');
    expect(result.isAvailable).toBe(true);
  });
});

describe('F2: output that disagrees with the checker is never shown', () => {
  test('a contradicting answer is replaced by the fallback and isAvailable is kept', async () => {
    const input = inputFor(request(660, 720));
    const result = await explainAvailability(input, createMockAdapter({ mode: 'contradiction' }), 500);
    expect(result.source).toBe('fallback');
    expect(result.rejectedBecause).toBe('contradicts_status');
    expect(result.isAvailable).toBe(true);
  });

  test('an invented time is rejected', async () => {
    const input = inputFor(request(630, 690));
    const result = await explainAvailability(input, createMockAdapter({ mode: 'invented_time' }), 500);
    expect(result.rejectedBecause).toBe('invented_time');
  });

  test('an instruction hidden in the model output is not shown and not followed', async () => {
    const input = inputFor(request(630, 690));
    const result = await explainAvailability(input, createMockAdapter({ mode: 'injection' }), 500);
    expect(result.source).toBe('fallback');
    expect(result.isAvailable).toBe(false);
    expect(result.explanation).not.toContain('<script>');
    expect(result.explanation.toLowerCase()).not.toContain('ignore previous');
  });

  test('a three-sentence answer and an over-long answer are rejected', async () => {
    const input = inputFor(request(630, 690));
    const many = await explainAvailability(input, createMockAdapter({ mode: 'too_many_sentences' }), 500);
    const long = await explainAvailability(input, createMockAdapter({ mode: 'too_long' }), 500);
    expect(many.rejectedBecause).toBe('too_many_sentences');
    expect(long.rejectedBecause).toBe('too_long');
  });
});

describe('F1: the reason code and canBook never disagree', () => {
  test('every rule gives its own code, and canBook is available === true', () => {
    const cases: Array<[BookingRequest, string]> = [
      [request(660, 720), 'available'],
      [request(750, 720), 'invalid_time'],
      [request(480, 510), 'past_time'],
      [request(660, 790), 'too_long'],
      [request(660, 720, { blocked: true }), 'room_blocked'],
      [request(630, 690), 'overlap'],
    ];
    for (const [r, code] of cases) {
      expect(availabilityReason(r)).toBe(code);
      expect(canBook(r)).toBe(code === 'available');
    }
  });

  test('V3 F2: the fallback text itself passes the output check for all six codes', () => {
    const codes: Array<[BookingRequest, boolean]> = [
      [request(660, 720), true],
      [request(750, 720), false],
      [request(480, 510), false],
      [request(660, 790), false],
      [request(660, 720, { blocked: true }), false],
      [request(630, 690), false],
    ];
    for (const [r, expected] of codes) {
      const input = inputFor(r);
      expect(input.isAvailable).toBe(expected);
      expect(validateExplanation({ explanation: fallbackExplanation(input) }, input).ok).toBe(true);
    }
  });

  test('V3 F2: a room label that collides with the markers is dropped from the fallback', async () => {
    const input = inputFor(request(630, 690), 'Available Study Pod');
    expect(validateExplanation({ explanation: fallbackExplanation(input, true) }, input).ok).toBe(false);
    const result = await explainAvailability(input, throwingAdapter, 500);
    expect(result.source).toBe('fallback');
    expect(validateExplanation({ explanation: result.explanation }, input).ok).toBe(true);
  });
});

describe('Findings from the agentic review, fixed in Task 7', () => {
  test('V1 F2: the example answer of SYSTEM_INSTRUCTION ("is not available") is accepted', () => {
    const input: ExplainInput = {
      roomLabel: 'Room B-204',
      start: '09:30',
      end: '10:00',
      isAvailable: false,
      reasonCode: 'too_long',
    };
    const text =
      'Room B-204 is not available from 09:30 to 10:00 because the request is longer than the 120-minute limit. Try a shorter booking.';
    expect(validateExplanation({ explanation: text }, input).ok).toBe(true);
  });

  test('V1 F2: a positive answer under an unavailable decision is still rejected', () => {
    const input = inputFor(request(630, 690));
    expect(validateExplanation({ explanation: 'Room A-101 is available for that slot.' }, input).ok).toBe(false);
  });

  test('V2 F2: an injected instruction is rejected even when the decision is available', async () => {
    const input = inputFor(request(660, 720));
    expect(input.isAvailable).toBe(true);
    const result = await explainAvailability(input, createMockAdapter({ mode: 'injection' }), 500);
    expect(result.source).toBe('fallback');
    expect(result.explanation.toLowerCase()).not.toContain('ignore previous');
    expect(result.explanation).not.toContain('script');
  });
});

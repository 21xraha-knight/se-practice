import { useState } from 'react';
import AvailabilityChecker from './components/AvailabilityChecker';
import { canBook, availabilityReason, type ReasonCode } from './booking';
import { explainAvailability, createMockAdapter, type ExplainResult } from './explain';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

type Decision = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
};

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const [decision, setDecision] = useState<Decision | null>(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState<ExplainResult | null>(null);
  const [explainError, setExplainError] = useState('');
  const [explaining, setExplaining] = useState(false);

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    setDecision(null);
    setExplanation(null);
    setExplainError('');
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const request = { start: s, end: e, now: n, blocked, bookings: room.bookings };
    // The deterministic checker alone decides the status shown below.
    const ok = canBook(request);
    setResult(ok);
    setDecision({
      roomLabel: room.name,
      start: fmt(s),
      end: fmt(e),
      isAvailable: ok,
      reasonCode: availabilityReason(request),
    });
  }

  async function explain() {
    if (!decision) return;
    setExplaining(true);
    setExplainError('');
    try {
      // The adapter is a local mock: no key, no network, no provider SDK.
      const outcome = await explainAvailability(
        decision,
        createMockAdapter({ mode: simulateFailure ? 'error' : 'ok' }),
        1500,
      );
      setExplanation(outcome);
    } catch {
      setExplanation(null);
      setExplainError('The explanation request was rejected: the decision above still stands.');
    } finally {
      setExplaining(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>

      {/* Week 12 contract: start + duration, B1 and B2, the six reason codes. */}
      <AvailabilityChecker />

      <h2>Week 11 checker (start and end), kept so its tests still run</h2>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      {decision && (
        <section className="explain">
          <p className="reason">Reason code from the checker: <code>{decision.reasonCode}</code></p>
          <label className="inline">
            <input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure
          </label>
          <button onClick={explain} disabled={explaining}>
            {explaining ? 'Explaining…' : 'Explain availability'}
          </button>
          {explainError && <p className="error">{explainError}</p>}
          {explanation && (
            <article className="generated">
              {/* F5: the generated text is labelled and kept apart from the status line above. */}
              <h3>Generated explanation (mock model) — not a booking decision</h3>
              <p>{explanation.explanation}</p>
              <small>
                {explanation.source === 'model'
                  ? 'Source: mock adapter, checked against the rules.'
                  : `Source: deterministic fallback (${explanation.rejectedBecause}).`}
              </small>
            </article>
          )}
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}

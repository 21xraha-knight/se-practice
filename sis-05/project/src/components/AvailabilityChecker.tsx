import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { DEFAULT_NOW, FIXED_BOOKINGS, ROOM } from '../availability/availability';
import { describeAvailability, headlineFor } from '../availability/messages';
import { MAX_DURATION_MINUTES } from '../availability/validation';
import type { AvailabilityResult } from '../availability/types';
import './AvailabilityChecker.css';

export default function AvailabilityChecker() {
  // Form state is strings: whatever the student typed, including nonsense.
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [now, setNow] = useState(DEFAULT_NOW);
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  // The booking list is read-only data, rendered straight from the module.
  const bookings = useMemo(() => FIXED_BOOKINGS, []);

  function handleCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = duration.trim();
    setResult(
      describeAvailability({
        start: start.trim(),
        // Empty or non-numeric input becomes NaN, which the rules reject as invalid_time.
        durationMinutes: trimmed === '' ? Number.NaN : Number(trimmed),
        roomBlocked,
        now: now.trim(),
        bookings,
      }),
    );
  }

  return (
    <section className="ac" aria-labelledby="ac-title">
      <header className="ac__header">
        <h2 id="ac-title">Check room availability</h2>
        <p className="ac__sub">
          {ROOM.name} · {ROOM.building} · seats {ROOM.capacity}. Checking never books anything.
        </p>
      </header>

      <div className="ac__grid">
        <form className="ac__form" onSubmit={handleCheck} noValidate>
          <div className="ac__field">
            <label htmlFor="ac-start">Start time</label>
            <input
              id="ac-start"
              name="start"
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>

          <div className="ac__field">
            <label htmlFor="ac-duration">Duration (minutes, max {MAX_DURATION_MINUTES})</label>
            <input
              id="ac-duration"
              name="durationMinutes"
              type="text"
              inputMode="numeric"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div className="ac__field">
            <label htmlFor="ac-now">Current time</label>
            <input
              id="ac-now"
              name="now"
              type="time"
              value={now}
              onChange={(e) => setNow(e.target.value)}
            />
            <p className="ac__hint">
              Set by hand so results are repeatable; the system clock is not used.
            </p>
          </div>

          <div className="ac__field ac__field--inline">
            <input
              id="ac-blocked"
              name="roomBlocked"
              type="checkbox"
              checked={roomBlocked}
              onChange={(e) => setRoomBlocked(e.target.checked)}
            />
            <label htmlFor="ac-blocked">Room is blocked</label>
          </div>

          <button className="ac__submit" type="submit">
            Check availability
          </button>
        </form>

        <div className="ac__side">
          <div
            className={
              result
                ? `ac__result ac__result--${result.isAvailable ? 'yes' : 'no'}`
                : 'ac__result ac__result--empty'
            }
            role="status"
            aria-live="polite"
          >
            {result ? (
              <>
                <p className="ac__badge">{headlineFor(result)}</p>
                <p className="ac__message">{result.message}</p>
                <dl className="ac__meta">
                  <div>
                    <dt>Reason code</dt>
                    <dd>
                      <code>{result.reasonCode}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>Requested slot</dt>
                    <dd>{result.end ? `${result.start}–${result.end}` : '—'}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="ac__message">
                Enter a start time and a duration, then choose “Check availability”.
              </p>
            )}
          </div>

          <div className="ac__bookings">
            <h3>Existing bookings (unchanged)</h3>
            <ul>
              {bookings.map((booking) => (
                <li key={booking.id}>
                  <span className="ac__bookingId">{booking.id}</span>
                  <span className="ac__bookingTime">
                    {booking.start}–{booking.end}
                  </span>
                  <span className="ac__bookingLabel">{booking.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

# Smart Campus Room Availability Checker

A small single-page checker for one fictional room, **Room A-101**. You give it a start time, a
duration, the current time and whether the room is blocked; it answers **Available** or
**Unavailable**, with one of six reason codes and a sentence that explains the decision. It books
nothing and stores nothing: the two existing bookings (B1 10:00-11:00, B2 14:00-15:00) are fixed,
fictional data that a check only ever reads.

## Requirements

- Node 18 or newer (developed on Node v22.23.5)
- npm 9 or newer

## Setup

```bash
npm install
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | starts Vite on http://localhost:5173 |
| `npm test` | runs the whole Vitest suite (82 tests) once |
| `npm run build` | type-checks with `tsc` and builds into `dist/` |
| `npm run preview` | serves the built `dist/` |

There is no `npm run lint`: the project has no ESLint configuration. `npm run build` type-checks
with `tsc` as its first step, and that is the only static check today.

## Running the tests from a clean clone

```bash
git clone <this repository>
cd week-13/app
npm install     # or npm ci, which installs exactly the versions in package-lock.json
npm test        # 82 tests, all green
```

## What is where

| Path | What it holds |
| --- | --- |
| `src/availability/validation.ts` | parses `"HH:MM"`, applies rule 1 (a usable request) |
| `src/availability/availability.ts` | the six rules in order, the frozen bookings, `checkAvailability` |
| `src/availability/messages.ts` | one sentence per reason code; it decides nothing |
| `src/availability/availability.test.ts` | the eight contract cases plus precedence, boundary and purity tests |
| `src/components/AvailabilityChecker.tsx` | the form and the result card |
| `src/booking.ts`, `src/booking.test.ts` | the older start-and-end checker (`canBook`) and its 28 tests |
| `src/explain.ts`, `src/explain.test.ts` | the optional mock-model explanation feature and its 19 tests |
| `src/App.tsx` | puts both checkers on one page |

## Rules

With `end = start + durationMinutes`, in this order:

1. duration not whole, 0 or less, or end after 24:00 → `invalid_time`
2. start not after the current time → `past_time`
3. duration longer than 120 minutes → `too_long`
4. the room is blocked → `room_blocked`
5. the request overlaps a booking (`start < booking.end && end > booking.start`) → `overlap`
6. otherwise → `available`

Touching is not overlapping: 13:00-14:00 is available although B2 starts at 14:00.

## Data and privacy

Everything in the project is fictional. There is no account, no database, no network call and no
API key; the explanation feature talks to a local mock adapter only.

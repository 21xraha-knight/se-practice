# SeatDesk (low-code version): a spreadsheet with formulas

Built in LibreOffice Calc (free, installed locally, no account) and saved as `seatdesk.xlsx`,
which also opens in Google Sheets (free Google account). No paid plan, no add-ons, no macros.

| File | What it is |
| --- | --- |
| `seatdesk.xlsx` | the whole app: sheet `Events` (capacities and seats left) and sheet `Requests` (one row per request, columns E-N are formulas) |
| `requests.csv`, `events.csv` | the recalculated values of both sheets, exported by LibreOffice |
| `formulas.txt` | every formula, one per line, `Sheet!Cell` then the formula text |

To use it: type a request into columns B, C and D of the next free row of `Requests` and copy
the formulas in E to N down from the row above. Columns J (reason), K (message) and L (remaining after) are the
outputs. Rows are processed top to bottom, so a row sees only the accepted rows above it.

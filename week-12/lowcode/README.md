# Low-code build — Smart Campus availability (spreadsheet)

**Builder:** LibreOffice Calc (free software, no account, no paid plan). The file is saved as
`.xlsx`, so the same build opens unchanged in Google Sheets, Excel Online or Excel; the Week 12
README names "a Google Sheet with formulas" as a valid low-code build, and this is that build made
offline, because I had no builder account to use.

**What is here**

| File | What it is |
| --- | --- |
| `room-availability.xlsx` | the build itself: the `Availability` sheet (inputs, bookings, helper cells, outputs, message table) and a `Rules` sheet that writes out every formula |
| `formulas.csv` | the same rule chain as plain text, so a reviewer can read it without opening a spreadsheet |

**How it works.** `B4` now, `B5` start, `B6` duration, `B7` room blocked (a yes/no dropdown made
with data validation). `A10:C11` hold B1 10:00-11:00 and B2 14:00-15:00 and are only ever read.
`F4:F12` convert the times to minutes and test the two overlaps. `B14` is the rule chain in the
contract's order, `B15` isAvailable, `B16` the message (VLOOKUP into the six-row table), `B17` the
decision the student reads.

**Export:** this file *is* the export. Nothing is hosted, so there is nothing that could be shared
by link without me noticing.

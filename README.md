# news-image-20261128 — The World in a Day

One image summing up Saturday 28 November 2026: 40 verified stories on a
single 1024×1024 front page — masthead, markets ribbon, three lead panels,
twelve feature cells, a sports strip, a markets line, an in-brief band and
a date-check box.

## Files

- `page.html` — the front page source (self-contained, inline SVG art, no
  external assets, all body text 15px or larger).
- `entry.png` — the finished image, rendered once from `page.html`.
- `main.ts` — the entry program. It copies `entry.png` to the output
  directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). No network access,
  no randomness, so repeated runs are byte-identical.

## Run

```sh
node main.ts
```

## Date rule

Every story on the page happened, or was first reported, on Saturday
28 November 2026. Items that look like 28 Nov news but are not — the
OpenAI countersuit against Apple, the United Fidelity Bank seizure, the
Peru helicopter crash, Germany's €556bn budget, the EU summit outcome,
the Cloud One hack, the SAP cyberattack, the NBA Cup Friday games, the
Argentina money-printing ban, the FCC SpaceX authorisation and the
Thanksgiving NFL games — are named in the date-check box instead, and no
precise Brent close is printed: closing figures conflicted across
sources, so the page uses "~$97 intraday". The Myanmar school strike
(26 Nov) and the MSF Gaza strike (27 Nov) are used only because they
were first reported on Saturday 28 Nov, and the date-check box says so.
Item #31 is the El Niño floods in Peru and Ecuador, verified against
Euronews/AP and Al Jazeera reporting dated 28 Nov — it replaces the
Niger National Guard item from the research file, which was only seen
in a wire round-up via aggregator mirrors.

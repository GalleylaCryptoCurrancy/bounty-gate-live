# BUILD BREAK build log — Bounty Gate Live

Week 2 entry (closes Sun Dec 27, 23:59 PT). Solo. Built Dec 24, 2026.

## What it is
Paste a bounty/hackathon URL → Firecrawl scrapes the program page → a
deterministic gate engine (fixed-weight signals: reward, escrow, payer
track record, scope, deadline, KYC, stake/deposit trap, card gate) scores
it GAS / CHECK / SKIP with a printed reason per signal → verdict lands on a
Convex realtime board all visitors see move instantly. Vote "agree" live.

## Partner usage (proof in source)
| Partner | Role | Evidence |
|---|---|---|
| Convex | Realtime board, actions, mutations, schema | `convex/gateApi.ts`, `convex/schema.ts`, `src/main.js` (`ConvexClient` + `onUpdate`) |
| Firecrawl | Scrape program page → markdown for the gate | `convex/gateApi.ts` `analyze` action (`api.firecrawl.dev/v1/scrape`, env `FIRECRAWL_API_KEY`; honest `direct` fallback labelled on-card) |

## Build log
- Dec 24: gate engine + 6 unit tests (funded-escrow → GAS, stake/KYC/card
  trap → SKIP, empty page never GAS, determinism, reason per signal,
  score clamped). Convex schema + board/analyze/vote. Frontend hero +
  live board + one-click example URLs. Backend deployed to Convex cloud;
  seeded live: BUILD BREAK's own Luma page scored GAS 74, Immunefi CHECK 42
  (direct-fetch fallback until Firecrawl key is set in env).

## Why this shape
Years of bounty hunting compressed into one gate: scope-before-recon,
escrow-or-goodwill, stake = trap, payer track record. Deterministic on
purpose — same page, same verdict, reasons shown. Convex makes the board
a shared live surface instead of a static report.
- Dec 25: hardening pass — negation-aware gate signals ("no KYC / no deposit / no card" no longer trigger traps; bare "bounty"/"stakeholders" no longer fake a reward/stake), public-URL validation in `analyze`, safe link rendering, cached-verdict feedback + scroll-to-card, one agree-vote per browser. Tests 6 → 8.

# Bounty Gate Live ⛩️

**Most bounties never pay. This gate tells you in 10 seconds.**

Paste any bounty / hackathon / grant URL → the program page is scraped
(Firecrawl) → a deterministic gate engine scores it per signal → the verdict
lands on a live board every visitor sees update in real time (Convex).
No signup, no LLM vibes: judgment in code, reasons on the card.

**Live:** https://galleylacryptocurrancy.github.io/bounty-gate-live/

## Try it in 10 seconds
1. Click **BUILD BREAK itself** — the hackathon's own page, gated live.
2. Paste any program you are considering and **RUN THE GATE**; the verdict
   card lands on the board for every visitor at once (open a second tab).
3. Read the per-signal reasons, then vote **▲ agree** if the gate is right.

## The gate (fixed weights, `src/gate.js`)
| Signal | Points | Why |
|---|---|---|
| Reward stated | +18 | Vague promises don't pay |
| Escrow / locked funds | +18 | Payout shouldn't depend on goodwill |
| Payer track record | +14 | Past winners = payer has paid before |
| Scope explicit | +14 | Valid work must be *eligible* work |
| Deadline stated | +10 | You can't plan a race without a finish |
| KYC gate | −12 | Budget time, or walk away |
| Stake / deposit / pay-to-enter | −22 | Classic trap shape. Free stays free |
| Credit card required | −10 | Up-front card = up-front risk |

Verdict: **GAS ≥ 62 · CHECK 42–61 · SKIP < 42**. Every signal prints its
reason on the card. Same page in → same score out (tested).

## Stack (BUILD BREAK partners)
- **Convex** — realtime board: `convex/gateApi.ts` (`board` query subscribes
  every visitor; `analyze` action; `vote` mutation), schema in
  `convex/schema.ts`. A verdict submitted in one browser appears in all
  others instantly.
- **Firecrawl** — scrapes the program page to clean markdown inside the
  Convex action (`api.firecrawl.dev/v1/scrape`, key via Convex env
  `FIRECRAWL_API_KEY`). If no key is configured the action falls back to a
  direct fetch and the card honestly says `scraped via direct`.

## Run it
```bash
npm install
npx convex dev          # backend (anonymous local or your account)
npm run dev             # frontend
npm test                # gate engine tests (8)
```

## Honest limits
The gate reads the program's own page; it cannot see private payout
history, and a well-written scam page can score well. It is a gate, not a
guarantee — the first 10 seconds of due diligence, automated.

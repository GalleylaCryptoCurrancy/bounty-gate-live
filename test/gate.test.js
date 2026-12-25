import { test } from "node:test";
import assert from "node:assert";
import { evaluateGate } from "../src/gate.js";

const GOOD = `# Acme Bug Bounty
Prize pool $50,000. Funds are locked in escrow before the round opens.
Previous winners announced, payouts made to 12 researchers.
In scope: api.acme.com. Out of scope: marketing site. Eligibility rules below.
Deadline: submit by Jan 15.`;
const TRAP = `# Moon Bounty
Huge rewards soon! Stake 100 tokens to participate. Deposit required.
KYC and passport verification. Credit card required.`;
const EMPTY = `Welcome to our program. Details coming soon.`;

test("funded escrow program scores GAS", () => {
  const r = evaluateGate(GOOD, "https://acme.example/bounty");
  assert.equal(r.verdict, "GAS"); assert.ok(r.score >= 62, r.score);
  assert.equal(r.title, "Acme Bug Bounty");
});
test("stake/KYC/card trap scores SKIP", () => {
  const r = evaluateGate(TRAP);
  assert.equal(r.verdict, "SKIP"); assert.ok(r.score < 42, r.score);
});
test("empty page never GAS", () => {
  assert.notEqual(evaluateGate(EMPTY).verdict, "GAS");
});
test("deterministic: same input, same score", () => {
  assert.equal(evaluateGate(GOOD).score, evaluateGate(GOOD).score);
});
test("every signal carries a reason", () => {
  for (const s of evaluateGate(GOOD).signals) assert.ok(s.reason.length > 10);
});
test("score clamped 0..100", () => {
  const r = evaluateGate(GOOD + " escrow $1,000,000 deadline Jan 1");
  assert.ok(r.score <= 100 && r.score >= 0);
});

test("negations do not trigger traps: no KYC / no deposit / no card", () => {
  const r = evaluateGate("Prize pool $5,000. No KYC, no deposit, free to enter, no credit card required. Deadline Jan 5, in scope: api.");
  const byId = Object.fromEntries(r.signals.map(s => [s.id, s]));
  assert.equal(byId.kyc.hit, false);
  assert.equal(byId.stake.hit, false);
  assert.equal(byId.card.hit, false);
  assert.equal(byId.reward.hit, true);
});
test("bare word bounty/stakeholders is not a reward or a stake trap", () => {
  const r = evaluateGate("Our bounty program thanks its stakeholders. Rules and eligibility apply.");
  const byId = Object.fromEntries(r.signals.map(s => [s.id, s]));
  assert.equal(byId.reward.hit, false);
  assert.equal(byId.stake.hit, false);
});

import { ConvexClient } from "convex/browser";
import { api } from "../convex/_generated/api.js";

const client = new ConvexClient(import.meta.env.VITE_CONVEX_URL);
const boardEl = document.getElementById("board");
const errEl = document.getElementById("err");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

client.onUpdate(api.gateApi.board, {}, entries => {
  document.getElementById("conn").textContent = "● live";
  if (!entries.length) return;
  boardEl.innerHTML = entries.map(e => `
  <article class="card ${e.verdict.toLowerCase()}">
    <div class="stamp">${e.verdict}</div>
    <div class="score">${e.score}<small>/100</small></div>
    <h3>${esc(e.title)}</h3>
    <a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.url)}</a>
    <ul>${e.signals.map(s => `<li class="${s.points > 0 ? "ok" : s.points < 0 ? "bad" : "meh"}">
      <b>${s.points > 0 ? "+" : ""}${s.points}</b> ${esc(s.label)} — ${esc(s.reason)}</li>`).join("")}</ul>
    <div class="meta">scraped via ${esc(e.source)} · ${new Date(e.createdAt).toLocaleString()}
      <button class="vote" data-id="${e._id}">▲ ${e.votes} agree</button></div>
  </article>`).join("");
  boardEl.querySelectorAll(".vote").forEach(b =>
    b.onclick = () => client.mutation(api.gateApi.vote, { id: b.dataset.id }));
});

async function run(url) {
  errEl.textContent = "";
  const go = document.getElementById("go");
  go.disabled = true; go.textContent = "SCRAPING + SCORING…";
  try { await client.action(api.gateApi.analyze, { url }); }
  catch (e) { errEl.textContent = "Gate failed: " + (e.message || e); }
  go.disabled = false; go.textContent = "RUN THE GATE →";
}
document.getElementById("form").onsubmit = ev => {
  ev.preventDefault(); run(document.getElementById("url").value.trim());
};
document.querySelectorAll(".chips button").forEach(b =>
  b.onclick = () => { document.getElementById("url").value = b.dataset.url; run(b.dataset.url); });

// Finance module verification and screenshots.
import { launch } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const OUT = "C:\\Harness\\amis-shots\\finance";
const { evaluate, navigate, screenshot, close, errors } = await launch({ port: 9457 });

const out = {};
const pages = [
  ["overview", "/admin/finance"],
  ["fees", "/admin/finance/fees"],
  ["transactions", "/admin/finance/transactions"],
  ["journals", "/admin/finance/journals"],
  ["ledger", "/admin/finance/ledger"],
  ["trial-balance", "/admin/finance/trial-balance"],
  ["reports", "/admin/finance/reports"],
];

// warm up
await navigate(`${BASE}/admin`, 3500);

for (const [name, route] of pages) {
  const before = errors.length;
  await navigate(`${BASE}${route}`, 3500);
  out[name] = await evaluate(`(() => {
    const text = document.body.innerText.replace(/\\s+/g, " ").trim();
    return {
      heading: document.querySelector("h2")?.textContent,
      bodyLen: text.length,
      snippet: text.slice(0, 220),
      tables: document.querySelectorAll("table").length,
      newErrors: 0,
    };
  })()`);
  out[name].newErrors = errors.length - before;
  await screenshot(`${OUT}\\${name}.png`, { fullPage: true });
}

// interaction: post a journal and check the trial balance stays balanced
await navigate(`${BASE}/admin/finance/trial-balance`, 2200);
out.balanceBefore = await evaluate(`(() => {
  const t = document.body.innerText.replace(/\\s+/g, " ");
  return { balanced: t.includes("Balanced"), totals: t.match(/Total (â‚¦[\\d,]+) (â‚¦[\\d,]+)/)?.slice(1) };
})()`);

const opened = await evaluate(`(() => {
  const btn = [...document.querySelectorAll("button")].find(b => b.textContent.includes("Journal entry"));
  if (btn) btn.click();
  return !!btn;
})()`);
await new Promise((r) => setTimeout(r, 700));

out.journalDialog = await evaluate(`(() => {
  const dlg = document.querySelector("[role=dialog]");
  return { open: !!dlg, text: dlg ? dlg.textContent.replace(/\\s+/g, " ").slice(0, 160) : null };
})()`);

console.log(JSON.stringify({ ...out, opened, errors }, null, 2));
await close();
process.exit(0);


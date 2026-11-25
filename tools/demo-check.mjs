// Verify the exact clicks in the 10-step demo script.
import { launch } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const { evaluate, navigate, close, errors } = await launch({ port: 9454 });

const out = {};
const H = `
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim();
  const press = (el) => { if (!el) return false;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
    el.click(); return true; };
  const byText = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent) === t);
  const byTextInc = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent).includes(t));
  const toastText = () => [...document.querySelectorAll("[data-sonner-toast]")].map(t => clean(t.textContent)).join(" || ");
`;

// Step 7: subscription page, pay the due invoice
await navigate(`${BASE}/admin/billing`, 2200);
out.billing = await evaluate(`(async () => {
  ${H}
  const rows = [...document.querySelectorAll("table tbody tr")];
  const dueRow = rows.find(r => clean(r.textContent).includes("Second Term"));
  const payBtn = dueRow && [...dueRow.querySelectorAll("button")].find(b => /Pay/.test(b.textContent));
  const before = dueRow ? clean(dueRow.textContent) : null;
  payBtn && press(payBtn);
  await new Promise(r=>setTimeout(r,1900));
  const after = dueRow ? clean(dueRow.textContent) : null;
  return { found: !!payBtn, before, after, toast: toastText(), dueNow: clean(document.body.innerText).match(/Due now\\s*(₦[\\d,]+)/)?.[1] };
})()`);

// Step 8: results — select class + term, then process
await navigate(`${BASE}/admin/results`, 2200);
out.results = await evaluate(`(async () => {
  ${H}
  const pick = async (triggerText, optionText) => {
    const trig = [...document.querySelectorAll("button[role=combobox]")].find(b => clean(b.textContent).includes(triggerText));
    if (!trig) return "no-trigger";
    press(trig);
    await new Promise(r=>setTimeout(r,350));
    const opt = [...document.querySelectorAll("[role=option]")].find(o => clean(o.textContent) === optionText);
    if (!opt) return "no-option";
    press(opt);
    await new Promise(r=>setTimeout(r,450));
    return "ok";
  };
  const a = await pick("Select a class", "Basic 1");
  const b = await pick("Select a term", "First Term 2024/2025");
  const inputs = document.querySelectorAll("table input").length;
  const processBtn = byTextInc("button", "Process results");
  processBtn && press(processBtn);
  await new Promise(r=>setTimeout(r,900));
  const alert = [...document.querySelectorAll("[role=alert]")].map(x=>clean(x.textContent)).join(" | ");
  return { a, b, inputs, clicked: !!processBtn, alert: alert.slice(0,180), toast: toastText() };
})()`);

// Step 9: analytics CSV export button exists
await navigate(`${BASE}/admin/analytics`, 2200);
out.analytics = await evaluate(`(() => {
  const clicks = [...document.querySelectorAll("button")].filter(b => (b.getAttribute("aria-label") || b.title || "").toLowerCase().includes("export") || b.querySelector("svg.lucide-download"));
  return { charts: document.querySelectorAll(".recharts-surface").length, exportButtons: clicks.length };
})()`);

console.log(JSON.stringify({ ...out, errors }, null, 2));
await close();
process.exit(0);

// Clean screenshots of the finance module from the seeded state.
import { launch } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const OUT = "C:\\Harness\\amis-shots\\finance2";
const { evaluate, navigate, screenshot, close, errors, viewport } = await launch({ port: 9462 });

const H = `
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim();
  const press = (el) => { if (!el) return false;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
    el.click(); return true; };
  const byTextInc = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent).includes(t));
`;

await navigate(`${BASE}/admin/finance`, 4000);
await screenshot(`${OUT}\\overview.png`, { fullPage: true });

for (const [name, tab] of [
  ["fees", "fees"],
  ["transactions", "transactions"],
  ["journals", "journals"],
  ["ledger", "ledger"],
  ["trial-balance", "trial-balance"],
  ["reports", "reports"],
]) {
  await navigate(`${BASE}/admin/finance/${tab}`, 2600);
  await screenshot(`${OUT}\\${name}.png`, { fullPage: true });
}

// Financial position report
await navigate(`${BASE}/admin/finance/reports`, 2600);
const bs = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Financial position"));
  await new Promise(r => setTimeout(r, 700));
  const t = document.body.innerText.replace(/\\s+/g, " ");
  return { balanced: t.includes("Assets equal liabilities and funds"), total: t.match(/Liabilities and funds (₦[\\d,]+)/)?.[1] };
})()`);
await screenshot(`${OUT}\\financial-position.png`, { fullPage: true });

// Journal dialog
await navigate(`${BASE}/admin/finance/journals`, 2600);
const dialog = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Journal entry"));
  await new Promise(r => setTimeout(r, 800));
  return !!document.querySelector("[role=dialog]");
})()`);
await screenshot(`${OUT}\\journal-dialog.png`);
await evaluate(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));`);

// Mobile
await viewport(390, 844, false);
await navigate(`${BASE}/admin/finance`, 2600);
const mobile = await evaluate(`({ innerWidth: window.innerWidth, scrollWidth: document.documentElement.scrollWidth })`);
await screenshot(`${OUT}\\overview-mobile.png`);
await navigate(`${BASE}/admin/finance/transactions`, 2200);
const mobileTx = await evaluate(`({ innerWidth: window.innerWidth, scrollWidth: document.documentElement.scrollWidth })`);

console.log(JSON.stringify({ bs, dialog, mobile, mobileTx, errors: errors.slice(-4) }, null, 2));
await close();
process.exit(0);

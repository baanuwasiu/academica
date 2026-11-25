// Post four entries and confirm each one persists; then check the books still balance.
import { launch } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const { evaluate, navigate, close, errors } = await launch({ port: 9460 });

const H = `
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim();
  const press = (el) => { if (!el) return false;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
    el.click(); return true; };
  const byTextInc = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent).includes(t));
  const setValue = (el, v) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const pick = async (comboIndex, optionText, root) => {
    const combos = [...root.querySelectorAll("button[role=combobox]")];
    const combo = combos[comboIndex];
    if (!combo) return "no-combo";
    press(combo);
    await new Promise(r => setTimeout(r, 350));
    const opt = [...document.querySelectorAll("[role=option]")].find(o => clean(o.textContent) === optionText);
    if (!opt) return "no-option";
    press(opt);
    await new Promise(r => setTimeout(r, 300));
    return "ok";
  };
  const stored = () => {
    const raw = localStorage.getItem("academica.finance.demo.v1");
    if (!raw) return { n: 0, last: [] };
    const s = JSON.parse(raw);
    return { n: s.transactions.length, last: s.transactions.slice(-4).map(t => t.ref) };
  };
`;

const out = {};

await navigate(`${BASE}/admin/finance`, 4000);
out.boot = await evaluate(`(() => ({ buttons: document.querySelectorAll("button").length, store: (() => { const r = localStorage.getItem("academica.finance.demo.v1"); return r ? JSON.parse(r).transactions.length : 0; })() }))()`);

// Journal
out.journal = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Journal entry"));
  await new Promise(r => setTimeout(r, 800));
  const dlg = document.querySelector("[role=dialog]");
  if (!dlg) return { error: "no dialog" };
  const inputs = [...dlg.querySelectorAll("input")];
  setValue(inputs[1], "Depreciation — computer room");
  await pick(0, "5090 · Depreciation", dlg);
  await pick(1, "1240 · Accumulated depreciation", dlg);
  const nums = [...dlg.querySelectorAll("input[inputmode=numeric]")];
  setValue(nums[0], "50000");
  setValue(nums[3], "50000");
  await new Promise(r => setTimeout(r, 400));
  press(byTextInc("button", "Post journal"));
  await new Promise(r => setTimeout(r, 900));
  return { closed: !document.querySelector("[role=dialog]"), store: stored() };
})()`);

// Fee payment
out.fee = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Record fee payment"));
  await new Promise(r => setTimeout(r, 800));
  const dlg = document.querySelector("[role=dialog]");
  if (!dlg) return { error: "no dialog" };
  const inputs = [...dlg.querySelectorAll("input")];
  setValue(inputs[0], "Amina Bello");
  setValue(inputs[1], "45000");
  press(byTextInc("button", "Post fee receipt"));
  await new Promise(r => setTimeout(r, 900));
  return { closed: !document.querySelector("[role=dialog]"), store: stored() };
})()`);

// Receipt
out.receipt = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Receipt"));
  await new Promise(r => setTimeout(r, 800));
  const dlg = document.querySelector("[role=dialog]");
  if (!dlg) return { error: "no dialog" };
  const inputs = [...dlg.querySelectorAll("input")];
  setValue(inputs[1], "PTA levy — second tranche");
  setValue(inputs[2], "PTA");
  setValue(inputs[3], "120000");
  press(byTextInc("button", "Post receipt"));
  await new Promise(r => setTimeout(r, 900));
  return { closed: !document.querySelector("[role=dialog]"), store: stored() };
})()`);

// Payment
out.payment = await evaluate(`(async () => {
  ${H}
  press(byTextInc("button", "Payment"));
  await new Promise(r => setTimeout(r, 800));
  const dlg = document.querySelector("[role=dialog]");
  if (!dlg) return { error: "no dialog" };
  const inputs = [...dlg.querySelectorAll("input")];
  setValue(inputs[1], "Generator diesel — December");
  setValue(inputs[2], "Total Energies");
  setValue(inputs[3], "85000");
  press(byTextInc("button", "Post payment"));
  await new Promise(r => setTimeout(r, 900));
  return { closed: !document.querySelector("[role=dialog]"), store: stored() };
})()`);

await navigate(`${BASE}/admin/finance/trial-balance`, 3000);
out.after = await evaluate(`(() => {
  const t = document.body.innerText.replace(/\\s+/g, " ");
  const store = JSON.parse(localStorage.getItem("academica.finance.demo.v1") || "{}");
  return {
    balanced: t.includes("Balanced"),
    totals: t.match(/Total (₦[\\d,]+) (₦[\\d,]+)/)?.slice(1),
    storedTx: store.transactions?.length,
    lastRefs: store.transactions?.slice(-4).map(t => t.ref),
  };
})()`);

console.log(JSON.stringify({ ...out, errors: errors.slice(-4) }, null, 2));
await close();
process.exit(0);

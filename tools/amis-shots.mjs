// Brand + parent portal verification: screenshots of the demonstration path.
import { launch, sleep } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const OUT = "C:\\Harness\\amis-shots";
const { evaluate, navigate, screenshot, close, errors, viewport } = await launch({ port: 9451 });

const out = {};
const helpers = `
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim();
  const press = (el) => {
    if (!el) return false;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
    el.click();
    return true;
  };
  const byText = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent) === t);
  const byTextInc = (sel, t) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent).includes(t));
`;

await navigate(`${BASE}/`, 2500);
out.landing = await evaluate(`({ h1: document.querySelector("h1")?.textContent, h2: [...document.querySelectorAll("h2")].map(h=>h.textContent.trim()).slice(0,6), buttons: [...document.querySelectorAll("button,a")].map(b=>b.textContent.trim()).filter(t=>t).slice(0,14), bodyLen: document.body.innerText.length })`);
await screenshot(`${OUT}\\01-landing.png`, { fullPage: true });

// parent lookup
await navigate(`${BASE}/parent`, 2000);
out.lookup = await evaluate(`({ h1: document.querySelector("h1")?.textContent, inputs: [...document.querySelectorAll("input")].map(i=>i.value), buttons: [...document.querySelectorAll("button")].map(b=>b.textContent.trim()).filter(Boolean) })`);
await screenshot(`${OUT}\\02-parent-lookup.png`, { fullPage: true });

// open demo ward
out.portal = await evaluate(`(async () => {
  ${helpers}
  const skip = byTextInc("button", "Skip");
  skip && press(skip);
  await new Promise(r=>setTimeout(r,900));
  return {
    ward: clean(document.querySelector("h1")?.textContent),
    tabs: [...document.querySelectorAll("[role=tab]")].map(t=>clean(t.textContent)),
    balance: clean(document.body.innerText).match(/Balance[^A-Z]{0,24}/)?.[0],
    tableRows: document.querySelectorAll("table tbody tr").length,
  };
})()`);
await screenshot(`${OUT}\\03-parent-results.png`, { fullPage: true });

// fees tab
out.fees = await evaluate(`(async () => {
  ${helpers}
  press(byText("[role=tab]", "Fees"));
  await new Promise(r=>setTimeout(r,700));
  return { text: clean(document.body.innerText).slice(0, 260), rows: document.querySelectorAll("table tbody tr").length };
})()`);
await screenshot(`${OUT}\\04-parent-fees.png`, { fullPage: true });

// pay dialog
out.pay = await evaluate(`(async () => {
  ${helpers}
  const payBtn = byTextInc("button", "Pay ₦");
  const has = !!payBtn;
  payBtn && press(payBtn);
  await new Promise(r=>setTimeout(r,600));
  const dlg = document.querySelector("[role=dialog]");
  return { opened: !!dlg, has, title: dlg ? clean(dlg.querySelector("h2")?.textContent) : null, text: dlg ? clean(dlg.textContent).slice(0,220) : null };
})()`);
await screenshot(`${OUT}\\05-parent-pay.png`);

out.paid = await evaluate(`(async () => {
  ${helpers}
  const dlg = document.querySelector("[role=dialog]");
  const btn = dlg && [...dlg.querySelectorAll("button")].find(b => /^Pay ₦/.test(clean(b.textContent)));
  btn && press(btn);
  await new Promise(r=>setTimeout(r,2200));
  const receipt = document.querySelector("[role=dialog]");
  return { receiptOpen: !!receipt, receiptText: receipt ? clean(receipt.textContent).slice(0,200) : null, body: clean(document.body.innerText).slice(0,180) };
})()`);
await screenshot(`${OUT}\\06-parent-receipt.png`);

// complaints
out.complaints = await evaluate(`(async () => {
  ${helpers}
  const close = document.querySelector("[role=dialog] button[aria-label=Close]");
  close && close.click();
  await new Promise(r=>setTimeout(r,400));
  press(byText("[role=tab]", "Complaints"));
  await new Promise(r=>setTimeout(r,700));
  const inputs = [...document.querySelectorAll("input,textarea")];
  const subj = inputs.find(i => i.id === "subject");
  const body = inputs.find(i => i.id === "body");
  if (subj) { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set; set.call(subj, "Bus arrived 20 minutes late on Tuesday"); subj.dispatchEvent(new Event("input",{bubbles:true})); }
  if (body) { const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value").set; set.call(body, "The Lekki route bus arrived at 7:10am instead of 6:50am. Please review the route timing."); body.dispatchEvent(new Event("input",{bubbles:true})); }
  await new Promise(r=>setTimeout(r,200));
  const submit = byTextInc("button", "Submit complaint");
  submit && press(submit);
  await new Promise(r=>setTimeout(r,900));
  return { cards: document.querySelectorAll(".rounded-lg.border").length, body: clean(document.body.innerText).slice(0,300) };
})()`);
await screenshot(`${OUT}\\07-parent-complaints.png`, { fullPage: true });

// admin billing
await navigate(`${BASE}/admin/billing`, 2200);
out.billing = await evaluate(`({ h2: document.querySelector("h2")?.textContent, amounts: [...document.querySelectorAll("p")].map(p=>p.textContent.trim()).filter(t=>t.includes("???")).slice(0,10), rows: document.querySelectorAll("table tbody tr").length })`);
await screenshot(`${OUT}\\08-admin-billing.png`, { fullPage: true });

// dashboard rebrand
await navigate(`${BASE}/admin`, 2200);
out.dashboard = await evaluate(`({ h2: document.querySelector("h2")?.textContent, brand: (document.querySelector("aside, [data-sidebar]")?.textContent || "").replace(/\\s+/g," ").trim().slice(0,80) })`);
await screenshot(`${OUT}\\09-admin-dashboard.png`, { fullPage: true });

// mobile parent
await viewport(390, 844, false);
await navigate(`${BASE}/parent`, 1800);
out.mobile = await evaluate(`(async () => {
  const skip = [...document.querySelectorAll("button")].find(b => /Skip/.test(b.textContent));
  skip && skip.click();
  await new Promise(r=>setTimeout(r,900));
  return { scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth };
})()`);
await screenshot(`${OUT}\\10-parent-mobile.png`);

console.log(JSON.stringify({ ...out, errors }, null, 2));
await close();
process.exit(0);


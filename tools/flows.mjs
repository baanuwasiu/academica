// Exercise the flows a presenter would actually run in a demo.
import { launch, sleep } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const { evaluate, navigate, close } = await launch({ port: 9447 });

const out = {};
const helpers = `
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim();
  const press = (el) => {
    if (!el) return false;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
    el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true }));
    el.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true }));
    el.click();
    return true;
  };
  const byText = (sel, text) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent) === text);
  const byTextInc = (sel, text) => [...document.querySelectorAll(sel)].find(e => clean(e.textContent).includes(text));
  const setValue = (el, value) => {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const rows = () => document.querySelectorAll("table tbody tr").length;
  const toastText = () => [...document.querySelectorAll("[data-sonner-toast], li[role=status]")].map(t => clean(t.textContent)).join(" || ");
`;

// ---------- 1. Students: search + pagination ----------
await navigate(`${BASE}/admin/students`, 2200);
out.students = await evaluate(`(async () => {
  ${helpers}
  const before = rows();
  const firstPage = [...document.querySelectorAll("table tbody tr")].map(r => clean(r.cells[3]?.textContent));
  const input = document.querySelector('input[placeholder^="Search students"]');
  setValue(input, "Chioma");
  await new Promise(r => setTimeout(r, 400));
  const afterSearch = [...document.querySelectorAll("table tbody tr")].map(r => clean(r.cells[3]?.textContent));
  setValue(input, "");
  await new Promise(r => setTimeout(r, 300));
  const next = byText("a,button", "2");
  press(next);
  await new Promise(r => setTimeout(r, 400));
  const page2 = [...document.querySelectorAll("table tbody tr")].map(r => clean(r.cells[3]?.textContent));
  return { before, firstPage, afterSearch, page2, footer: clean(document.body.innerText).match(/Showing[^.]{0,60}/)?.[0] };
})()`);

// ---------- 2. Add Student dialog ----------
out.addStudent = await evaluate(`(async () => {
  ${helpers}
  press(byText("button", "Add Student"));
  await new Promise(r => setTimeout(r, 600));
  const dialog = document.querySelector("[role=dialog]");
  const labels = dialog ? [...dialog.querySelectorAll("label")].map(l => clean(l.textContent)) : [];
  const tabs = dialog ? [...dialog.querySelectorAll("[role=tab]")].map(t => clean(t.textContent)) : [];
  const submit = dialog ? [...dialog.querySelectorAll("button")].map(b => clean(b.textContent)) : [];
  // try submitting empty to see validation
  const btn = dialog ? [...dialog.querySelectorAll("button")].find(b => /Register|Save|Submit/i.test(b.textContent)) : null;
  if (btn) press(btn);
  await new Promise(r => setTimeout(r, 500));
  const errors = dialog ? [...dialog.querySelectorAll("[role=alert], .text-destructive, p[id*=message]")].map(e => clean(e.textContent)).filter(Boolean) : [];
  return { open: !!dialog, title: dialog ? clean(dialog.querySelector("h2")?.textContent) : null, labels: labels.slice(0, 25), tabs, buttons: submit, validationErrors: [...new Set(errors)].slice(0, 8) };
})()`);

// close dialog
await evaluate(`(async () => { const d = document.querySelector("[role=dialog]"); const b = d && [...d.querySelectorAll("button")].find(x => x.getAttribute("aria-label") === "Close" || x.textContent === ""); if (b) b.click(); document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await new Promise(r=>setTimeout(r,300)); return true; })()`);

// ---------- 3. Session switch ----------
out.session = await evaluate(`(async () => {
  ${helpers}
  const num = () => [...document.querySelectorAll("h2,h3")].length;
  const dash = location.pathname;
  const beforeText = clean(document.body.innerText).slice(0, 200);
  // session dropdown trigger shows current session
  press(byText("button", "2025/2026"));
  await new Promise(r => setTimeout(r, 400));
  const opts = [...document.querySelectorAll("[role=option]")].map(o => clean(o.textContent));
  const target = [...document.querySelectorAll("[role=option]")].find(o => clean(o.textContent) === "2024/2025");
  if (target) press(target);
  await new Promise(r => setTimeout(r, 600));
  const afterText = clean(document.body.innerText).slice(0, 200);
  return { path: dash, options: opts, changed: beforeText !== afterText, headerAfter: [...document.querySelectorAll("button")].map(b=>clean(b.textContent)).filter(t=>/20\\d\\d/.test(t)) };
})()`);

// ---------- 4. Settings gear ----------
out.settings = await evaluate(`(async () => {
  ${helpers}
  const gear = [...document.querySelectorAll("button")].find(b => (b.getAttribute("title") || "").toLowerCase() === "settings" || b.querySelector("svg.lucide-settings"));
  press(gear);
  await new Promise(r => setTimeout(r, 400));
  const items = [...document.querySelectorAll("[role=menuitem]")].map(m => clean(m.textContent));
  const first = document.querySelector("[role=menuitem]");
  if (first) press(first);
  await new Promise(r => setTimeout(r, 700));
  const dialog = document.querySelector("[role=dialog]");
  return { items, openedDialog: !!dialog, dialogTitle: dialog ? clean(dialog.querySelector("h2")?.textContent) : null, toast: toastText() };
})()`);

// ---------- 5. Finance: generate invoice ----------
await navigate(`${BASE}/admin/finance`, 2200);
out.finance = await evaluate(`(async () => {
  ${helpers}
  const before = rows();
  const totalsBefore = clean(document.body.innerText).match(/Total Due[^A-Z]{0,30}/)?.[0];
  press(byTextInc("button", "Generate Invoice"));
  await new Promise(r => setTimeout(r, 700));
  const dialog = document.querySelector("[role=dialog]");
  const labels = dialog ? [...dialog.querySelectorAll("label")].map(l => clean(l.textContent)) : [];
  const buttons = dialog ? [...dialog.querySelectorAll("button")].map(b => clean(b.textContent)) : [];
  const inputs = dialog ? [...dialog.querySelectorAll("input")].map(i => i.placeholder || i.type) : [];
  const selects = dialog ? [...dialog.querySelectorAll("button[role=combobox]")].map(s => clean(s.textContent)) : [];
  return { before, totalsBefore, open: !!dialog, title: dialog ? clean(dialog.querySelector("h2")?.textContent) : null, labels, inputs, selects, buttons };
})()`);

console.log(JSON.stringify(out, null, 2));
await close();
process.exit(0);

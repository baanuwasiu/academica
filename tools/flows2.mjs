// Second pass: results processing, exams, academics, parent portal, login.
import { launch, sleep } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5199";
const { evaluate, navigate, close } = await launch({ port: 9448 });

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
  const pickSelect = async (triggerText, optionText) => {
    const trig = [...document.querySelectorAll("button[role=combobox]")].find(b => clean(b.textContent).includes(triggerText));
    if (!trig) return "no-trigger:" + triggerText;
    press(trig);
    await new Promise(r => setTimeout(r, 350));
    const opt = [...document.querySelectorAll("[role=option]")].find(o => clean(o.textContent) === optionText);
    if (!opt) return "no-option:" + optionText + " opts=" + [...document.querySelectorAll("[role=option]")].map(o=>clean(o.textContent)).join("|");
    press(opt);
    await new Promise(r => setTimeout(r, 500));
    return "ok";
  };
  const toastText = () => [...document.querySelectorAll("[data-sonner-toast]")].map(t => clean(t.textContent)).join(" || ");
`;

// ---------- Results ----------
await navigate(`${BASE}/admin/results`, 2200);
out.results = await evaluate(`(async () => {
  ${helpers}
  const sel1 = await pickSelect("Select a class", "Basic 1");
  const sel2 = await pickSelect("Select a term", "First Term 2024/2025");
  const inputs = document.querySelectorAll("table input").length;
  const rows = document.querySelectorAll("table tbody tr").length;
  const first = document.querySelector("table input");
  let typed = null;
  if (first) { setValue(first, "30"); await new Promise(r=>setTimeout(r,200)); typed = first.value; }
  const save = byTextInc("button", "Save Results");
  if (save) press(save);
  await new Promise(r=>setTimeout(r,600));
  const afterSave = toastText();
  return { sel1, sel2, inputs, rows, typed, afterSave, bodySnippet: clean(document.body.innerText).slice(0, 260) };
})()`);

out.processResults = await evaluate(`(async () => {
  ${helpers}
  const btn = byTextInc("button", "Process Results");
  press(btn);
  await new Promise(r=>setTimeout(r,700));
  const dialog = document.querySelector("[role=dialog]");
  const dialogText = dialog ? clean(dialog.textContent) : null;
  const pay = dialog && [...dialog.querySelectorAll("button")].find(b => /Pay Now/i.test(b.textContent));
  if (pay) press(pay);
  await new Promise(r=>setTimeout(r,2600));
  const alert = [...document.querySelectorAll("[role=alert]")].map(a=>clean(a.textContent)).join(" || ");
  return { dialogOpen: !!dialog, dialogText: dialogText?.slice(0, 400), afterAlert: alert.slice(0, 300), toasts: toastText() };
})()`);

// ---------- Examinations ----------
await navigate(`${BASE}/admin/examinations`, 2200);
out.exams = await evaluate(`(async () => {
  ${helpers}
  const tabs = [...document.querySelectorAll("[role=tab]")].map(t=>clean(t.textContent));
  press(byTextInc("button", "New Exam"));
  await new Promise(r=>setTimeout(r,700));
  const dlg = document.querySelector("[role=dialog]");
  return {
    tabs,
    dialogOpen: !!dlg,
    dialogTitle: dlg ? clean(dlg.querySelector("h2")?.textContent) : null,
    fields: dlg ? [...dlg.querySelectorAll("label")].map(l=>clean(l.textContent)) : [],
    buttons: dlg ? [...dlg.querySelectorAll("button")].map(b=>clean(b.textContent)).filter(Boolean) : [],
    rows: document.querySelectorAll("table tbody tr").length
  };
})()`);

out.grading = await evaluate(`(async () => {
  ${helpers}
  const esc = () => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  esc(); await new Promise(r=>setTimeout(r,300));
  const tab = byText("[role=tab]", "Grading System");
  if (tab) press(tab);
  await new Promise(r=>setTimeout(r,600));
  const inputs = [...document.querySelectorAll("table input, input[type=text], input[type=number]")].map(i => ({ ph: i.placeholder, v: i.value }));
  return { inputs: inputs.slice(0, 20), text: clean(document.body.innerText).slice(0, 300) };
})()`);

// ---------- Academics ----------
await navigate(`${BASE}/admin/academics`, 2200);
out.academics = await evaluate(`(async () => {
  ${helpers}
  const tabs = [...document.querySelectorAll("[role=tab]")].map(t=>clean(t.textContent));
  const addBtn = [...document.querySelectorAll("button")].map(b=>clean(b.textContent)).filter(t=>/Add/i.test(t));
  const rowsBefore = document.querySelectorAll("table tbody tr").length;
  if (addBtn.length) press(byTextInc("button", addBtn[0]));
  await new Promise(r=>setTimeout(r,700));
  const dlg = document.querySelector("[role=dialog]");
  return { tabs, addButtons: addBtn, rowsBefore, dialogOpen: !!dlg, dialogTitle: dlg ? clean(dlg.querySelector("h2")?.textContent) : null, fields: dlg ? [...dlg.querySelectorAll("label")].map(l=>clean(l.textContent)) : [] };
})()`);

// ---------- Parent portal ----------
await navigate(`${BASE}/parent/results`, 2200);
out.parent = await evaluate(`(async () => {
  ${helpers}
  return { text: clean(document.body.innerText).slice(0, 500), tables: document.querySelectorAll("table").length, buttons: [...document.querySelectorAll("button")].map(b=>clean(b.textContent)).filter(Boolean).slice(0, 20) };
})()`);

// ---------- Login ----------
await navigate(`${BASE}/staff-login`, 1800);
out.login = await evaluate(`(async () => {
  ${helpers}
  const inputs = [...document.querySelectorAll("input")];
  if (inputs[0]) setValue(inputs[0], "admin@brightfuture.com");
  if (inputs[1]) setValue(inputs[1], "password123");
  press(byTextInc("button", "Sign In"));
  await new Promise(r=>setTimeout(r,1600));
  return { url: location.href, body: clean(document.body.innerText).slice(0, 220), toasts: toastText() };
})()`);

console.log(JSON.stringify(out, null, 2));
await close();
process.exit(0);

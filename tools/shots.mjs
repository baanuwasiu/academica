// Visit every route, capture a screenshot, and record page text + console errors.
import { launch, sleep } from "./cdp.mjs";
import fs from "node:fs";

const BASE = "http://127.0.0.1:5199";
const OUT = "C:\\Harness\\academica\\audit\\screens";

const routes = [
  ["landing", "/"],
  ["school-signup", "/school-signup"],
  ["login", "/login"],
  ["staff-login", "/staff-login"],
  ["parent-login", "/parent-login"],
  ["admin-dashboard", "/admin"],
  ["admin-students", "/admin/students"],
  ["admin-academics", "/admin/academics"],
  ["admin-attendance", "/admin/attendance"],
  ["admin-timetable", "/admin/timetable"],
  ["admin-results", "/admin/results"],
  ["admin-examinations", "/admin/examinations"],
  ["admin-admissions", "/admin/admissions"],
  ["admin-finance", "/admin/finance"],
  ["admin-payroll", "/admin/payroll"],
  ["admin-hr", "/admin/hr"],
  ["admin-wellbeing", "/admin/wellbeing"],
  ["admin-facilities", "/admin/facilities"],
  ["admin-communication", "/admin/communication"],
  ["admin-analytics", "/admin/analytics"],
  ["admin-reports", "/admin/reports"],
  ["admin-users", "/admin/users"],
  ["parent-dashboard", "/parent/dashboard"],
  ["parent-results", "/parent/results"],
  ["parent-communication", "/parent/communication"],
];

fs.mkdirSync(OUT, { recursive: true });
const { evaluate, navigate, screenshot, close, errors, viewport } = await launch({ port: 9444 });

// warm up Vite's dependency optimisation so the first route is not captured mid-reload
await navigate(`${BASE}/`, 4000);

const report = [];
for (const [name, route] of routes) {
  const before = errors.length;
  await navigate(`${BASE}${route}`, 2000);
  const info = await evaluate(`(() => {
    const h = document.querySelector("h1, h2");
    return {
      title: document.title,
      heading: h ? h.textContent.trim() : null,
      bodyText: document.body.innerText.replace(/\\s+/g, " ").slice(0, 300),
      links: document.querySelectorAll("a").length,
      buttons: document.querySelectorAll("button").length,
      inputs: document.querySelectorAll("input,select,textarea").length,
      tables: document.querySelectorAll("table").length,
      charts: document.querySelectorAll(".recharts-surface").length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      docHeight: document.documentElement.scrollHeight,
    };
  })()`);
  await screenshot(`${OUT}\\${name}.png`, { fullPage: true });
  report.push({ name, route, ...info, newConsoleErrors: errors.slice(before) });
  console.log(`${name.padEnd(24)} ${String(info.heading).slice(0, 60)}`);
}

// mobile check on a few key pages
await viewport(390, 844, true);
const mobile = {};
for (const [name, route] of [["landing", "/"], ["admin-dashboard", "/admin"], ["admin-students", "/admin/students"]]) {
  await navigate(`${BASE}${route}`, 2000);
  await screenshot(`${OUT}\\mobile-${name}.png`);
  mobile[name] = await evaluate(`({ innerWidth: innerWidth, scrollWidth: document.documentElement.scrollWidth })`);
}

fs.writeFileSync("C:\\Harness\\academica\\audit\\routes.json", JSON.stringify({ report, mobile, errors }, null, 2));
console.log(JSON.stringify({ mobile, errors }, null, 2));
await close();
process.exit(0);

// Responsive check at a true 390px layout width.
import { launch } from "./cdp.mjs";

const { evaluate, navigate, close, viewport } = await launch({ port: 9450 });
const routes = ["/", "/admin", "/admin/students", "/admin/attendance", "/admin/results", "/admin/finance", "/parent/results"];
const out = {};
await viewport(390, 844, false);
for (const r of routes) {
  await navigate(`http://127.0.0.1:5199${r}`, 1800);
  out[r] = await evaluate(`({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    widest: (() => {
      let worst = null, max = 0;
      document.querySelectorAll("table, .card, main, section, div").forEach(el => {
        const w = el.scrollWidth;
        if (w > max && w > window.innerWidth + 2) { max = w; worst = el.tagName + "." + (el.className || "").toString().slice(0, 40); }
      });
      return { max, worst };
    })(),
  })`);
}
console.log(JSON.stringify(out, null, 2));
await close();
process.exit(0);

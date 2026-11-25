// Dump interactive elements of a page so we know what a demo can click.
import { launch } from "./cdp.mjs";

const url = process.argv[2];
const { evaluate, navigate, close } = await launch({ port: 9446 });
await navigate(url, 2500);
const info = await evaluate(`(() => {
  const clean = (s) => (s || "").replace(/\\s+/g, " ").trim().slice(0, 70);
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return {
    heading: clean(document.querySelector("h1,h2")?.textContent),
    buttons: [...document.querySelectorAll("button")].filter(vis).map(b => clean(b.textContent) || "[icon:" + (b.getAttribute("aria-label") || b.title || "?") + "]"),
    inputs: [...document.querySelectorAll("input,select,textarea")].filter(vis).map(i => ({ tag: i.tagName, type: i.type, placeholder: i.placeholder, value: i.value, aria: i.getAttribute("aria-label") })),
    tabs: [...document.querySelectorAll("[role=tab]")].filter(vis).map(t => clean(t.textContent) + (t.getAttribute("aria-selected") === "true" ? "*" : "")),
    sidebar: [...document.querySelectorAll("nav a, aside a")].map(a => clean(a.textContent)),
  };
})()`);
console.log(JSON.stringify(info, null, 2));
await close();
process.exit(0);

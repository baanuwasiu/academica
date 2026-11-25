// Verify the production build: routes resolve, images load, parent flow works.
import { launch } from "./cdp.mjs";

const BASE = "http://127.0.0.1:5200";
const { evaluate, navigate, close, errors, screenshot } = await launch({ port: 9452 });

const out = {};
await navigate(`${BASE}/`, 2000);
out.landing = await evaluate(`({ title: document.title, h1: document.querySelector("h1")?.textContent, brokenImages: [...document.images].filter(i=>!i.naturalWidth).map(i=>i.getAttribute("src")) })`);

await navigate(`${BASE}/parent`, 1600);
out.parent = await evaluate(`(async () => {
  const skip = [...document.querySelectorAll("button")].find(b => /Skip/.test(b.textContent));
  skip && skip.click();
  await new Promise(r=>setTimeout(r,800));
  return {
    ward: document.querySelector("h1")?.textContent,
    balance: (document.body.innerText.match(/BALANCE\\s*(₦[\\d,]+)/i) || [])[1],
    tabs: [...document.querySelectorAll("[role=tab]")].length,
  };
})()`);

await navigate(`${BASE}/admin/billing`, 1800);
out.billing = await evaluate(`({ h2: document.querySelector("h2")?.textContent, bodyLen: document.body.innerText.length })`);

await navigate(`${BASE}/admin`, 1800);
out.admin = await evaluate(`({ h2: document.querySelector("h2")?.textContent || document.querySelector("h1")?.textContent, bodyLen: document.body.innerText.length })`);

await navigate(`${BASE}/admin/nonexistent`, 1200);
out.fallback = await evaluate(`({ text: document.body.innerText.slice(0,80) })`);

await screenshot("C:\\Harness\\academica\\audit\\amis-shots\\11-prod-parent.png", { fullPage: true });
console.log(JSON.stringify({ ...out, errors }, null, 2));
await close();
process.exit(0);

// Single warmed-up screenshot.
import { launch } from "./cdp.mjs";

const url = process.argv[2];
const output = process.argv[3];
const full = process.argv[4] !== "viewport";
const { navigate, screenshot, close } = await launch({ port: 9453 });
await navigate(url, 3500);
await screenshot(output, { fullPage: full });
await close();
console.log("saved", output);
process.exit(0);

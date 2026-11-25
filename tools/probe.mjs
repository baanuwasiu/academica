// Deep-probe a single page: DOM size, React error boundary text, console output.
import { launch, sleep } from "./cdp.mjs";

const url = process.argv[2] || "http://127.0.0.1:5199/";
const { send, evaluate, navigate, close, errors } = await launch({ port: 9445 });
await send("Log.enable");

const logs = [];
// capture console via Runtime events already; add exceptions
await navigate(url, 2500);

const dom = await evaluate(`(() => {
  const root = document.getElementById("root");
  return {
    rootChildren: root ? root.children.length : -1,
    rootHTML: root ? root.innerHTML.slice(0, 600) : null,
    bodyTextLen: document.body.innerText.length,
    reactRoot: !!root?._reactRootContainer,
    scripts: [...document.querySelectorAll("script")].map(s => s.src || "inline"),
  };
})()`);

console.log(JSON.stringify({ url, dom, errors }, null, 2));
await sleep(500);
await close();
process.exit(0);

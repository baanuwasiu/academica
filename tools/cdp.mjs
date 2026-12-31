// Minimal Chrome DevTools Protocol driver (no dependencies).
// Used to screenshot and exercise the Academica app during assessment.
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

export async function launch({ port = 9444, profile = "C:\\Harness\\work\\academica\\chrome-profile" } = {}) {
  fs.rmSync(profile, { recursive: true, force: true });
  fs.mkdirSync(profile, { recursive: true });
  const chrome = spawn(CHROME, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--no-first-run",
    "--disable-crash-reporter",
    "--disable-breakpad",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--lang=en-US",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ], { stdio: "ignore" });

  const version = await waitFor(async () => {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      return r.ok ? r.json() : null;
    } catch { return null; }
  }, 20000);

  const created = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" });
  const target = await created.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let nextId = 1;
  const pending = new Map();
  const errors = [];
  const netFailures = [];

  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
    if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params.exceptionDetails;
      errors.push(`${d.text} ${d.exception?.description || ""}`.trim());
    }
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      errors.push(msg.params.args.map(a => a.value ?? a.description ?? "").join(" "));
    }
    if (msg.method === "Network.loadingFailed" && !msg.params.canceled) {
      netFailures.push(msg.params.errorText);
    }
  };

  const send = (method, params = {}) => {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
  };

  await send("Runtime.enable");
  await send("Page.enable");
  await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description || ""));
    }
    return r.result.value;
  };

  const navigate = async (url, settle = 900) => {
    await send("Page.navigate", { url });
    await sleep(settle);
  };

  const viewport = async (width, height, mobile = false) => {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  };

  const screenshot = async (file, { fullPage = false } = {}) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    let clip;
    if (fullPage) {
      const m = await send("Page.getLayoutMetrics");
      const h = Math.min(Math.ceil(m.cssContentSize.height), 6000);
      clip = { x: 0, y: 0, width: 1440, height: h, scale: 1 };
    }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: fullPage, ...(clip ? { clip } : {}) });
    fs.writeFileSync(file, Buffer.from(r.data, "base64"));
    return file;
  };

  const close = async () => {
    try { ws.close(); } catch {}
    chrome.kill();
    await sleep(300);
  };

  return { send, evaluate, navigate, screenshot, viewport, close, errors, netFailures, chrome };
}

export async function waitFor(fn, timeout = 15000, step = 150) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeout) {
    try { const v = await fn(); if (v) return v; } catch (e) { last = e; }
    await sleep(step);
  }
  throw last ?? new Error("timeout");
}

export { sleep };

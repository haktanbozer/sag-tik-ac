// Eklentiyi gerçek Chromium'da, engel koyan yerel bir sayfaya karşı dener.
// İzin penceresi otomatik tıklanamadığı için geçici kopyaya localhost izni eklenir.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const html = `<body oncontextmenu="return false" onselectstart="return false" oncopy="return false" style="user-select:none">
<p id="t">Merhaba</p><input id="i"><script>
const block = (e) => e.preventDefault();
for (const t of ["contextmenu", "copy", "selectstart"]) window.addEventListener(t, block, true);
document.addEventListener("keydown", (e) => { if (e.ctrlKey) block(e); });
</script>`;

async function probe(page) {
  const result = await page.evaluate(() => {
    getSelection().removeAllRanges();
    const fire = (el, e) => el.dispatchEvent(e);
    const opts = { bubbles: true, cancelable: true };
    const t = document.querySelector("#t");
    return {
      contextmenu: fire(t, new MouseEvent("contextmenu", opts)),
      selectstart: fire(t, new Event("selectstart", opts)),
      copy: fire(t, new ClipboardEvent("copy", opts)),
      ctrlC: fire(document.body, new KeyboardEvent("keydown", { ...opts, code: "KeyC", ctrlKey: true })),
    };
  });
  await page.dblclick("#t", { position: { x: 20, y: 8 } });
  result.selection = (await page.evaluate(() => getSelection().toString())).trim() === "Merhaba";
  await page.fill("#i", "");
  await page.type("#i", "abc");
  assert.equal(await page.inputValue("#i"), "abc", "normal yazma bozulmamalı");
  return result;
}

const all = (v) => ({ contextmenu: v, selectstart: v, copy: v, ctrlC: v, selection: v });

(async () => {
  const ext = fs.mkdtempSync(path.join(os.tmpdir(), "sag-tik-ac-"));
  for (const f of ["manifest.json", "background.js", "unlock.js", "unlock.css", "icons", "_locales"]) {
    fs.cpSync(path.join(root, f), path.join(ext, f), { recursive: true });
  }
  const manifestPath = path.join(ext, "manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath));
  manifest.host_permissions = ["http://localhost/*"];
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));

  const server = http.createServer((_, res) => {
    res.setHeader("content-type", "text/html; charset=utf-8");
    res.end(html);
  });
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/`;
  const context = await chromium.launchPersistentContext("", {
    // Başka bir tarayıcıda denemek için: BROWSER_PATH=/yol/msedge npm test
    ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : { channel: "chromium" }),
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
  });

  try {
    const worker = context.serviceWorkers()[0] || (await context.waitForEvent("serviceworker"));
    // İzin önceden verildiği için kurulumda oluşan kaydı bekleyip temizle.
    await worker.evaluate(async () => {
      while (!(await activeMatches()).length) await new Promise((r) => setTimeout(r, 50));
      await chrome.scripting.unregisterContentScripts();
    });
    const toggle = (granted) =>
      worker.evaluate(async (granted) => {
        const [tab] = await chrome.tabs.query({ url: "http://localhost/*" });
        await toggle(tab, sitePattern(tab.url), granted);
      }, granted);
    const check = async (name, expected) => {
      assert.deepEqual(await probe(page), all(expected), name);
      console.log("✓", name);
    };

    const page = await context.newPage();
    await page.goto(url);
    await check("eklenti kapalıyken site engelliyor", false);
    await toggle(false);
    await check("izin verilmeyince bir kerelik açılıyor", true);
    await page.reload();
    await check("bir kerelik açma yenilemede kalkıyor", false);
    const loaded = page.waitForEvent("load");
    await toggle(true);
    await loaded;
    await check("izin verilince açılıyor", true);
    await page.goto(url + "baska");
    await check("sitenin diğer sayfalarında da açık", true);
    await worker.evaluate(async () => {
      chrome.permissions.getAll = async () => ({ origins: [] });
      await sync();
    });
    await page.reload();
    await check("izin kalkınca engel geri geliyor", false);
  } finally {
    await context.close();
    server.close();
    fs.rmSync(ext, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

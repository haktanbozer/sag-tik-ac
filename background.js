// Bir sitenin açık olması = o site için kullanıcının verdiği host izni.
// Ayrı bir ayar kaydı tutulmaz; kayıtlı betik izin listesinden üretilir.
const ID = "unlock";

function sitePattern(url) {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) ? `${u.protocol}//${u.hostname}/*` : null;
  } catch {
    return null;
  }
}

async function activeMatches() {
  const [script] = await chrome.scripting.getRegisteredContentScripts({ ids: [ID] });
  return script?.matches ?? [];
}

async function sync() {
  const matches = (await chrome.permissions.getAll()).origins ?? [];
  const registered = (await activeMatches()).length > 0;
  if (!matches.length) {
    if (registered) await chrome.scripting.unregisterContentScripts({ ids: [ID] });
    return;
  }
  const script = {
    id: ID,
    matches,
    js: ["unlock.js"],
    css: ["unlock.css"],
    runAt: "document_start",
    allFrames: true,
    world: "MAIN",
  };
  if (registered) await chrome.scripting.updateContentScripts([script]);
  else await chrome.scripting.registerContentScripts([script]);
}

function badge(tabId, text, color = "#16803c") {
  chrome.action.setBadgeBackgroundColor({ tabId, color });
  chrome.action.setBadgeText({ tabId, text });
}

async function toggle(tab, pattern, granted) {
  if (!granted) {
    // Kalıcı izin verilmedi: yalnızca açık sayfada, bir kerelik uygula.
    const target = { tabId: tab.id };
    await chrome.scripting.insertCSS({ target, files: ["unlock.css"] });
    await chrome.scripting.executeScript({ target, files: ["unlock.js"], world: "MAIN" });
    badge(tab.id, "1x");
    return;
  }
  if ((await activeMatches()).includes(pattern)) {
    await chrome.permissions.remove({ origins: [pattern] });
  }
  await sync();
  await chrome.tabs.reload(tab.id);
}

chrome.action.onClicked.addListener(async (tab) => {
  const pattern = sitePattern(tab.url);
  if (!pattern) return badge(tab.id, "X", "#b42318"); // chrome:// vb.
  try {
    // Kullanıcı tıklaması geçerliyken istenmeli; izin zaten varsa pencere açılmaz.
    const granted = await chrome.permissions.request({ origins: [pattern] });
    await toggle(tab, pattern, granted);
  } catch (e) {
    console.error(e);
    badge(tab.id, "X", "#b42318"); // Chrome Web Mağazası gibi korumalı sayfalar
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
  if (!info.status) return;
  const pattern = sitePattern(tab.url);
  if (pattern && (await activeMatches()).includes(pattern)) badge(tabId, "ON");
});

chrome.permissions.onRemoved.addListener(sync);
chrome.runtime.onInstalled.addListener(sync); // güncellemede kayıtlar silinir

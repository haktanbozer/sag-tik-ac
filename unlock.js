(() => {
  if (window.__sagTikAc) return;
  Object.defineProperty(window, "__sagTikAc", { value: true });

  const always = new Set(["contextmenu", "selectstart", "copy", "cut"]);
  const keys = new Set(["KeyA", "KeyC", "KeyX", "KeyS", "KeyP", "KeyU"]);

  const isProtected = (e) =>
    always.has(e.type) ||
    (/^(mouse|pointer)(down|up)$/.test(e.type) && e.button === 2) ||
    (e.type === "keydown" &&
      (e.code === "F12" || ((e.ctrlKey || e.metaKey) && keys.has(e.code))));

  // Olay, sitenin dinleyicilerine ulaşmadan pencerede durdurulur.
  const stop = (e) => { if (isProtected(e)) e.stopImmediatePropagation(); };
  for (const type of [...always, "mousedown", "mouseup", "pointerdown", "pointerup", "keydown"]) {
    window.addEventListener(type, stop, true);
  }

  // Bizden önce eklenmiş bir dinleyici varsa engellemesi yine de işlemesin.
  const original = Event.prototype.preventDefault;
  Event.prototype.preventDefault = function () {
    if (!isProtected(this)) original.call(this);
  };
})();

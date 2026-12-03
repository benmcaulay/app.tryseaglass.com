// ../web/src/sw-register.js
var g = (
  /** @type {any} */
  globalThis
);
var inApp = !!(g.seaglassDesktop || g.chrome?.webview || g.webkit?.messageHandlers?.seaglass || g.SeaglassAndroid);
if ("serviceWorker" in navigator) {
  if (inApp) {
    navigator.serviceWorker.getRegistrations().then(async (regs) => {
      if (!regs.length) return;
      await Promise.all(regs.map((r) => r.unregister()));
      await caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k))));
      if (navigator.serviceWorker.controller) location.reload();
    }).catch(() => {
    });
  } else {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => had && location.reload(), { once: true });
    navigator.serviceWorker.register("sw.js").catch(() => {
    });
  }
}

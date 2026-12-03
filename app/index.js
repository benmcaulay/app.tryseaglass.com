// ../web/src/legacy-storage.js
var OLD = "lingua:";
var NEW = "seaglass:";
function migrateLegacyStorage(storage = globalThis.localStorage) {
  if (!storage) return 0;
  const old = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k?.startsWith(OLD)) old.push(k);
  }
  let moved = 0;
  for (const k of old) {
    const target = NEW + k.slice(OLD.length);
    if (storage.getItem(target) == null) {
      const value = storage.getItem(k);
      storage.setItem(target, k === OLD + "settings" ? renameEngine(value) : (
        /** @type {string} */
        value
      ));
      moved++;
    }
    storage.removeItem(k);
  }
  return moved;
}
function renameEngine(json) {
  try {
    const s = JSON.parse(
      /** @type {string} */
      json
    );
    if (s?.provider === "lingua") s.provider = "seaglass";
    return JSON.stringify(s);
  } catch {
    return (
      /** @type {string} */
      json
    );
  }
}

// ../web/src/index.js
migrateLegacyStorage();
var settings = JSON.parse(localStorage.getItem("seaglass:settings") ?? "null");
location.replace(settings?.onboarded || settings?.placedAt ? "review.html" : "welcome.html");

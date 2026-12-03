// ../../packages/core/capture.js
function encodeCapture({ text: text2, title = "", host: host2 = "", source = "app" }) {
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, text: text2, title, host: host2, source }));
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// ../web/src/share.js
var q = new URLSearchParams(location.search);
var text = [q.get("text"), q.get("title")].map((s) => (s ?? "").trim()).find(Boolean) ?? "";
var host = "a shared app";
try {
  if (q.get("url")) host = new URL(q.get("url")).hostname;
} catch {
}
location.replace(
  text ? `lesson.html?popup=1#${encodeCapture({ text, title: q.get("title") ?? "", host, source: "share" })}` : "learn.html"
);

// ../../packages/core/capture.js
function encodeCapture({ text: text2, title = "", host = "", source = "app" }) {
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, text: text2, title, host, source }));
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// ../web/src/learn.js
var form = document.getElementById("paste");
var text = (
  /** @type {HTMLTextAreaElement} */
  document.getElementById("text")
);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = text.value.trim();
  if (!t) return text.focus();
  location.href = `lesson.html?popup=1#${encodeCapture({ text: t, title: "", host: "your text", source: "paste" })}`;
});
text.focus();

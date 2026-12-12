// ../web/src/index.js
var settings = JSON.parse(localStorage.getItem("seaglass:settings") ?? "null");
location.replace(settings?.onboarded || settings?.placedAt ? "review.html" : "welcome.html");

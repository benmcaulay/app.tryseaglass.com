var SeaglassInstant = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../packages/core/instant.js
  var instant_exports = {};
  __export(instant_exports, {
    DICT_LANGS: () => DICT_LANGS,
    LEVEL_TARGET: () => LEVEL_TARGET,
    instantCards: () => instantCards,
    loadDict: () => loadDict,
    segment: () => segment,
    toneMarks: () => toneMarks
  });
  var TONES = { a: "\u0101\xE1\u01CE\xE0a", e: "\u0113\xE9\u011B\xE8e", i: "\u012B\xED\u01D0\xECi", o: "\u014D\xF3\u01D2\xF2o", u: "\u016B\xFA\u01D4\xF9u", \u00FC: "\u01D6\u01D8\u01DA\u01DC\xFC" };
  function toneMarks(numbered) {
    return numbered.split(" ").map((syl, n) => {
      const sep = n > 0 && /^[aeoAEO]/.test(syl) ? "'" : "";
      return sep + mark(syl);
    }).join("");
  }
  function mark(syl) {
    const m = /^([A-Za-z:üÜ]+)([1-5])$/.exec(syl);
    if (!m) return syl.replace(/u:/g, "\xFC").replace(/U:/g, "\xDC");
    let [, s, tone] = m;
    s = s.replace(/u:/g, "\xFC").replace(/U:/g, "\xDC").replace(/v/g, "\xFC");
    const t = Number(tone) - 1;
    if (t === 4) return s;
    const lower = s.toLowerCase();
    let i = lower.search(/[ae]/);
    if (i < 0) i = lower.indexOf("ou");
    if (i < 0) {
      const vowels = [...lower.matchAll(/[iouü]/g)];
      i = vowels.length ? vowels[vowels.length - 1].index : -1;
    }
    if (i < 0) return s;
    const v = lower[i];
    const marked = TONES[v][t];
    return s.slice(0, i) + (s[i] === v ? marked : marked.toUpperCase()) + s.slice(i + 1);
  }
  var HAN = /[\u3400-\u9fff]/;
  var MAX_WORD = 4;
  function segment(text, dict) {
    const out = [];
    const chars = [...text];
    for (let i = 0; i < chars.length; ) {
      if (!HAN.test(chars[i])) {
        i++;
        continue;
      }
      let len = Math.min(MAX_WORD, chars.length - i);
      while (len > 1 && !dict.words[chars.slice(i, i + len).join("")]) len--;
      const w = chars.slice(i, i + len).join("");
      if (dict.words[w]) out.push(w);
      i += len;
    }
    return out;
  }
  function englishKeys(word) {
    const w = word.toLowerCase().replace(/[’']s$/, "");
    const keys = [w];
    if (w.endsWith("ies")) keys.push(`${w.slice(0, -3)}y`);
    if (w.endsWith("es")) keys.push(w.slice(0, -2));
    if (w.endsWith("s") && !w.endsWith("ss")) keys.push(w.slice(0, -1));
    if (w.endsWith("ing")) keys.push(w.slice(0, -3), `${w.slice(0, -3)}e`);
    if (w.endsWith("ed")) keys.push(w.slice(0, -2), w.slice(0, -1));
    return keys;
  }
  var LEVEL_TARGET = {
    new: 200,
    hsk1: 300,
    hsk2: 800,
    hsk3: 1500,
    hsk4: 3e3,
    hsk5: 6e3,
    hsk6: 12e3,
    advanced: 25e3,
    a1: 500,
    a2: 1e3,
    b1: 2e3,
    b2: 4e3,
    c1: 8e3,
    c2: 15e3
  };
  var ZH_STOP = new Set(
    "\u7684\u4E86\u662F\u6211\u4F60\u4ED6\u5979\u5B83\u4EEC\u5728\u6709\u4E0D\u8FD9\u90A3\u5C31\u4E5F\u90FD\u548C\u5417\u5427\u5462\u554A\u4E00\u4E2A".split("").concat(["\u6211\u4EEC", "\u4F60\u4EEC", "\u4ED6\u4EEC", "\u4EC0\u4E48", "\u6CA1\u6709", "\u4E00\u4E2A", "\u8FD9\u4E2A", "\u90A3\u4E2A"])
  );
  var NO_RANK = 6e4;
  var card = (dict, w, from) => {
    const [reading, meaning, rank = NO_RANK] = dict.words[w];
    return { word: w, reading: String(reading), meaning: String(meaning), rank: Number(rank) || NO_RANK, from };
  };
  function germanWord(token, dict) {
    for (const t of [token, token.toLowerCase(), token[0].toUpperCase() + token.slice(1)]) {
      if (dict.words[t]) return t;
      const lemma = dict.forms?.[t];
      if (lemma && dict.words[lemma]) return lemma;
    }
    return null;
  }
  function fromEnglish(text, dict, stop) {
    const out = [];
    for (const m of text.matchAll(/[A-Za-z][A-Za-z'’-]*/g)) {
      const token = m[0];
      if (stop.has(token.toLowerCase())) continue;
      const key = englishKeys(token).find((k) => dict.en[k] && !stop.has(k));
      if (key && dict.words[dict.en[key]]) out.push([token, dict.en[key]]);
    }
    return out;
  }
  function instantCards(text, dict, { level = "hsk1", known = /* @__PURE__ */ new Set(), max = 3 } = {}) {
    const target = LEVEL_TARGET[level] ?? LEVEL_TARGET.hsk1;
    const found = /* @__PURE__ */ new Map();
    const stop = new Set(dict.enStop);
    const add = (w, from) => {
      if (!found.has(w)) found.set(w, card(dict, w, from));
    };
    if (dict.pair.startsWith("zh")) {
      for (const w of segment(text, dict)) if (!ZH_STOP.has(w)) add(w, w);
      for (const [token, w] of fromEnglish(text, dict, stop)) if (!ZH_STOP.has(w)) add(w, token);
    } else {
      const own = new Set((dict.stop ?? []).map((w) => w.toLowerCase()));
      const tokens = [...text.matchAll(new RegExp("\\p{L}[\\p{L}'\u2019-]*", "gu"))].map((m) => m[0]);
      const native = tokens.filter((t) => t.length > 1 && !own.has(t.toLowerCase())).map((t) => [t, germanWord(t, dict)]);
      const english = fromEnglish(text, dict, stop);
      const nativeHits = native.filter(([, w]) => w).length;
      if (nativeHits >= english.length) {
        for (const [token, w] of native) if (w && !own.has(w.toLowerCase())) add(w, token);
      } else {
        for (const [token, w] of english) add(w, token);
      }
    }
    const grammar = (c) => stop.has(c.meaning.split(/[;,(]/)[0].trim().toLowerCase().replace(/^to /, "")) ? 0.8 : 0;
    const score = (c) => {
      const distance = Math.abs(Math.log(c.rank) - Math.log(target)) + grammar(c);
      const short = dict.pair.startsWith("zh") && [...c.word].length === 1 ? 0.6 : 0;
      const tooEasy = c.rank < target / 8 ? 1 : 0;
      return distance + short + tooEasy;
    };
    return [...found.values()].filter((c) => !known.has(c.word)).map((c, i) => ({ c, s: score(c), i })).sort((a, b) => a.s - b.s || a.i - b.i).slice(0, max).map(({ c }) => c);
  }
  var DICT_LANGS = ["zh", "de"];
  var loading = /* @__PURE__ */ new Map();
  function loadDict(fetchJson, lang = "zh") {
    const l = DICT_LANGS.includes(lang) ? lang : "zh";
    if (!loading.has(l))
      loading.set(
        l,
        fetchJson(`dict/${l}-en.json`).catch((e) => {
          loading.delete(l);
          throw e;
        })
      );
    return loading.get(l);
  }
  return __toCommonJS(instant_exports);
})();

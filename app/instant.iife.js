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
    dictFile: () => dictFile,
    instantCards: () => instantCards,
    loadDict: () => loadDict,
    segment: () => segment,
    toneMarks: () => toneMarks
  });

  // ../../packages/core/languages.js
  var CEFR = ["new", "a1", "a2", "b1", "b2", "c1", "c2"];
  var HSK = ["new", "hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6", "advanced"];
  var LANGUAGES = {
    zh: {
      name: "Chinese",
      nativeName: "\u4E2D\u6587",
      from: "en",
      speech: "zh-CN",
      ocr: ["zh-Hans", "en-US"],
      script: "cjk",
      levels: HSK,
      exercises: ["choice", "listen", "build", "pinyin"],
      joiner: "\u3001",
      reading: "pinyin with tone marks",
      rules: [
        "- Mandarin, in Simplified characters. The pinyin fields hold pinyin with tone marks.",
        '- Choice can also ask about pinyin. A fourth kind, "pinyin": type the pinyin of `say`, a word or two, using only known or just-taught words.'
      ].join("\n"),
      placement: "bank",
      sample: "\u6211\u6BCF\u5929\u65E9\u4E0A\u559D\u4E00\u676F\u5496\u5561\uFF0C\u7136\u540E\u5750\u5730\u94C1\u53BB\u4E0A\u73ED\u3002\u5468\u672B\u6211\u559C\u6B22\u8DDF\u670B\u53CB\u4E00\u8D77\u770B\u7535\u5F71\u3002"
    },
    de: {
      name: "German",
      nativeName: "Deutsch",
      from: "en",
      speech: "de-DE",
      ocr: ["de-DE", "en-US"],
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build"],
      joiner: ", ",
      reading: "for a noun, its article and plural; otherwise empty",
      rules: [
        '- Standard German spelling, nouns capitalized. For a noun, the pinyin field holds its article and plural ("der Tisch \xB7 die Tische"; "das Wochenende \xB7 die Wochenenden"); for other words leave it empty.',
        "- Teach gender with every noun. Teach case, verb position or separable verbs when the phrase turns on them. A choice exercise on der, die or das is a good one for a noun.",
        '- Never use the "pinyin" kind. Build tiles are German words, in order.'
      ].join("\n"),
      placement: "dict",
      sample: "Jeden Morgen trinke ich einen Kaffee und fahre dann mit der U-Bahn zur Arbeit. Am Wochenende gehe ich gern mit Freunden ins Kino."
    },
    // English for Chinese speakers (decided 2026-12-03): the first language taught from a language
    // other than English. Meanings, lessons and the interface are in Chinese.
    en: {
      name: "English",
      nativeName: "English",
      from: "zh",
      speech: "en-US",
      ocr: ["en-US", "zh-Hans"],
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build"],
      joiner: ", ",
      reading: "the word's pronunciation in IPA between slashes (/\u02C8\xE6pl/)",
      rules: [
        "- The learner is a Chinese speaker. Write every meaning, translation, note, exercise prompt, explanation and any option that isn't English in Simplified Chinese.",
        "- Standard American spelling. The pinyin field holds the IPA pronunciation between slashes.",
        "- Teach what Chinese speakers find hard when the phrase turns on it: articles (a, an, the), plural -s, verb tense and agreement, prepositions, and word order in questions. Teach a phrasal verb or collocation as one phrase.",
        '- Never use the "pinyin" kind. Build tiles are English words, in order.'
      ].join("\n"),
      placement: "dict",
      sample: "Every morning I drink a cup of coffee, then take the subway to work. On weekends I like to watch movies with my friends."
    }
  };
  var LANGUAGE_CODES = Object.keys(LANGUAGES);
  var dictFile = (code) => {
    const l = LANGUAGES[code] ? code : "zh";
    return `dict/${l}-${LANGUAGES[l].from}.json`;
  };
  var languageOf = (code) => LANGUAGES[code] ?? LANGUAGES.zh;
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

  // ../../packages/core/instant.js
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
  var ZH_STOP = new Set(
    "\u7684\u4E86\u662F\u6211\u4F60\u4ED6\u5979\u5B83\u4EEC\u5728\u6709\u4E0D\u8FD9\u90A3\u5C31\u4E5F\u90FD\u548C\u5417\u5427\u5462\u554A\u4E00\u4E2A".split("").concat(["\u6211\u4EEC", "\u4F60\u4EEC", "\u4ED6\u4EEC", "\u4EC0\u4E48", "\u6CA1\u6709", "\u4E00\u4E2A", "\u8FD9\u4E2A", "\u90A3\u4E2A"])
  );
  var NO_RANK = 6e4;
  var card = (dict, w, from) => {
    const [reading, meaning, rank = NO_RANK, pos] = dict.words[w];
    const c = { word: w, reading: String(reading), meaning: String(meaning), rank: Number(rank) || NO_RANK, from };
    if (pos) c.pos = String(pos);
    return c;
  };
  function spacedWord(token, dict) {
    for (const t of [token, token.toLowerCase(), token[0].toUpperCase() + token.slice(1)]) {
      if (dict.words[t]) return t;
      const lemma = dict.forms?.[t];
      if (lemma && dict.words[lemma]) return lemma;
    }
    return null;
  }
  function fromChinese(text, dict, stop) {
    return segment(text, { words: dict.en }).filter((w) => !stop.has(w) && dict.words[dict.en[w]]).map((w) => [w, dict.en[w]]);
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
    const [learning, learner] = dict.pair.split("-");
    const cjk = languageOf(learning).script === "cjk";
    const fromOwn = (t) => learner === "zh" ? fromChinese(t, dict, stop) : fromEnglish(t, dict, stop);
    if (cjk) {
      for (const w of segment(text, dict)) if (!ZH_STOP.has(w)) add(w, w);
      for (const [token, w] of fromEnglish(text, dict, stop)) if (!ZH_STOP.has(w)) add(w, token);
    } else {
      const own = new Set((dict.stop ?? []).map((w) => w.toLowerCase()));
      const tokens = [...text.matchAll(new RegExp("\\p{Script=Latin}[\\p{Script=Latin}'\u2019-]*", "gu"))].map((m) => m[0]);
      const native = tokens.filter((t) => t.length > 1 && !own.has(t.toLowerCase())).map((t) => [t, spacedWord(t, dict)]);
      const theirs = fromOwn(text);
      const nativeHits = native.filter(([, w]) => w).length;
      if (nativeHits >= theirs.length) {
        for (const [token, w] of native) if (w && !own.has(w.toLowerCase())) add(w, token);
      } else {
        for (const [token, w] of theirs) add(w, token);
      }
    }
    const grammar = (c) => stop.has(c.meaning.split(/[;,(]/)[0].trim().toLowerCase().replace(/^to /, "")) ? 0.8 : 0;
    const score = (c) => {
      const distance = Math.abs(Math.log(c.rank) - Math.log(target)) + grammar(c);
      const short = cjk && [...c.word].length === 1 ? 0.6 : 0;
      const tooEasy = c.rank < target / 8 ? 1 : 0;
      return distance + short + tooEasy;
    };
    return [...found.values()].filter((c) => !known.has(c.word)).map((c, i) => ({ c, s: score(c), i })).sort((a, b) => a.s - b.s || a.i - b.i).slice(0, max).map(({ c }) => c);
  }
  var DICT_LANGS = LANGUAGE_CODES;
  var loading = /* @__PURE__ */ new Map();
  function loadDict(fetchJson, lang = "zh") {
    const l = DICT_LANGS.includes(lang) ? lang : "zh";
    if (!loading.has(l))
      loading.set(
        l,
        fetchJson(dictFile(l)).catch((e) => {
          loading.delete(l);
          throw e;
        })
      );
    return loading.get(l);
  }
  return __toCommonJS(instant_exports);
})();

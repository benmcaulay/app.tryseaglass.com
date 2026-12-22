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
    fitSense: () => fitSense,
    instantCards: () => instantCards,
    lineDictFile: () => lineDictFile,
    loadDict: () => loadDict,
    loadLineDict: () => loadLineDict,
    markLine: () => markLine,
    segment: () => segment,
    toneMarks: () => toneMarks
  });

  // ../../packages/core/languages.js
  var CEFR = ["new", "a1", "a2", "b1", "b2", "c1", "c2"];
  var HSK = ["new", "hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6", "advanced"];
  var EN_USAGE = [
    "Don't call a form wrong or never said when native speakers use it; say which is more common or more formal instead. Many choices differ by variety (American, British) or register, and both are right.",
    "Collective nouns (staff, team, family): American English usually takes a singular verb (the staff was), British English often a plural one (the staff were). Both are correct.",
    '"Postpone" takes "until" or "to" before the new time (postponed until/to Friday); "on" would mean the day it was postponed.',
    '"Pull an all-nighter" is the usual idiom; "do an all-nighter" is also said, mostly in British English.',
    '"Grab lunch" means get lunch quickly or casually; "together" is only part of it with "with someone".',
    "An English adjective needs a linking verb only when it follows the subject (be, seem, look, feel, get, become: she looks tired); before a noun it needs none (a tired child).",
    "In IPA, mark the stress where dictionaries do: a verb like outpace is /\u02CCa\u028At\u02C8pe\u026As/, stressed on its second syllable."
  ];
  var LANGUAGES = {
    zh: {
      name: "Chinese",
      nativeName: "\u4E2D\u6587",
      from: "en",
      speech: "zh-CN",
      ocr: ["zh-Hans", "en-US"],
      script: "cjk",
      levels: HSK,
      // No translate: typing Chinese needs a Chinese keyboard many learners don't have yet; build
      // covers making a sentence.
      exercises: ["choice", "listen", "build", "pinyin", "match", "cloze", "dictation"],
      joiner: "\u3001",
      reading: "pinyin with tone marks",
      rules: [
        "- Mandarin, in Simplified characters. The pinyin fields hold pinyin with tone marks.",
        '- Choice can also ask about pinyin. A fourth kind, "pinyin": type the pinyin of `say`, a word or two, using only known or just-taught words.',
        "- Match can pair hanzi with their meanings or with their pinyin. Dictation's `answer` is the pinyin of `say`, with tone marks; the learner may type either."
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
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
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
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
      joiner: ", ",
      reading: "the word's pronunciation in IPA between slashes (/\u02C8\xE6pl/)",
      rules: [
        "- The learner is a Chinese speaker. Write every meaning, translation, note, exercise prompt, explanation and any option that isn't English in Simplified Chinese.",
        "- Standard American spelling. The pinyin field holds the IPA pronunciation between slashes.",
        "- Teach what Chinese speakers find hard when the phrase turns on it: articles (a, an, the), plural -s, verb tense and agreement, prepositions, and word order in questions. Teach a phrasal verb or collocation as one phrase.",
        '- Never use the "pinyin" kind. Build tiles are English words, in order.',
        ...EN_USAGE.map((u) => `- ${u}`)
      ].join("\n"),
      usage: EN_USAGE,
      placement: "dict",
      sample: "Every morning I drink a cup of coffee, then take the subway to work. On weekends I like to watch movies with my friends."
    },
    // Spanish, French and Japanese from English (2026-12-08).
    es: {
      name: "Spanish",
      nativeName: "Espa\xF1ol",
      from: "en",
      speech: "es-ES",
      ocr: ["es-ES", "en-US"],
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
      joiner: ", ",
      reading: "for a noun, its article and plural; otherwise empty",
      rules: [
        '- Standard Spanish spelling, accents included (s\xED and si, t\xFA and tu are different words). For a noun, the pinyin field holds its article and plural ("el libro \xB7 los libros"; "la casa \xB7 las casas"; "el agua \xB7 las aguas"); for other words leave it empty.',
        "- Where Spain and Latin America differ (vosotros, ordenador or computadora), teach the form the learner's moment uses and mention the other in the note.",
        "- Teach gender with every noun. Teach ser or estar, por or para, preterite or imperfect, or the subjunctive when the phrase turns on them. A choice exercise on el or la is a good one for a noun.",
        '- Never use the "pinyin" kind. Build tiles are Spanish words, in order.'
      ].join("\n"),
      placement: "dict",
      sample: "Cada ma\xF1ana tomo un caf\xE9 y luego voy al trabajo en metro. El fin de semana me gusta ir al cine con mis amigos."
    },
    fr: {
      name: "French",
      nativeName: "Fran\xE7ais",
      from: "en",
      speech: "fr-FR",
      ocr: ["fr-FR", "en-US"],
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
      joiner: ", ",
      reading: "for a noun, its article and plural; otherwise empty",
      rules: [
        `- Standard French spelling, accents included. For a noun, the pinyin field holds its article and plural ("le livre \xB7 les livres"; "la maison \xB7 les maisons"); before a vowel or a mute h, l' and the gender ("l'eau (f) \xB7 les eaux"); for other words leave it empty.`,
        "- Teach gender with every noun. Teach elision and liaison, pass\xE9 compos\xE9 or imparfait, \xEAtre or avoir as the helper verb, ne \u2026 pas, or tu or vous when the phrase turns on them. A choice exercise on le or la is a good one for a noun.",
        `- Never use the "pinyin" kind. Build tiles are French words, in order; an elided word keeps its apostrophe as its own tile (j', l', qu').`
      ].join("\n"),
      placement: "dict",
      sample: "Chaque matin, je bois un caf\xE9, puis je prends le m\xE9tro pour aller au travail. Le week-end, j'aime aller au cin\xE9ma avec mes amis."
    },
    ja: {
      name: "Japanese",
      nativeName: "\u65E5\u672C\u8A9E",
      from: "en",
      speech: "ja-JP",
      ocr: ["ja-JP", "en-US"],
      script: "cjk",
      levels: CEFR,
      // No translate or dictation: typing Japanese needs a Japanese keyboard, as for Chinese; build
      // covers making a sentence.
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: "\u3001",
      reading: "the reading in hiragana, then its romaji in brackets: \u305F\u3079\u308B (taberu)",
      rules: [
        "- Standard Japanese in the usual mix of kanji and kana, in the polite \u3067\u3059/\u307E\u3059 form unless the learner's moment is casual.",
        '- The pinyin field holds the reading in hiragana (katakana for a katakana word), then its romaji in brackets: "\u305F\u3079\u308B (taberu)", "\u30B3\u30FC\u30D2\u30FC (koohii)". Romaji is Hepburn as the app writes it: shi, chi, tsu, long vowels written out (toukyou), and the particles \u306F, \u3078 and \u3092 as wa, e and o.',
        "- Teach a verb or adjective in its dictionary form, with the form the phrase uses in the note. Teach particles (\u306F or \u304C, \u306B, \u3067, \u3092), verb forms (\u307E\u3059, \u3066, \u306A\u3044) and politeness when the phrase turns on them.",
        '- Choice can also ask about a reading, and match can pair words with their meanings or their readings. Never use the "pinyin" kind. Build tiles are words and particles, in order (\u516C\u5712 / \u3092 / \u6563\u6B69\u3057\u307E\u3059).'
      ].join("\n"),
      placement: "dict",
      sample: "\u6BCE\u671D\u30B3\u30FC\u30D2\u30FC\u3092\u4E00\u676F\u98F2\u3093\u3067\u304B\u3089\u3001\u96FB\u8ECA\u3067\u4F1A\u793E\u306B\u884C\u304D\u307E\u3059\u3002\u9031\u672B\u306F\u53CB\u9054\u3068\u6620\u753B\u3092\u898B\u308B\u306E\u304C\u597D\u304D\u3067\u3059\u3002"
    },
    // Hindi from English (queue Q3, 2026-12-12). Devanagari, words split on spaces; the reading
    // line is a romanization, because many learners start before they can read the script. No
    // typed answers (translate, dictation): typing Devanagari needs a keyboard most learners don't
    // have, as for Chinese and Japanese.
    hi: {
      name: "Hindi",
      nativeName: "\u0939\u093F\u0928\u094D\u0926\u0940",
      from: "en",
      speech: "hi-IN",
      ocr: ["hi-IN", "en-US"],
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: ", ",
      reading: "the word romanized (\u0101 \u012B \u016B for long vowels, \u1E6D \u1E0D \u1E5B \u1E47 for retroflex sounds, \u1E41 for a nasal vowel), and for a noun its gender: kit\u0101b (f)",
      rules: [
        "- Standard Hindi in Devanagari, everyday register (\u092C\u093E\u0924, \u0938\u0935\u093E\u0932, \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 as people say them; formal Sanskrit-derived words only when the learner's moment uses them, with the everyday word in the note). Sentences end with the danda (\u0964).",
        '- The pinyin field holds the romanization: long vowels \u0101 \u012B \u016B, retroflex \u1E6D \u1E6Dh \u1E0D \u1E0Dh \u1E5B \u1E47, \u015B and \u1E63, a nasal vowel as \u1E41 (\u092E\u0948\u0902 mai\u1E41, \u0939\u0942\u0901 h\u016B\u1E41), and the silent final or middle a dropped as it is said (\u0915\u092E\u0930\u093E kamr\u0101, \u0938\u092E\u091D\u0928\u093E samajhn\u0101). For a noun, add its gender: "kit\u0101b (f)", "kamr\u0101 (m)".',
        "- Teach gender with every noun, and the agreement it causes (\u0905\u091A\u094D\u091B\u093E/\u0905\u091A\u094D\u091B\u0940/\u0905\u091A\u094D\u091B\u0947; \u0925\u093E/\u0925\u0940/\u0925\u0947). Teach the oblique case before a postposition, \u0928\u0947 with a transitive perfective verb, the dative subject (\u092E\u0941\u091D\u0947 \u2026 \u092A\u0938\u0902\u0926 \u0939\u0948), compound verbs and \u0906\u092A/\u0924\u0941\u092E/\u0924\u0942 when the phrase turns on them.",
        '- Never use the "pinyin" kind. Build tiles are Hindi words, in order, postpositions as their own tiles (\u0915\u092E\u0930\u0947 / \u092E\u0947\u0902; \u092E\u0948\u0902\u0928\u0947 is one word).'
      ].join("\n"),
      placement: "dict",
      sample: "\u092E\u0948\u0902 \u0939\u0930 \u0938\u0941\u092C\u0939 \u090F\u0915 \u0915\u092A \u091A\u093E\u092F \u092A\u0940\u0924\u093E \u0939\u0942\u0901 \u0914\u0930 \u092B\u093F\u0930 \u092E\u0947\u091F\u094D\u0930\u094B \u0938\u0947 \u0926\u092B\u093C\u094D\u0924\u0930 \u091C\u093E\u0924\u093E \u0939\u0942\u0901\u0964 \u0939\u092B\u093C\u094D\u0924\u0947 \u0915\u0947 \u0906\u0916\u093C\u093F\u0930 \u092E\u0947\u0902 \u092E\u0941\u091D\u0947 \u0926\u094B\u0938\u094D\u0924\u094B\u0902 \u0915\u0947 \u0938\u093E\u0925 \u092B\u093C\u093F\u0932\u094D\u092E \u0926\u0947\u0916\u0928\u093E \u092A\u0938\u0902\u0926 \u0939\u0948\u0964"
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

  // ../../packages/core/wordtype.js
  var WORD_TYPES = ["noun", "verb", "adj", "adv", "small"];
  function wordType(w) {
    if (!w) return null;
    if (WORD_TYPES.includes(
      /** @type {any} */
      w.pos
    )) return (
      /** @type {any} */
      w.pos
    );
    if ((w.lang === "es" || w.lang === "fr") && /^(el|la|le|l')\s?\S/i.test(w.pinyin ?? "")) return "noun";
    if (w.lang === "hi" && /\([mf]\)\s*$/.test(w.pinyin ?? "")) return "noun";
    if (w.lang === "de") {
      if (/^(der|die|das) /i.test(w.pinyin ?? "")) return "noun";
      if (new RegExp("^\\p{Lu}", "u").test(w.hanzi ?? "") && !/\s/.test(w.hanzi ?? "")) return "noun";
      if (new RegExp("^\\p{Ll}+(lich|ig|isch|bar|sam|haft|los|voll)$", "u").test(w.hanzi ?? "") && !/^to /i.test(w.meaning ?? "")) return "adj";
    }
    const m = String(w.meaning ?? "").trim().toLowerCase();
    if (/^to [a-z]/.test(m)) return "verb";
    if (/^\(?(classifier|measure word|(modal |grammatical |sentence-final )?particle|pronoun|conjunction|preposition)\b/.test(m))
      return "small";
    return null;
  }

  // ../../packages/core/romaji.js
  var BASE = {
    \u3042: "a",
    \u3044: "i",
    \u3046: "u",
    \u3048: "e",
    \u304A: "o",
    \u304B: "ka",
    \u304D: "ki",
    \u304F: "ku",
    \u3051: "ke",
    \u3053: "ko",
    \u304C: "ga",
    \u304E: "gi",
    \u3050: "gu",
    \u3052: "ge",
    \u3054: "go",
    \u3055: "sa",
    \u3057: "shi",
    \u3059: "su",
    \u305B: "se",
    \u305D: "so",
    \u3056: "za",
    \u3058: "ji",
    \u305A: "zu",
    \u305C: "ze",
    \u305E: "zo",
    \u305F: "ta",
    \u3061: "chi",
    \u3064: "tsu",
    \u3066: "te",
    \u3068: "to",
    \u3060: "da",
    \u3062: "ji",
    \u3065: "zu",
    \u3067: "de",
    \u3069: "do",
    \u306A: "na",
    \u306B: "ni",
    \u306C: "nu",
    \u306D: "ne",
    \u306E: "no",
    \u306F: "ha",
    \u3072: "hi",
    \u3075: "fu",
    \u3078: "he",
    \u307B: "ho",
    \u3070: "ba",
    \u3073: "bi",
    \u3076: "bu",
    \u3079: "be",
    \u307C: "bo",
    \u3071: "pa",
    \u3074: "pi",
    \u3077: "pu",
    \u307A: "pe",
    \u307D: "po",
    \u307E: "ma",
    \u307F: "mi",
    \u3080: "mu",
    \u3081: "me",
    \u3082: "mo",
    \u3084: "ya",
    \u3086: "yu",
    \u3088: "yo",
    \u3089: "ra",
    \u308A: "ri",
    \u308B: "ru",
    \u308C: "re",
    \u308D: "ro",
    \u308F: "wa",
    \u3090: "i",
    \u3091: "e",
    \u3092: "o",
    \u3093: "n",
    \u3094: "vu",
    \u3041: "a",
    \u3043: "i",
    \u3045: "u",
    \u3047: "e",
    \u3049: "o",
    \u3083: "ya",
    \u3085: "yu",
    \u3087: "yo",
    \u308E: "wa"
  };
  var PAIRS = {
    \u3057\u3083: "sha",
    \u3057\u3085: "shu",
    \u3057\u3047: "she",
    \u3057\u3087: "sho",
    \u3058\u3083: "ja",
    \u3058\u3085: "ju",
    \u3058\u3047: "je",
    \u3058\u3087: "jo",
    \u3061\u3083: "cha",
    \u3061\u3085: "chu",
    \u3061\u3047: "che",
    \u3061\u3087: "cho",
    \u3062\u3083: "ja",
    \u3062\u3085: "ju",
    \u3062\u3087: "jo",
    \u3075\u3041: "fa",
    \u3075\u3043: "fi",
    \u3075\u3047: "fe",
    \u3075\u3049: "fo",
    \u3066\u3043: "ti",
    \u3067\u3043: "di",
    \u3068\u3045: "tu",
    \u3069\u3045: "du",
    \u3046\u3043: "wi",
    \u3046\u3047: "we",
    \u3046\u3049: "wo",
    \u3094\u3041: "va",
    \u3094\u3043: "vi",
    \u3094\u3047: "ve",
    \u3094\u3049: "vo",
    \u3064\u3041: "tsa",
    \u3064\u3043: "tsi",
    \u3064\u3047: "tse",
    \u3064\u3049: "tso"
  };
  var SMALL_Y = { \u3083: "a", \u3085: "u", \u3087: "o" };
  var VOWEL = /[aeiou]$/;
  var hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
  function romaji(kana) {
    const s = [...hira(String(kana ?? ""))];
    let out = "";
    let double = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      const next = s[i + 1];
      let r;
      if (c === "\u3063") {
        double = true;
        continue;
      }
      if (c === "\u30FC") {
        out += VOWEL.exec(out)?.[0] ?? "";
        continue;
      }
      if (next && PAIRS[c + next]) {
        r = PAIRS[c + next];
        i++;
      } else if (next && SMALL_Y[next] && /i$/.test(BASE[c] ?? "") && c !== "\u3044") {
        r = BASE[c].slice(0, -1) + "y" + SMALL_Y[next];
        i++;
      } else r = BASE[c] ?? c;
      if (c === "\u3093" && next && /^[aeiouy]/.test(BASE[next] ?? "")) r = "n'";
      if (double) {
        r = r.startsWith("ch") ? `t${r}` : /^[a-z]/.test(r) && !VOWEL.test(r[0]) ? r[0] + r : r;
        double = false;
      }
      out += r;
    }
    return out;
  }
  var PARTICLE = { \u306F: "wa", \u3078: "e", \u3092: "o" };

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
  function fitSense(meaning, context) {
    if (!context || !meaning) return meaning;
    const lower = context.toLowerCase();
    const words = new Set(lower.match(new RegExp("\\p{L}[\\p{L}'\u2019-]*", "gu")) ?? []);
    const has = (w) => [w, `${w}s`, `${w}es`, `${w}d`, `${w}ed`, `${w}ing`, w.replace(/e$/, "ing")].some((f) => words.has(f));
    const fits = (alt) => {
      const k = alt.toLowerCase().replace(/^(to|a|an|the) /, "").trim();
      if (!k) return false;
      if (HAN.test(k)) return lower.includes(k);
      return k.split(/\s+/).every(has);
    };
    const senses = meaning.split(/;\s*/).map((sense2) => sense2.split(/,\s*/));
    const at = senses.findIndex((alts2) => alts2.some(fits));
    if (at < 0) return meaning;
    const alts = senses[at];
    const lead = alts.findIndex(fits);
    const sense = [alts[lead], ...alts.filter((_, i) => i !== lead)];
    return [sense, ...senses.filter((_, i) => i !== at)].map((a) => a.join(", ")).join("; ");
  }
  var ZH_STOP = new Set(
    "\u7684\u4E86\u662F\u6211\u4F60\u4ED6\u5979\u5B83\u4EEC\u5728\u6709\u4E0D\u8FD9\u90A3\u5C31\u4E5F\u90FD\u548C\u5417\u5427\u5462\u554A\u4E00\u4E2A".split("").concat(["\u6211\u4EEC", "\u4F60\u4EEC", "\u4ED6\u4EEC", "\u4EC0\u4E48", "\u6CA1\u6709", "\u4E00\u4E2A", "\u8FD9\u4E2A", "\u90A3\u4E2A"])
  );
  var NO_RANK = 6e4;
  var card = (dict, w, from) => {
    const [reading, meaning, rank = NO_RANK, pos] = dict.words[w];
    const read = dict.pair === "ja-en" && reading !== w ? `${reading} \xB7 ${romaji(String(reading))}` : dict.pair === "ja-en" ? romaji(String(reading)) : String(reading);
    const c = { word: w, reading: read, meaning: String(meaning), rank: Number(rank) || NO_RANK, from };
    if (pos) c.pos = String(pos);
    return c;
  };
  function spacedWord(token, dict, first = false) {
    const lower = token.toLowerCase();
    const order = first ? [lower, token] : [token, lower];
    for (const t of [...order, token[0].toUpperCase() + token.slice(1)]) {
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
  function instantCards(text, dict, { level = "hsk1", known = /* @__PURE__ */ new Set(), max = 3, entry, context } = {}) {
    if (entry && Object.hasOwn(dict.words, entry)) {
      const c = card(dict, entry, text.trim() || entry);
      return [{ ...c, meaning: fitSense(c.meaning, context) }];
    }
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
      const tokens = [...text.matchAll(/[\p{Script=Latin}\p{Script=Devanagari}][\p{Script=Latin}\p{Script=Devanagari}'’-]*/gu)].map((m) => ({
        t: m[0],
        first: /^[\s"„“'«»(-]*$|[.!?…:][\s"„“'«»)-]*$/u.test(text.slice(0, m.index))
      }));
      const native = tokens.filter(({ t }) => t.length > 1 && !own.has(t.toLowerCase())).map(({ t, first }) => [t, spacedWord(t, dict, first)]);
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
    return [...found.values()].filter((c) => !known.has(c.word)).map((c, i) => ({ c, s: score(c), i })).sort((a, b) => a.s - b.s || a.i - b.i).slice(0, max).map(({ c }) => context ? { ...c, meaning: fitSense(c.meaning, context) } : c);
  }
  var JA = /[\u3040-\u30ff\u3400-\u9fff々〆ー]/;
  var JA_MAX = 8;
  var VERB_END = /^(ま[すしせ]|た|だ|て|で|な[いかくけ]|ば|れ|られ|させ|せ|そう|ちゃ|ちま)/;
  function japaneseParts(text, dict) {
    const chars = [...text];
    const parts = [];
    let loose = "";
    const flush = () => {
      if (loose) parts.push({ text: loose, word: false, kana: loose });
      loose = "";
    };
    for (let i = 0; i < chars.length; ) {
      if (!JA.test(chars[i])) {
        flush();
        let j = i;
        while (j < chars.length && !JA.test(chars[j])) j++;
        parts.push({ text: chars.slice(i, j).join(""), word: false });
        i = j;
        continue;
      }
      let hit = null;
      for (let len = Math.min(JA_MAX, chars.length - i); len >= 1 && !hit; len--) {
        const w = chars.slice(i, i + len).join("");
        const stem = dict.stems && Object.hasOwn(dict.stems, w) && dict.words[dict.stems[w][1]] ? dict.stems[w] : null;
        const verbEnd = stem && VERB_END.test(chars.slice(i + len, i + len + 3).join(""));
        if (Object.hasOwn(dict.words, w) && !verbEnd) hit = { text: w, word: true, entry: w, kana: String(dict.words[w][0]) };
        else if (stem) hit = { text: w, word: true, entry: stem[1], kana: stem[0] };
      }
      if (hit) {
        flush();
        parts.push(hit);
        i += [...hit.text].length;
      } else if (HAN.test(chars[i])) {
        flush();
        parts.push({ text: chars[i++], word: true });
      } else loose += chars[i++];
    }
    flush();
    return parts;
  }
  function japaneseReading(p, dict) {
    const small = p.entry && dict.words[p.entry]?.[3] === "small";
    return small && PARTICLE[p.text] ? PARTICLE[p.text] : romaji(p.kana ?? "");
  }
  function markLine(text, dict, { level = "hsk1", vocab = {}, knownBox = 2, every = false, allReadings = false } = {}) {
    const target = LEVEL_TARGET[level] ?? LEVEL_TARGET.hsk1;
    const [learning] = dict.pair.split("-");
    const cjk = languageOf(learning).script === "cjk";
    const stop = /* @__PURE__ */ new Set([...cjk ? ZH_STOP : [], ...(dict.stop ?? []).map((w) => w.toLowerCase())]);
    const parts = [];
    if (learning === "ja") parts.push(...japaneseParts(text, dict));
    else if (cjk) {
      const chars = [...text];
      for (let i = 0; i < chars.length; ) {
        if (!HAN.test(chars[i])) {
          let j = i;
          while (j < chars.length && !HAN.test(chars[j])) j++;
          parts.push({ text: chars.slice(i, j).join(""), word: false });
          i = j;
          continue;
        }
        let len = Math.min(MAX_WORD, chars.length - i);
        while (len > 1 && !dict.words[chars.slice(i, i + len).join("")]) len--;
        const w = chars.slice(i, i + len).join("");
        parts.push(dict.words[w] ? { text: w, word: true, entry: w } : { text: w, word: true });
        i += len;
      }
    } else if (typeof Intl.Segmenter === "function") {
      const rankOf = (w) => Number(dict.words[w][2]) || NO_RANK;
      const lookup = (token, first2) => {
        if (learning !== "en") return spacedWord(token.replace(/’/g, "'"), dict, first2);
        if (!first2 && new RegExp("^\\p{Lu}", "u").test(token) && !dict.words[token]) return null;
        const found = [token, ...englishKeys(token)].map((k) => spacedWord(k, dict)).filter(Boolean);
        return found.sort((a, b) => rankOf(a) - rankOf(b))[0] ?? null;
      };
      let first = true;
      const ELIDED = new RegExp("^((?:jusqu|lorsqu|puisqu|qu|[cdjlmnst])['\u2019])(\\p{L}.*)$", "iu");
      const words = [...new Intl.Segmenter(learning, { granularity: "word" }).segment(text)];
      const segments = words.flatMap((p) => {
        const m = learning === "fr" && p.isWordLike ? ELIDED.exec(p.segment) : null;
        return m ? [
          { segment: m[1], isWordLike: true },
          { segment: m[2], isWordLike: true }
        ] : [p];
      });
      for (const p of segments) {
        const entry = p.isWordLike && new RegExp("\\p{L}", "u").test(p.segment) ? lookup(p.segment, first) : null;
        if (p.isWordLike) first = false;
        else if (/[.!?…]/.test(p.segment)) first = true;
        parts.push(entry ? { text: p.segment, word: true, entry } : { text: p.segment, word: !!p.isWordLike });
      }
    } else parts.push({ text, word: true });
    return parts.map(({ kana, ...p }, i) => {
      if (learning === "ja" && every) {
        let reading2 = kana ? japaneseReading({ ...p, kana }, dict) : "";
        const next = parts[i + 1]?.kana;
        if (reading2 && kana?.endsWith("\u3063") && next) reading2 += (/^[bcdfghjkmnprstvwz]/.exec(romaji(next))?.[0] ?? "").replace("c", "t");
        return reading2 ? { ...p, reading: reading2 } : p;
      }
      if (!p.entry) return p;
      if (every) {
        const reading2 = readingOf(learning, String(dict.words[p.entry][0] ?? ""));
        return reading2 ? { ...p, reading: reading2 } : p;
      }
      const saved = vocab[p.entry];
      const mine = saved && (saved.lang ?? "zh") === learning ? saved : null;
      const rank = Number(dict.words[p.entry][2]) || NO_RANK;
      const state = mine && (mine.box ?? 0) >= knownBox || stop.has(p.entry.toLowerCase()) || rank <= target ? "known" : mine ? "learning" : "new";
      const [raw, meaning, , pos] = dict.words[p.entry];
      const reading = state === "known" && !allReadings ? "" : learning === "ja" ? japaneseReading({ ...p, kana }, dict) : (
        // A Spanish or French noun's article is the word's own, not a form's (minérale isn't le minéral).
        (learning === "es" || learning === "fr") && p.text.toLowerCase() !== p.entry.toLowerCase() ? "" : readingOf(learning, String(raw ?? ""))
      );
      const type = wordType({
        hanzi: p.entry,
        pinyin: String(raw ?? ""),
        meaning: String(meaning ?? ""),
        pos: typeof pos === "string" ? pos : void 0,
        lang: learning
      });
      return { ...p, state, ...reading ? { reading } : {}, ...type ? { type } : {} };
    });
  }
  function readingOf(lang, reading) {
    if (lang === "de") return /^(der|die|das)\s/.exec(reading)?.[1] ?? "";
    if (lang === "es") return /^(el|la)\s/.exec(reading)?.[1] ?? "";
    if (lang === "fr") {
      const elided = /^l'\S+ \(([mf])\)/.exec(reading)?.[1];
      return elided ? `${elided}.` : /^(le|la)\s/.exec(reading)?.[1] ?? "";
    }
    if (lang === "ja") return romaji(reading);
    return reading;
  }
  var DICT_LANGS = LANGUAGE_CODES;
  var loading = /* @__PURE__ */ new Map();
  function loadDict(fetchJson, lang = "zh") {
    return loadFile(fetchJson, dictFile(DICT_LANGS.includes(lang) ? lang : "zh"));
  }
  function loadFile(fetchJson, path) {
    if (!loading.has(path))
      loading.set(
        path,
        fetchJson(path).catch((e) => {
          loading.delete(path);
          throw e;
        })
      );
    return loading.get(path);
  }
  var LINE_DICTS = ["zh-en", "de-en", "en-zh", "ja-en"];
  var lineDictFile = (lang, from) => LINE_DICTS.includes(`${lang}-${from}`) ? `dict/${lang}-${from}.json` : null;
  function loadLineDict(fetchJson, lang, from) {
    const path = lineDictFile(lang, from);
    return path ? loadFile(fetchJson, path) : Promise.resolve(null);
  }
  return __toCommonJS(instant_exports);
})();

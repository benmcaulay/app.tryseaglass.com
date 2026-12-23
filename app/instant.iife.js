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
    dictFile: () => dictFile,
    fitSense: () => fitSense,
    instantCards: () => instantCards,
    lineDictFile: () => lineDictFile,
    loadDict: () => loadDict,
    loadLineDict: () => loadLineDict,
    markLine: () => markLine,
    segment: () => segment,
    toneMarks: () => toneMarks
  });

  // ../../packages/core/pairs/en-es.js
  var en_es_default = {
    live: false,
    contrast: [
      "Teach what Spanish speakers find hard when the phrase turns on it: a subject in every clause (it is raining, not is raining), do, does and did in questions and negatives, he, she and it verbs with -s, one word order for adjectives (a red car), in, on and at, make or do, and the present perfect against the past simple. Warn about a false friend (actually, library, embarrassed) when the phrase has one. Teach a phrasal verb or collocation as one phrase."
    ],
    starters: [
      {
        translation: "Vamos a dar un paseo por el parque este fin de semana.",
        meanings: { weekend: "fin de semana", park: "parque", walk: "caminar; paseo" }
      },
      {
        translation: "Tomo una taza de caf\xE9 todas las ma\xF1anas.",
        meanings: { coffee: "caf\xE9", morning: "ma\xF1ana", drink: "beber, tomar", cup: "taza" }
      },
      {
        translation: "La comida de este restaurante es muy buena.",
        meanings: { restaurant: "restaurante", food: "comida", really: "muy; de verdad" }
      }
    ],
    talk: ["\xA1Hola! \xBFQu\xE9 tal?", "\xBFDe verdad? Cu\xE9ntame m\xE1s.", "\xBFY luego?", "\xA1Genial! \xBFAlgo m\xE1s?"],
    demo: "fin de semana"
  };

  // ../../packages/core/pairs/index.js
  var PAIRS = {
    "en-es": en_es_default
  };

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
  var TARGETS = {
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
        "- Match can pair hanzi with their meanings or with their pinyin. Dictation's `answer` is the pinyin of `say`, with tone marks; the learner may type either.",
        "- In a mini lesson on a word of one to three characters, one choice asks for that word's pinyin: all its options have the same letters and differ only in tone, and its explanation names the tones."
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
        "- When the phrase has an object whose case shows (den, dem, einen, ihn, ihm), a choice can ask who does what in a sentence that puts that object first (Den Hund sieht der Mann), so only the case tells.",
        '- Never use the "pinyin" kind. Build tiles are German words, in order.'
      ].join("\n"),
      placement: "dict",
      sample: "Jeden Morgen trinke ich einen Kaffee und fahre dann mit der U-Bahn zur Arbeit. Am Wochenende gehe ich gern mit Freunden ins Kino."
    },
    // English's plain code is English for Chinese speakers (decided 2026-12-03): the first course
    // taught from a language other than English.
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
        "- Standard American spelling. The pinyin field holds the IPA pronunciation between slashes.",
        '- Never use the "pinyin" kind. Build tiles are English words, in order.',
        ...EN_USAGE.map((u) => `- ${u}`)
      ].join("\n"),
      contrast: [
        "Teach what Chinese speakers find hard when the phrase turns on it: articles (a, an, the), plural -s, verb tense and agreement, prepositions, and word order in questions. Teach a phrasal verb or collocation as one phrase."
      ],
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
      letters: "Devanagari",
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
    },
    ar: {
      name: "Arabic",
      nativeName: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
      from: "en",
      speech: "ar-SA",
      ocr: ["ar-SA", "en-US"],
      // Off until the `lesson` function that knows Arabic is deployed: the deployed one refuses "ar".
      live: false,
      script: "spaced",
      letters: "Arabic",
      dir: "rtl",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: "\u060C ",
      reading: "the word romanized as it is read aloud (\u0101 \u012B \u016B for long vowels, \u02BF for \u02BFayn, \u02BE for hamza, \u1E25 \u1E63 \u1E0D \u1E6D \u1E93 for the emphatics, th kh dh sh gh), and for a noun its gender: kit\u0101b (m)",
      rules: [
        "- Modern Standard Arabic (\u0627\u0644\u0641\u0635\u062D\u0649) in Arabic script, unvowelled as it is printed (no harakat), hamza on its seat (\u0623 \u0625 \u0624 \u0626 \u0621), \u0649 kept apart from \u064A. Use the Arabic comma \u060C and question mark \u061F. Dialect words only when the learner's moment uses them, named as dialect with the MSA word in the note.",
        '- The pinyin field holds the romanization, read as an educated speaker says it without case endings: long vowels \u0101 \u012B \u016B, \u02BF for \u02BFayn, \u02BE for a hamza inside a word, \u1E25 \u1E63 \u1E0D \u1E6D \u1E93, th kh dh sh gh, the article assimilated to a sun letter (ash-shams). For a noun, add its gender: "kit\u0101b (m)", "madrasa (f)".',
        "- Teach gender with every noun and the agreement it causes (\u0643\u0628\u064A\u0631/\u0643\u0628\u064A\u0631\u0629), the article and i\u1E0D\u0101fa, the root and pattern behind a word (\u0643\u062A\u0628: \u0643\u0627\u062A\u0628\u060C \u0645\u0643\u062A\u0628\u060C \u0645\u0643\u062A\u0648\u0628) when it helps, and the verb's person prefixes and suffixes when the phrase turns on them.",
        '- Never use the "pinyin" kind. Build tiles are written Arabic words in order: attached \u0648 \u0641 \u0628 \u0644 \u0643, the article and pronoun suffixes stay on their word (\u0648\u0627\u0644\u0628\u064A\u062A\u060C \u0643\u062A\u0627\u0628\u064A).'
      ].join("\n"),
      placement: "dict",
      sample: "\u0623\u0634\u0631\u0628 \u0643\u0644 \u0635\u0628\u0627\u062D \u0641\u0646\u062C\u0627\u0646 \u0642\u0647\u0648\u0629\u060C \u062B\u0645 \u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0639\u0645\u0644 \u0628\u0627\u0644\u0645\u062A\u0631\u0648. \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0623\u062D\u0628 \u0623\u0646 \u0623\u0634\u0627\u0647\u062F \u0641\u064A\u0644\u0645\u0627 \u0645\u0639 \u0623\u0635\u062F\u0642\u0627\u0626\u064A."
    },
    // Korean from English (queue Q28, 2026-12-21). Hangul, words split on spaces between eojeol; the
    // reading line is Revised Romanization, because many learners start before they can read Hangul.
    // No typed answers (translate, dictation): typing Hangul needs a Korean keyboard most learners
    // don't have, as for Chinese, Japanese and Hindi.
    ko: {
      name: "Korean",
      nativeName: "\uD55C\uAD6D\uC5B4",
      from: "en",
      speech: "ko-KR",
      ocr: ["ko-KR", "en-US"],
      script: "spaced",
      letters: "Hangul",
      live: false,
      // as Arabic is
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: ", ",
      reading: "the word in Revised Romanization (e.g., hakgyo, meokda)",
      rules: [
        "- Standard South Korean in Hangul, in the polite \uD574\uC694\uCCB4 (yo) style unless the learner's moment uses formal \uD569\uC1FC\uCCB4 or casual \uBC18\uB9D0.",
        '- The pinyin field holds Revised Romanization of Korean (no macrons or tone marks): "\uD559\uAD50" \u2192 "hakgyo", "\uBA39\uB2E4" \u2192 "meokda", "\uCE5C\uAD6C" \u2192 "chingu" (no apostrophes), as it is pronounced (\uC88B\uACE0 \u2192 joko, \uAC19\uC774 \u2192 gachi). Leave it empty only when already identical to a Latin loanword.',
        "- Teach verbs and adjectives in their dictionary -\uB2E4 form, with the conjugated form the phrase uses in the note. Teach particles (\uC740/\uB294 vs \uC774/\uAC00, \uC744/\uB97C, \uC5D0 vs \uC5D0\uC11C), speech levels and vowel harmony when the phrase turns on them.",
        '- Never use the "pinyin" kind. Build tiles are space-separated Korean eojeol (words with their attached particles) in order: \uC624\uB298 / \uCEE4\uD53C\uB97C / \uB9C8\uC154\uC694.'
      ].join("\n"),
      placement: "dict",
      sample: "\uC800\uB294 \uB9E4\uC77C \uC544\uCE68 \uCEE4\uD53C\uB97C \uD55C \uC794 \uB9C8\uC2DC\uACE0 \uC9C0\uD558\uCCA0\uC744 \uD0C0\uACE0 \uD68C\uC0AC\uC5D0 \uAC00\uC694. \uC8FC\uB9D0\uC5D0\uB294 \uCE5C\uAD6C\uB4E4\uACFC \uC601\uD654\uB97C \uBCF4\uB294 \uAC83\uC744 \uC88B\uC544\uD574\uC694."
    },
    // Portuguese as Brazil speaks it, from English (queue Q30, 2026-12-22).
    pt: {
      name: "Portuguese",
      nativeName: "Portugu\xEAs",
      from: "en",
      speech: "pt-BR",
      ocr: ["pt-BR", "en-US"],
      live: false,
      // as Arabic is
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
      joiner: ", ",
      reading: "for a noun, its article and plural; otherwise empty",
      rules: [
        '- Standard Brazilian spelling, accents included (e and \xE9, av\xF3 and av\xF4 are different words). For a noun, the pinyin field holds its article and plural ("o livro \xB7 os livros"; "a viagem \xB7 as viagens"; "o p\xE3o \xB7 os p\xE3es"); for other words leave it empty.',
        "- Teach Portuguese as Brazil speaks it: voc\xEA and a gente, estar with a gerund (estou lendo), the pronoun before the verb (me liga). Where Portugal differs (tu, autocarro, estou a ler), teach the form the learner's moment uses and mention the other in the note.",
        "- Where speech and careful writing differ (tem and h\xE1, pra and para, t\xE1 and est\xE1), say which is which. Never call the everyday form wrong.",
        "- Teach gender with every noun, and the contractions it goes into (no, na, do, da, ao, \xE0, pelo). Teach ser or estar, por or para, preterite or imperfect, the personal infinitive, or the future subjunctive after se and quando when the phrase turns on them. A choice exercise on o or a is a good one for a noun.",
        '- Never use the "pinyin" kind. Build tiles are Portuguese words, in order; a contraction (no, da, pelo) is one tile.'
      ].join("\n"),
      contrast: [
        'When the phrase turns on it, teach what English speakers find hard: no word for a subject "it" (Est\xE1 chovendo), ter for age, hunger and cold (tenho fome), an infinitive where English has -ing (gosto de ler), and false friends (puxar is to pull, pretender is to intend, esquisito is strange).'
      ],
      placement: "dict",
      sample: "Todo dia de manh\xE3 eu tomo um caf\xE9 e depois vou para o trabalho de metr\xF4. No fim de semana, gosto de ir ao cinema com os amigos."
    },
    // Russian from English. Cyrillic, words split on spaces; the reading line is the word with its
    // stress marked. No typed answers (translate, dictation): typing Cyrillic needs a keyboard most
    // learners don't have yet, as for Hindi.
    ru: {
      name: "Russian",
      nativeName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
      from: "en",
      speech: "ru-RU",
      ocr: ["ru-RU", "en-US"],
      live: false,
      // as Arabic is
      script: "spaced",
      letters: "Cyrillic",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: ", ",
      reading: "the word in Cyrillic with its stress marked by an acute accent, then for a noun its gender: \u043A\u043D\u0438\u0301\u0433\u0430 (f); for a verb its aspect and its partner: \u043F\u0438\u0441\u0430\u0301\u0442\u044C (impf; pf \u043D\u0430\u043F\u0438\u0441\u0430\u0301\u0442\u044C)",
      rules: [
        "- Standard Russian in Cyrillic, everyday register. Always write \u0451 (\u0435\u0449\u0451, \u0435\u0451, \u0438\u0434\u0451\u0442), never \u0435 in its place. Never put stress marks in the text, options or tiles: only on the reading line.",
        `- The pinyin field holds the word again with its stress marked by an acute accent (\u0445\u043E\u0440\u043E\u0448\u043E\u0301); no mark on a word of one syllable or on \u0451. For a noun add its gender: "\u043A\u043D\u0438\u0301\u0433\u0430 (f)", "\u0434\u0435\u043D\u044C (m)", "\u0434\u0435\u0301\u043D\u044C\u0433\u0438 (pl)". For a verb add its aspect and its partner: "\u043F\u0438\u0441\u0430\u0301\u0442\u044C (impf; pf \u043D\u0430\u043F\u0438\u0441\u0430\u0301\u0442\u044C)", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0442\u044C (impf)". If you aren't sure of a word's stress, leave the mark out.`,
        "- Teach the case a verb or preposition needs, with the phrase (\u0436\u0434\u0430\u0442\u044C \u0430\u0432\u0442\u043E\u0431\u0443\u0441, \u043F\u043E\u043C\u043E\u0433\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0443, \u0432 \u0433\u043E\u0440\u043E\u0434\u0435 but \u0432 \u0433\u043E\u0440\u043E\u0434), and gender where the ending hides it (\u0434\u0435\u043D\u044C, \u0434\u0432\u0435\u0440\u044C). Explain aspect by meaning: the action itself, or one finished result; never as a tense. Teach \u0438\u0434\u0442\u0438 and \u0435\u0445\u0430\u0442\u044C (one way, now) against \u0445\u043E\u0434\u0438\u0442\u044C and \u0435\u0437\u0434\u0438\u0442\u044C (often, or there and back).",
        "- \u0432\u044B to a stranger or several people, \u0442\u044B to a friend or a child. An example that says I or you in the past fits one gender (\u044F \u0431\u044B\u043B, \u044F \u0431\u044B\u043B\u0430): say which.",
        '- Never use the "pinyin" kind. Build tiles are Russian words, in order. Word order is flexible: list every natural order, and never call one wrong that a native speaker would use.'
      ].join("\n"),
      contrast: [
        'When the phrase turns on it, teach what English speakers find hard: no articles and no "is" in the present (\u041E\u043D \u0432\u0440\u0430\u0447), \u0443 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C for "I have", a perfective verb read as an English perfect tense, two verbs for "go", and false friends (\u043C\u0430\u0433\u0430\u0437\u0438\u043D is a shop, \u0441\u0438\u043C\u043F\u0430\u0442\u0438\u0447\u043D\u044B\u0439 is nice-looking, \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u044B\u0439 is tidy).'
      ],
      usage: [
        "Russian word order is flexible: don't call an order wrong when a native speaker would say it with another emphasis.",
        "Both the genitive and the accusative are used for the object of many negated verbs (\u043D\u0435 \u0447\u0438\u0442\u0430\u043B \u043A\u043D\u0438\u0433\u0443, \u043D\u0435 \u0447\u0438\u0442\u0430\u043B \u043A\u043D\u0438\u0433\u0438): don't call either wrong."
      ],
      placement: "dict",
      sample: "\u041A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E \u044F \u043F\u044C\u044E \u043A\u043E\u0444\u0435 \u0438 \u0435\u0434\u0443 \u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0443 \u043D\u0430 \u043C\u0435\u0442\u0440\u043E. \u0412 \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435 \u043C\u044B \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438 \u043B\u044E\u0431\u0438\u043C \u0433\u0443\u043B\u044F\u0442\u044C \u0432 \u043F\u0430\u0440\u043A\u0435 \u0438 \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u043E\u0432\u044B\u0435 \u0444\u0438\u043B\u044C\u043C\u044B."
    },
    id: {
      name: "Indonesian",
      nativeName: "Bahasa Indonesia",
      from: "en",
      speech: "id-ID",
      ocr: ["id-ID", "en-US"],
      live: false,
      // as Arabic is
      script: "spaced",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze", "dictation", "translate"],
      joiner: ", ",
      reading: "for a word with affixes, its parts: me- + tulis, ke- + sehat + -an; otherwise empty",
      rules: [
        '- Standard Indonesian spelling (di rumah in two words, dibaca in one; siapa pun in two). No Malay-only words or senses (kereta is a train, not a car; boleh is may, not can). For a word with affixes, the pinyin field holds its parts ("me- + tulis", "ke- + sehat + -an", "buku + -nya"); for other words leave it empty.',
        "- The learner's moment often mixes everyday speech (nggak, udah, aja, gue, nonton, beliin) with standard forms. Teach the word they met and give its standard form in the note; add no slang of your own. Keep one level of address in a lesson: saya with Anda, Bapak or Ibu, or aku with kamu.",
        "- Teach what an affix does to its root when the phrase turns on it (me- or di-, -kan or -i, ter-, ke-\u2026-an), tidak or bukan, kita or kami, and a pronoun before a bare root (buku itu sudah saya baca). That last one and di- are ordinary Indonesian: never rewrite them as me- sentences.",
        '- Never use the "pinyin" kind. Build tiles are Indonesian words, in order; a word with affixes or a doubled word is one tile (membacanya, anak-anak).'
      ].join("\n"),
      contrast: [
        "Indonesian verbs have no tense: sudah, sedang, akan or a time word does that work, and often nothing does.",
        'There is no word for "is" before an adjective or noun (kopi ini enak); adalah is formal and never goes before an adjective.',
        "The adjective, the owner and ini or itu come after the noun: rumah besar, rumah saya, rumah ini.",
        "A noun isn't doubled after a number or banyak: dua buku, never dua buku-buku.",
        'tidak negates verbs and adjectives, bukan negates nouns; belum is "not yet", where English often says just "not".',
        "kita includes the listener, kami doesn't.",
        'kapan only asks "when?"; "when" in a statement is waktu, ketika or kalau.',
        '"the red one" is yang merah. mau takes a verb directly, with no word for "to": mau makan, not mau untuk makan.',
        "di- verbs are common and neutral, not stiff or evasive as an English passive can be."
      ],
      placement: "dict",
      sample: "Setiap pagi saya minum kopi, lalu naik kereta ke kantor. Di akhir pekan saya suka menonton film dengan teman-teman."
    },
    // Bengali from English. Words split on spaces; the reading line is a romanization that shows the
    // vowels the script hides (docs/spine/bn.md). No typed answers: few learners have the keyboard.
    bn: {
      name: "Bengali",
      nativeName: "\u09AC\u09BE\u0982\u09B2\u09BE",
      from: "en",
      speech: "bn-IN",
      ocr: ["en-US"],
      live: false,
      // as Arabic is
      script: "spaced",
      letters: "Bengali",
      levels: CEFR,
      exercises: ["choice", "listen", "build", "match", "cloze"],
      joiner: ", ",
      reading: "the word romanized as it is said (\xF4 for open o, \xEA for the a of cat, \u1E6D \u1E0D \u1E5B for retroflex sounds, \xE3 \xF5 \u1EBD for nasal vowels, sh for \u09B6 \u09B7 \u09B8)",
      rules: [
        "- Standard colloquial Bengali (\u099A\u09B2\u09BF\u09A4 \u09AD\u09BE\u09B7\u09BE) in Bengali script, everyday register, never the literary \u09B8\u09BE\u09A7\u09C1 forms. Use words both Bangladesh and West Bengal understand; where a daily word differs, use the Bangladesh one and give the West Bengal one in the note (\u09AA\u09BE\u09A8\u09BF / \u099C\u09B2, \u0997\u09CB\u09B8\u09B2 / \u09B8\u09CD\u09A8\u09BE\u09A8). Sentences end with the danda (\u0964). Spell \u09AD\u09BE\u09B2\u09CB, \u09AC\u09A1\u09BC, \u099B\u09CB\u099F, \u09AE\u09A4\u09CB, \u09B9\u09B2\u09CB, \u0995\u09B0\u09AC, \u0995\u09B0\u09B2; \u0995\u09C0 is what, \u0995\u09BF makes a yes-or-no question.",
        "- The pinyin field holds the romanization, by sound and not by spelling: \xF4 open \u0985 (\u0995\u09A5\u09BE k\xF4tha), o closed \u0985 or \u0993 (\u09AC\u09A8\u09CD\u09A7\u09C1 bondhu), \xEA (\u09A6\u09C7\u0996\u09BE d\xEAkha), \u1E6D \u1E6Dh \u1E0D \u1E0Dh \u1E5B, c for \u099A, ch for \u099B, sh for \u09B6 \u09B7 \u09B8 (s before t, th, k, p and in most loanwords), a tilde for a nasal vowel (\u099A\u09BE\u0981\u09A6 c\xE3d), doubled letters where the sound is long (\u09AC\u09BE\u099A\u09CD\u099A\u09BE bacca). Leave out a final vowel that is not said (\u09A8\u09BE\u09AE nam). No gender: Bengali has none.",
        "- Teach the classifiers (-\u099F\u09BE, -\u099F\u09BF, -\u099C\u09A8) with numbers and for the, the genitive (-\u09B0, -\u098F\u09B0) with \u0986\u099B\u09C7 and \u09AD\u09BE\u09B2\u09CB \u09B2\u09BE\u0997\u09C7, \u0986\u09AA\u09A8\u09BF/\u09A4\u09C1\u09AE\u09BF/\u09A4\u09C1\u0987 with their verb endings, -\u09A8\u09BF for not in the past, and compound verbs, when the phrase turns on them.",
        '- Never use the "pinyin" kind. Build tiles are Bengali words, in order; endings stay on their word (\u099F\u09C7\u09AC\u09BF\u09B2\u09C7, \u09AC\u0987\u099F\u09BE), postpositions are their own tiles (\u099F\u09C7\u09AC\u09BF\u09B2\u09C7\u09B0 / \u09A8\u09BF\u099A\u09C7). Subjects are often dropped, so a wrong option in a gap must be impossible for every person, not only for the one meant.'
      ].join("\n"),
      contrast: [
        'Bengali has no word for "is" in the present: \u098F\u099F\u09BE \u0986\u09AE\u09BE\u09B0 \u09AC\u0987, with nothing between. "Is not" is \u09A8\u09AF\u09BC, \u09A8\u0987, \u09A8\u0993 or \u09A8\u09A8, after the noun.',
        'There is no verb "to have": what is owned has \u0986\u099B\u09C7 or \u09A8\u09C7\u0987, and the owner takes -\u09B0 or -\u098F\u09B0 (\u0986\u09AE\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u09A8\u09C7\u0987).',
        "The verb comes last, and words like in, from and with follow the noun (\u099F\u09C7\u09AC\u09BF\u09B2\u09C7\u09B0 \u09A8\u09BF\u099A\u09C7, \u09AC\u09A8\u09CD\u09A7\u09C1\u09B0 \u09B8\u0999\u09CD\u0997\u09C7).",
        '"The" and "a" are endings and classifiers: \u09AC\u0987\u099F\u09BE the book, \u098F\u0995\u099F\u09BE \u09AC\u0987 a book; no plural ending after a number.',
        "He and she are one word (\u09B8\u09C7, or \u09A4\u09BF\u09A8\u09BF and \u0989\u09A8\u09BF with respect), and the verb agrees with person and respect, not with number or gender.",
        '"I like it" is \u0986\u09AE\u09BE\u09B0 \u09AD\u09BE\u09B2\u09CB \u09B2\u09BE\u0997\u09C7, and "I am hungry" \u0986\u09AE\u09BE\u09B0 \u0996\u09BF\u09A6\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09C7: the person takes -\u09B0, and the verb does not agree with them.',
        "-\u09A8\u09BF negates the past and perfect (\u09AF\u09BE\u0987\u09A8\u09BF), \u09A8\u09BE the present and future (\u09AF\u09BE\u0987 \u09A8\u09BE)."
      ],
      placement: "dict",
      sample: "\u0986\u09AE\u09BF \u09B0\u09CB\u099C \u09B8\u0995\u09BE\u09B2\u09C7 \u098F\u0995 \u0995\u09BE\u09AA \u099A\u09BE \u0996\u09BE\u0987, \u09A4\u09BE\u09B0\u09AA\u09B0 \u09AC\u09BE\u09B8\u09C7 \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u0987\u0964 \u099B\u09C1\u099F\u09BF\u09B0 \u09A6\u09BF\u09A8\u09C7 \u09AC\u09A8\u09CD\u09A7\u09C1\u09A6\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09B8\u09BF\u09A8\u09C7\u09AE\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u0986\u09AE\u09BE\u09B0 \u09AD\u09BE\u09B2\u09CB \u09B2\u09BE\u0997\u09C7\u0964"
    }
  };
  var LEARNERS = {
    en: { name: "English", nativeName: "English", ui: "en", tag: "en", script: "Latin", ocr: "en-US" },
    zh: { name: "Simplified Chinese", speaker: "Chinese", nativeName: "\u7B80\u4F53\u4E2D\u6587", ui: "zh_CN", tag: "zh-CN", script: "Han", ocr: "zh-Hans" },
    hi: { name: "Hindi", nativeName: "\u0939\u093F\u0928\u094D\u0926\u0940", ui: "hi", tag: "hi", script: "Devanagari", ocr: "hi-IN" },
    es: { name: "Spanish", nativeName: "Espa\xF1ol", ui: "es", tag: "es", script: "Latin", ocr: "es-ES" },
    ar: { name: "Arabic", nativeName: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", ui: "ar", tag: "ar", script: "Arabic", ocr: "ar-SA", rtl: true },
    fr: { name: "French", nativeName: "Fran\xE7ais", ui: "fr", tag: "fr", script: "Latin", ocr: "fr-FR" },
    // No OCR the apps use reads Bengali (docs/languages.md), so only the English around it is read.
    bn: { name: "Bengali", nativeName: "\u09AC\u09BE\u0982\u09B2\u09BE", ui: "bn", tag: "bn", script: "Bengali", ocr: "en-US" },
    pt: { name: "Portuguese", nativeName: "Portugu\xEAs", ui: "pt", tag: "pt", script: "Latin", ocr: "pt-BR" },
    ru: { name: "Russian", nativeName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", ui: "ru", tag: "ru", script: "Cyrillic", ocr: "ru-RU" },
    id: { name: "Indonesian", nativeName: "Bahasa Indonesia", ui: "id", tag: "id", script: "Latin", ocr: "id-ID" }
  };
  var LEARNER_NAMES = Object.fromEntries(Object.entries(LEARNERS).map(([code, l]) => [code, l.name]));
  var targetOf = (code = "zh") => String(code).split("-")[0];
  var courseCode = (target, from) => TARGETS[target]?.from === from ? target : `${target}-${from}`;
  function rulesFor(target, from, contrast) {
    const t = TARGETS[target];
    const l = LEARNERS[from];
    const [written, ...rest] = t.rules.split("\n");
    const speaker = l.speaker ?? l.name;
    const lead = from === "en" ? [] : [
      `- The learner is ${/^[AEIOU]/.test(speaker) ? "an" : "a"} ${speaker} speaker. Write every meaning, translation, note, exercise prompt, explanation and any option that isn't ${t.name} in ${l.name}.`
    ];
    return [...lead, written, ...contrast.map((c) => `- ${c}`), ...rest].join("\n");
  }
  var courses = /* @__PURE__ */ new Map();
  function courseFor(code) {
    if (typeof code !== "string") return void 0;
    if (!courses.has(code)) courses.set(code, makeCourse(code));
    return courses.get(code);
  }
  function makeCourse(code) {
    const [target, own, more] = code.split("-");
    if (!Object.hasOwn(TARGETS, target) || more !== void 0) return void 0;
    const t = TARGETS[target];
    const from = own ?? t.from;
    if (!Object.hasOwn(LEARNERS, from) || from === target || courseCode(target, from) !== code) return void 0;
    const home = from === t.from;
    return {
      ...t,
      code,
      target,
      from,
      ocr: home ? t.ocr : [.../* @__PURE__ */ new Set([t.ocr[0], LEARNERS[from].ocr])],
      rules: rulesFor(target, from, (home ? t.contrast : PAIRS[code]?.contrast) ?? []),
      placement: home ? t.placement : "dict"
    };
  }
  var LANGUAGES = Object.fromEntries(
    [...Object.keys(TARGETS).filter((c) => TARGETS[c].live !== false), ...Object.keys(PAIRS).filter((c) => PAIRS[c].live)].map((c) => {
      const course = courseFor(c);
      if (!course) throw new Error(`pairs/${c}.js isn't a course code (docs/languages.md)`);
      return [c, course];
    })
  );
  var LANGUAGE_CODES = Object.keys(LANGUAGES);
  var dictFile = (code) => {
    const l = languageOf(code);
    return `dict/${l.target}-${l.from}.json`;
  };
  var languageOf = (code) => courseFor(code) ?? LANGUAGES.zh;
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
    const lang = w.lang && targetOf(w.lang);
    if ((lang === "es" || lang === "fr") && /^(el|la|le|l')\s?\S/i.test(w.pinyin ?? "")) return "noun";
    if (lang === "pt" && /^(o|a|os|as) \S/i.test(w.pinyin ?? "")) return "noun";
    if ((lang === "hi" || lang === "ar") && /\([mf]\)\s*$/.test(w.pinyin ?? "")) return "noun";
    if (lang === "ru" && /\((?:pl|[mfn](?:\/[mfn])?)\)\s*$/.test(w.pinyin ?? "")) return "noun";
    if (lang === "ru" && /\((impf|pf)\b/.test(w.pinyin ?? "")) return "verb";
    if (lang === "de") {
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
  var PAIRS2 = {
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
      if (next && PAIRS2[c + next]) {
        r = PAIRS2[c + next];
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
  var KANA = /[\u3040-\u30ff]/;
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
    const ja = dict.pair.startsWith("ja-");
    const read = ja && reading !== w ? `${reading} \xB7 ${romaji(String(reading))}` : ja ? romaji(String(reading)) : String(reading);
    const c = { word: w, reading: read, meaning: String(meaning), rank: Number(rank) || NO_RANK, from };
    if (pos) c.pos = String(pos);
    return c;
  };
  function spacedWord(token, dict, first = false) {
    if (ARABIC.test(token)) return arabicWord(token, dict);
    if (HANGUL.test(token)) return koreanWord(token, dict);
    const lower = token.toLowerCase();
    const order = first ? [lower, token] : [token, lower];
    for (const t of [...order, token[0].toUpperCase() + token.slice(1)]) {
      if (dict.words[t]) return t;
      const lemma = dict.forms?.[t];
      if (lemma && dict.words[lemma]) return lemma;
    }
    return null;
  }
  var HANGUL = new RegExp("^\\p{Script=Hangul}", "u");
  var KO_PARTICLE = /(?:이에요|예요|입니다|이다|이고|에게서|한테서|에서|에게|한테|께서|께|으로|로부터|부터|까지|이라는|라는|이랑|랑|하고|처럼|보다|마다|밖에|쯤|씩|은|는|이|가|을|를|에|의|도|만|로|와|과)$/u;
  var HADA = new RegExp("^(\\p{Script=Hangul}+?)(?:\uD558(?:\uB2E4|\uACE0|\uC9C0|\uB294|\uBA74|\uAC8C|\uAE30|\uC138\uC694|\uC2DC|\uB2C8|\uB824|\uBA70|\uC5EC|\uB358|\uC790).*|(?:\uD574|\uD588)(?:\uC694|\uC11C|\uB3C4|\uC57C|\uB77C|\uC918|\uBD10|\uC5B4|\uC5C8|\uB294|\uC2B5|\uC744|\uB358|\uC9C0|\uB2E4|\uACE0|\uC73C).*|\uD574|\uD569(?:\uB2C8|\uC2DC).*|\uD560(?:\uAC8C|\uAE4C|\uC218\uB85D|\uC9C0|\uB798)?\uC694?|\uD55C(?:\uB370|\uB2E4|\uC9C0)?\uC694?)$", "u");
  function koreanWord(token, dict) {
    if (Object.hasOwn(dict.words, token)) return token;
    const rank = (w) => Number(dict.words[w][2]) || NO_RANK;
    const lemma = (t) => dict.words[dict.forms?.[t] ?? ""] ? dict.forms?.[t] ?? null : null;
    const found = lemma(token);
    for (let rest = token; ; ) {
      const next = rest.replace(KO_PARTICLE, "");
      if (!next || next === rest) break;
      rest = next;
      const hit = Object.hasOwn(dict.words, rest) ? rest : lemma(rest);
      if (!hit) continue;
      return found && rank(found) <= rank(hit) ? found : hit;
    }
    if (found) return found;
    const noun = HADA.exec(token)?.[1] ?? "";
    if (dict.words[`${noun}\uD558\uB2E4`] && noun) return `${noun}\uD558\uB2E4`;
    return noun.length > 1 && dict.words[noun] ? noun : null;
  }
  var ARABIC = new RegExp("\\p{Script=Arabic}", "u");
  var JOINED = /^[وف]?(?:[بلكس]|لل|[بك]?ال)?$/u;
  function arabicWord(token, dict) {
    const w = token.replace(/[\u064B-\u0652\u0670\u0640]/gu, "");
    const find = (t) => dict.words[t] ? t : dict.words[dict.forms?.[t] ?? ""] ? dict.forms?.[t] ?? null : null;
    const whole = find(w);
    if (whole) return whole;
    for (let n = 1; n <= 4 && w.length - n >= 2; n++) {
      if (!JOINED.test(w.slice(0, n))) continue;
      const hit = find(w.slice(n));
      if (hit) return hit;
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
  function fromSpaced(text, dict, stop) {
    const out = [];
    for (const m of text.matchAll(new RegExp("\\p{L}[\\p{L}\\p{M}'\u2019-]*", "gu"))) {
      const token = m[0].toLowerCase();
      if (stop.has(token)) continue;
      const key = [token, dict.enForms?.[token]].find((k) => k && Object.hasOwn(dict.en, k) && !stop.has(k));
      if (key && dict.words[dict.en[key]]) out.push([m[0], dict.en[key]]);
    }
    return out;
  }
  function instantCards(text, dict, { level = "hsk1", known = /* @__PURE__ */ new Set(), max = 3, entry, context } = {}) {
    text = text.normalize("NFC");
    entry = entry?.normalize("NFC");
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
    const read = learner === "zh" ? fromChinese : learner === "en" ? fromEnglish : fromSpaced;
    const fromOwn = (t) => dict.en ? read(t, dict, stop) : [];
    if (cjk) {
      const theirs = learner === "zh" && !KANA.test(text);
      if (!theirs) {
        for (const w of segment(text, dict)) if (!ZH_STOP.has(w)) add(w, w);
      }
      if (learner !== "zh" || theirs) {
        for (const [token, w] of fromOwn(text)) if (!ZH_STOP.has(w)) add(w, token);
      }
    } else {
      const own = new Set((dict.stop ?? []).map((w) => w.toLowerCase()));
      const tokens = [...text.matchAll(new RegExp("\\p{L}[\\p{L}\\p{M}'\u2019-]*", "gu"))].map((m) => ({
        t: m[0],
        first: /^[\s"„“'«»(-]*$|[.!?…:][\s"„“'«»)-]*$/u.test(text.slice(0, m.index))
      }));
      const native = tokens.filter(({ t }) => (t.length > 1 || learning === "ko" && new RegExp("\\p{Script=Hangul}", "u").test(t)) && !own.has(t.toLowerCase())).map(({ t, first }) => [t, spacedWord(t, dict, first)]);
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
    text = text.normalize("NFC");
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
      const mine = saved && targetOf(saved.lang) === learning ? saved : null;
      const rank = Number(dict.words[p.entry][2]) || NO_RANK;
      const state = mine && (mine.box ?? 0) >= knownBox || stop.has(p.entry.toLowerCase()) || rank <= target ? "known" : mine ? "learning" : "new";
      const [raw, meaning, , pos] = dict.words[p.entry];
      const reading = state === "known" && !allReadings ? "" : learning === "ja" ? japaneseReading({ ...p, kana }, dict) : (
        // A Spanish, French or Portuguese noun's article is the word's own, not a form's (minérale isn't le minéral).
        (learning === "es" || learning === "fr" || learning === "pt") && p.text.toLowerCase() !== p.entry.toLowerCase() ? "" : readingOf(learning, String(raw ?? ""))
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
    if (lang === "pt") return /^(os?|as?)\s/.exec(reading)?.[1] ?? "";
    if (lang === "fr") {
      const elided = /^l'\S+ \(([mf])\)/.exec(reading)?.[1];
      return elided ? `${elided}.` : /^(le|la)\s/.exec(reading)?.[1] ?? "";
    }
    if (lang === "ja") return romaji(reading);
    if (lang === "id") return "";
    return reading;
  }
  var loading = /* @__PURE__ */ new Map();
  function loadDict(fetchJson, lang = "zh") {
    return loadFile(fetchJson, dictFile(lang));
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

import type { LessonData } from "@/lib/lesson-types";

const L12: LessonData = {
  id: "L12",
  title: {
    jp: "なにをたのみますか",
    romaji: "Nani o tanomimasu ka",
    en: "What will you order?",
  },
  topic: "Ordering Food",
  intro: {
    en: "In this lesson, you'll learn how to order food at restaurants and fast food shops in Japan. We'll cover useful phrases and cultural insights to help you navigate dining experiences.",
    jp: "このレッスンでは、日本のレストランやファストフード店での注文方法を学びます。役立つフレーズや文化的な知識を紹介します。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Ordering Phrases · 注文のフレーズ",
      icon: "🍣",
      iconColor: "green",
      phrases: [
        {
          jp: "おすすめは何ですか？",
          romaji: "Osusume wa nan desu ka?",
          en: "What do you recommend?",
          audio: "12-01",
        },
        {
          jp: "これをください。",
          romaji: "Kore o kudasai.",
          en: "I'll have this, please.",
          audio: "12-02",
        },
        {
          jp: "お会計をお願いします。",
          romaji: "Okaikei o onegaishimasu.",
          en: "The check, please.",
          audio: "12-03",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · 例文",
      icon: "🗨️",
      iconColor: "amber",
      lines: [
        { speaker: "A", jp: "いらっしゃいませ。", romaji: "Irasshaimase.", en: "Welcome." },
        { speaker: "B", jp: "おすすめは何ですか？", romaji: "Osusume wa nan desu ka?", en: "What do you recommend?" },
        { speaker: "A", jp: "こちらのカレーがおすすめです。", romaji: "Kochira no karee ga osusume desu.", en: "This curry is recommended." },
        { speaker: "B", jp: "じゃあ、それをください。", romaji: "Jaa, sore o kudasai.", en: "Then, I'll have that, please." },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "📜",
      iconColor: "amber",
      notes: [
        {
          label: "Ordering Etiquette",
          variant: "amber",
          content:
            "In Japan, it is common to call the waiter by saying <strong>すみません (sumimasen)</strong>. It's considered polite and is often used instead of raising a hand.",
        },
        {
          label: "Tipping Culture",
          variant: "indigo",
          content:
            "Tipping is not customary in Japan. Instead, excellent service is expected as a standard. If you leave a tip, it might be returned to you.",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 単語",
      icon: "🗒️",
      iconColor: "green",
      items: [
        { jp: "メニュー", romaji: "menyuu", en: "menu" },
        { jp: "注文", romaji: "chuumon", en: "order" },
        { jp: "飲み物", romaji: "nomimono", en: "drink" },
        { jp: "食べ物", romaji: "tabemono", en: "food" },
        { jp: "デザート", romaji: "dezaato", en: "dessert" },
      ],
    },
    {
      type: "usage-note",
      title: "Using 'Kudasai' · 「ください」の使い方",
      icon: "ℹ️",
      iconColor: "amber",
      word: {
        jp: "ください",
        romaji: "kudasai",
        en: "please (give me)",
      },
      explanation:
        "Use <strong>ください</strong> to politely request something. It follows the object you want, such as <em>これをください</em> (this, please).",
    },
  ],
};

export default L12;

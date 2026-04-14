import type { LessonData } from "@/lib/lesson-types";

const L10: LessonData = {
  id: "L10",
  title: {
    jp: "〜してください",
    romaji: "〜shite kudasai",
    en: "Please do 〜",
  },
  topic: "Instructions & Requests",
  intro: {
    en: "In this lesson, you will learn how to make polite requests and give instructions using the て-form of verbs followed by ください. This is essential for workplace communication.",
    jp: "この課では、動詞のて形に「ください」をつけて、丁寧な依頼や指示をする方法を学びます。職場でのコミュニケーションに欠かせません。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Common Requests · よく使う依頼",
      icon: "✦",
      iconColor: "red",
      phrases: [
        { jp: "手伝ってください", romaji: "Tetsudatte kudasai", en: "Please help me", audio: "10-01" },
        { jp: "置いてください", romaji: "Oite kudasai", en: "Please put it down", audio: "10-02" },
        { jp: "持って行ってください", romaji: "Motte itte kudasai", en: "Please take it", audio: "10-03" },
        { jp: "片付けてください", romaji: "Katazukete kudasai", en: "Please tidy up", audio: "10-04" },
        { jp: "取ってください", romaji: "Totte kudasai", en: "Please pass it", audio: "10-05" },
        { jp: "捨ててください", romaji: "Sutete kudasai", en: "Please throw it away", audio: "10-06" },
        { jp: "並べてください", romaji: "Narabete kudasai", en: "Please arrange it", audio: "10-07" },
        { jp: "閉めてください", romaji: "Shimete kudasai", en: "Please close it", audio: "10-08" },
        { jp: "持って来てください", romaji: "Motte kite kudasai", en: "Please bring it", audio: "10-09" },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · 例文",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "すみません。ホチキス、貸してください。", romaji: "Sumimasen. Hochikisu, kashite kudasai.", en: "Excuse me. Please lend me the stapler." },
        { speaker: "B", jp: "どうぞ。", romaji: "Doozo.", en: "Here you are." },
        { speaker: "A", jp: "ありがとうございます。", romaji: "Arigatoo gozaimasu.", en: "Thank you." },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "和製英語 — Wasei Eigo",
          variant: "amber",
          content: "Words like 'ホチキス' and 'ガムテープ' are examples of wasei-eigo, which are English-sounding words created in Japan. They are not used in English-speaking countries.",
        },
        {
          label: "スマホの充電 — Charging a Smartphone",
          variant: "indigo",
          content: "In Japan, you can charge your smartphone at mobile carrier shops, electronics stores, and some restaurants. Be sure to use your own charger at restaurants.",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Using 〜てください · 使い方",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "〜てください",
        romaji: "〜te kudasai",
        en: "Please do 〜",
      },
      explanation: "This expression is used to make polite requests. It combines the て-form of a verb with ください. Use it in formal situations.",
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "🗣",
      iconColor: "green",
      items: [
        { jp: "ホチキス", romaji: "hochikisu", en: "stapler" },
        { jp: "ガムテープ", romaji: "gamu teepu", en: "duct tape" },
        { jp: "スマホ", romaji: "sumaho", en: "smartphone" },
        { jp: "充電器", romaji: "juudenki", en: "charger" },
      ],
    },
  ],
};

export default L10;

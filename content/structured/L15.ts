import type { LessonData } from "@/lib/lesson-types";

const L15: LessonData = {
  id: "L15",
  title: {
    jp: "やすみのひになにをしますか",
    romaji: "Yasumi no hi ni nani o shimasu ka",
    en: "What do you do on your days off?",
  },
  topic: "Free Time",
  intro: {
    en: "In this lesson, you'll learn how to talk about what you do on your days off and where to buy various items in Japan.",
    jp: "このレッスンでは、休みの日に何をするか、また日本でさまざまなものをどこで買うかについて学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Shopping Phrases · 買い物のフレーズ",
      icon: "🛒",
      iconColor: "green",
      phrases: [
        {
          jp: "電池がほしいんですが、どこで買えますか？",
          romaji: "Denchi ga hoshii n desu ga, doko de kaemasu ka?",
          en: "I need some batteries. Where can I buy them?",
          audio: "15-03",
        },
        {
          jp: "コンビニで買えますよ。",
          romaji: "Konbini de kaemasu yo.",
          en: "You can buy them at a convenience store.",
          audio: "15-03",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "🗣",
      iconColor: "red",
      lines: [
        { speaker: "A", jp: "ドライヤーがほしいんですが、どこにありますか？", romaji: "Doraiyaa ga hoshii n desu ga, doko ni arimasu ka?", en: "I need a hair dryer. Where can I find one?" },
        { speaker: "B", jp: "3階でございます。", romaji: "Sankai de gozaimasu.", en: "On the third floor." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "📚",
      iconColor: "amber",
      items: [
        { jp: "コンビニ", romaji: "konbini", en: "convenience store" },
        { jp: "デパート", romaji: "depaato", en: "department store" },
        { jp: "ホームセンター", romaji: "hoomu sentaa", en: "home improvement store" },
        { jp: "ドラッグストア", romaji: "doraggu sutoa", en: "drugstore" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌟",
      iconColor: "amber",
      notes: [
        {
          label: "コンビニ — Convenience Stores",
          variant: "amber",
          content: "Convenience stores in Japan are open 24 hours and offer a wide range of products and services, including food, drinks, and even bill payment services.",
        },
        {
          label: "100円ショップ — 100-yen Shops",
          variant: "indigo",
          content: "100-yen shops offer a variety of products at a flat rate of 100 yen, making them popular for affordable shopping.",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Using ほしい · Hoshii",
      icon: "💡",
      iconColor: "green",
      word: {
        jp: "ほしい",
        romaji: "hoshii",
        en: "want",
      },
      explanation: "Use ほしい to express wanting something. Combine it with んですが to politely ask for assistance or advice.",
    },
  ],
};

export default L15;

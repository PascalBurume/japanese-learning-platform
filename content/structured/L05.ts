import type { LessonData } from "@/lib/lesson-types";

const L05: LessonData = {
  id: "L05",
  title: {
    jp: "まいあさなんじにおきますか",
    romaji: "Maiasa nanji ni okimasu ka",
    en: "What time do you wake up every morning?",
  },
  topic: "Daily Schedule · 日常のスケジュール",
  intro: {
    en: "In this lesson, we will explore daily routines and how to talk about your likes and dislikes regarding food. You will learn how to express what you like and dislike, and how to ask others about their preferences.",
    jp: "このレッスンでは、日常のスケジュールや食べ物の好みについて話す方法を学びます。好きなものや嫌いなものを表現し、他の人の好みを尋ねる方法を学びます。",
  },
  sections: [
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "魚、好きですか？", romaji: "Sakana, suki desu ka?", en: "Do you like fish?" },
        { speaker: "B", jp: "はい、好きです。", romaji: "Hai, suki desu.", en: "Yes, I like it." },
        { speaker: "A", jp: "肉は？", romaji: "Niku wa?", en: "How about meat?" },
        { speaker: "B", jp: "肉は好きじゃないです。", romaji: "Niku wa suki ja nai desu.", en: "I don't like meat." },
      ],
    },
    {
      type: "phrase-list",
      title: "Food Preferences · 食べ物の好み",
      icon: "✦",
      iconColor: "red",
      phrases: [
        { jp: "好きです", romaji: "Suki desu", en: "I like it", audio: "05-01" },
        { jp: "好きじゃないです", romaji: "Suki ja nai desu", en: "I don't like it", audio: "05-02" },
        { jp: "ちょっと…", romaji: "Chotto…", en: "I don't really like it", audio: "05-03" },
      ],
    },
    {
      type: "vocab-grid",
      title: "Japanese Foods · 日本の食べ物",
      icon: "🍣",
      iconColor: "amber",
      items: [
        { jp: "刺身", romaji: "Sashimi", en: "Sashimi" },
        { jp: "寿司", romaji: "Sushi", en: "Sushi" },
        { jp: "天ぷら", romaji: "Tempura", en: "Tempura" },
        { jp: "うどん", romaji: "Udon", en: "Udon" },
        { jp: "そば", romaji: "Soba", en: "Soba" },
        { jp: "カレー", romaji: "Karee", en: "Curry" },
        { jp: "牛丼", romaji: "Gyuu-don", en: "Beef bowl" },
        { jp: "納豆", romaji: "Natto", en: "Natto" },
        { jp: "梅干し", romaji: "Umeboshi", en: "Pickled plum" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "納豆 — Natto",
          variant: "amber",
          content: "Natto is a traditional Japanese food made from fermented soybeans. It has a unique smell and sticky texture. While popular in Japan, it is often considered an acquired taste for foreigners.",
        },
        {
          label: "梅干し — Umeboshi",
          variant: "indigo",
          content: "Umeboshi are pickled plums known for their extreme sourness. They are often used in rice balls and as a side dish in meals.",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Expressing Preferences · 好みを表現する",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "好きです",
        romaji: "Suki desu",
        en: "I like it",
      },
      explanation: "Use <strong>好きです</strong> to express liking something. To say you don't like something, use <strong>好きじゃないです</strong>. For a softer expression, you can say <strong>ちょっと…</strong>.",
    },
  ],
};

export default L05;

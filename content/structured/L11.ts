import type { LessonData } from "@/lib/lesson-types";

const L11: LessonData = {
  id: "L11",
  title: {
    jp: "なにをたべますか",
    romaji: "Nani o tabemasu ka",
    en: "What do you eat?",
  },
  topic: "Food & Breakfast",
  intro: {
    en: "In this lesson, we explore how to talk about your food preferences and what you typically eat for breakfast.",
    jp: "このレッスンでは、食べ物の好みや普段の朝食について話す方法を学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Talking About Hobbies · 趣味について話す",
      icon: "🎨",
      iconColor: "green",
      phrases: [
        {
          jp: "趣味は何ですか？",
          romaji: "Shumi wa nan desu ka?",
          en: "What is your hobby?",
          audio: "11-01",
        },
        {
          jp: "ゲームです。",
          romaji: "Geemu desu.",
          en: "It's gaming.",
          audio: "11-02",
        },
        {
          jp: "買い物が好きです。",
          romaji: "Kaimono ga suki desu.",
          en: "I like shopping.",
          audio: "11-03",
        },
        {
          jp: "アニメが好きです。",
          romaji: "Anime ga suki desu.",
          en: "I like anime.",
          audio: "11-04",
        },
        {
          jp: "読書と映画です。",
          romaji: "Dokusho to eiga desu.",
          en: "Reading and movies.",
          audio: "11-05",
        },
        {
          jp: "スポーツです。あと、料理も好きです。",
          romaji: "Supoostu desu. Ato, ryouri mo suki desu.",
          en: "Sports. Also, I like cooking.",
          audio: "11-06",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "🗣",
      iconColor: "amber",
      lines: [
        { speaker: "A", jp: "趣味は何ですか？", romaji: "Shumi wa nan desu ka?", en: "What is your hobby?" },
        { speaker: "B", jp: "スポーツです。", romaji: "Supoostu desu.", en: "It's sports." },
        { speaker: "A", jp: "どんなスポーツが好きですか？", romaji: "Donna supoostu ga suki desu ka?", en: "What kind of sports do you like?" },
        { speaker: "B", jp: "バスケットボールと水泳が好きです。", romaji: "Basuketto booru to suiei ga suki desu.", en: "I like basketball and swimming." },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌸",
      iconColor: "red",
      notes: [
        {
          label: "日本のマンガ — Japanese Manga",
          variant: "amber",
          content:
            "In Japan, manga is a significant part of the culture, read by both children and adults. There are various genres, and many manga are adapted into anime or films. Popular titles like 'Dragon Ball' and 'One Piece' have global followings.",
        },
        {
          label: "日本のゲーム — Japanese Videogames",
          variant: "indigo",
          content:
            "Japanese videogames, like anime and manga, are a crucial part of Japan's pop culture. Iconic games like 'Super Mario Bros.' and 'Final Fantasy' have been enjoyed worldwide, and platforms like Nintendo Switch continue to innovate gaming experiences.",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Hobbies Vocabulary · 趣味の語彙",
      icon: "📝",
      iconColor: "green",
      items: [
        { jp: "スポーツ", romaji: "Supoostu", en: "Sports" },
        { jp: "音楽", romaji: "Ongaku", en: "Music" },
        { jp: "映画", romaji: "Eiga", en: "Movies" },
        { jp: "読書", romaji: "Dokusho", en: "Reading" },
        { jp: "買い物", romaji: "Kaimono", en: "Shopping" },
        { jp: "料理", romaji: "Ryouri", en: "Cooking" },
        { jp: "ゲーム", romaji: "Geemu", en: "Games" },
        { jp: "マンガ", romaji: "Manga", en: "Manga" },
        { jp: "アニメ", romaji: "Anime", en: "Anime" },
      ],
    },
    {
      type: "usage-note",
      title: "Using '何' · 'Nani'の使い方",
      icon: "🔍",
      iconColor: "amber",
      word: {
        jp: "何",
        romaji: "Nani",
        en: "What",
      },
      explanation:
        "The word '何' (nani) is used to ask questions about various topics. It can be pronounced as 'nan' or 'nani' depending on the context. Use 'nan' when followed by 'ですか' and 'nani' when followed by particles like 'を'.",
    },
  ],
};

export default L11;

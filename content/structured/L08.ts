import type { LessonData } from "@/lib/lesson-types";

const L08: LessonData = {
  id: "L08",
  title: {
    jp: "〜さんはどこにいますか",
    romaji: "〜san wa doko ni imasu ka",
    en: "Where is ~san?",
  },
  topic: "Locations",
  intro: {
    en: "In this lesson, you will learn how to ask and answer questions about the location of people and objects in a workplace setting.",
    jp: "このレッスンでは、職場で人や物の場所を尋ねたり答えたりする方法を学びます。",
  },
  sections: [
    {
      type: "vocab-grid",
      title: "Company Rooms · 会社の部屋",
      icon: "🏢",
      iconColor: "green",
      items: [
        { jp: "更衣室", romaji: "kooi-shitsu", en: "Changing room" },
        { jp: "食堂", romaji: "shokudoo", en: "Cafeteria" },
        { jp: "給湯室", romaji: "kyuutoo-shitsu", en: "Pantry" },
        { jp: "会議室", romaji: "kaigi-shitsu", en: "Meeting room" },
        { jp: "喫煙所", romaji: "kitsuenjo", en: "Smoking area" },
        { jp: "倉庫", romaji: "sooko", en: "Storage room" },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "🗣️",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "ここは男性の更衣室です。ここで着替えます。", romaji: "Koko wa dansei no kooi-shitsu desu. Koko de kigaemasu.", en: "This is the men's changing room. You change clothes here." },
        { speaker: "B", jp: "わかりました。", romaji: "Wakarimashita.", en: "I understand." },
        { speaker: "A", jp: "ここは給湯室です。ここでお茶をいれます。", romaji: "Koko wa kyuutoo-shitsu desu. Koko de ocha o iremasu.", en: "This is the pantry. You make tea here." },
        { speaker: "B", jp: "はい。", romaji: "Hai.", en: "Yes." },
      ],
    },
    {
      type: "phrase-list",
      title: "Location Phrases · 場所のフレーズ",
      icon: "📍",
      iconColor: "red",
      phrases: [
        { jp: "山田さんはどこにいますか？", romaji: "Yamada-san wa doko ni imasu ka?", en: "Where is Yamada-san?", audio: "08-08" },
        { jp: "食堂にいます。", romaji: "Shokudoo ni imasu.", en: "In the cafeteria.", audio: "08-09" },
        { jp: "辻さんはいますか？", romaji: "Tsuji-san wa imasu ka?", en: "Is Tsuji-san here?", audio: "08-10" },
        { jp: "倉庫です。", romaji: "Sooko desu.", en: "In the storage room.", audio: "08-11" },
      ],
    },
    {
      type: "usage-note",
      title: "Using あります and います",
      icon: "📝",
      iconColor: "amber",
      word: {
        jp: "あります・います",
        romaji: "arimasu / imasu",
        en: "to be (existence)",
      },
      explanation: "Use <strong>あります</strong> for inanimate objects and <strong>います</strong> for animate beings like people and animals. For example, <em>机の上にあります</em> (It's on the desk) and <em>山田さんは食堂にいます</em> (Yamada-san is in the cafeteria).",
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌸",
      iconColor: "amber",
      notes: [
        {
          label: "制服 — Seifuku (Uniforms)",
          variant: "amber",
          content: "In Japan, uniforms are common in workplaces and schools. They help identify staff and create a sense of unity. Even without uniforms, certain industries expect specific dress codes.",
        },
        {
          label: "お茶 — Ocha (Tea)",
          variant: "indigo",
          content: "In Japan, お茶 can refer to green tea or tea in general. Green tea is often served hot, but cold bottled versions are also popular. Other common teas include barley tea and matcha.",
        },
      ],
    },
  ],
};

export default L08;

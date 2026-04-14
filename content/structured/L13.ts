import type { LessonData } from "@/lib/lesson-types";

const L13: LessonData = {
  id: "L13",
  title: {
    jp: "〜にいきますか",
    romaji: "〜ni ikimasu ka",
    en: "Does it go to ~?",
  },
  topic: "Plans & Invitations",
  intro: {
    en: "In this lesson, you will learn how to ask whether a form of transport goes to a specific destination, understand the responses, and discuss commuting methods and durations.",
    jp: "この課では、交通機関が特定の目的地に行くかどうかを尋ね、その答えを理解し、通勤方法や所要時間について話します。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Transport Phrases · 交通のフレーズ",
      icon: "🚌",
      iconColor: "green",
      phrases: [
        {
          jp: "このバスは空港に行きますか？",
          romaji: "Kono basu wa kuukoo ni ikimasu ka?",
          en: "Does this bus go to the airport?",
          audio: "13-03",
        },
        {
          jp: "すみません、この電車は東新宿に行きますか？",
          romaji: "Sumimasen, kono densha wa Higashi-Shinjuku ni ikimasu ka?",
          en: "Excuse me, does this train go to Higashi-Shinjuku?",
          audio: "13-07",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "🗣",
      iconColor: "amber",
      lines: [
        {
          speaker: "A",
          jp: "すみません。このバスは市民病院に行きますか？",
          romaji: "Sumimasen. Kono basu wa shimin byooin ni ikimasu ka?",
          en: "Excuse me. Does this bus go to the municipal hospital?",
        },
        {
          speaker: "B",
          jp: "このバスは行きません。23番のバスです。",
          romaji: "Kono basu wa ikimasen. 23-ban no basu desu.",
          en: "This bus does not go there. It's the No. 23 bus.",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Transport Vocabulary · 交通の語彙",
      icon: "🚉",
      iconColor: "red",
      items: [
        { jp: "電車", romaji: "densha", en: "train" },
        { jp: "バス", romaji: "basu", en: "bus" },
        { jp: "タクシー", romaji: "takushii", en: "taxi" },
        { jp: "飛行機", romaji: "hikooki", en: "airplane" },
        { jp: "船", romaji: "fune", en: "ship" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌏",
      iconColor: "amber",
      notes: [
        {
          label: "通勤事情 — Commuting in Japan",
          variant: "amber",
          content:
            "In Japan, commuting methods vary between urban and rural areas. In cities, trains are commonly used, while cars are more essential in rural areas. Rush hour can be very crowded, especially in cities like Tokyo and Osaka.",
        },
        {
          label: "公共交通機関の利用 — Using Public Transport",
          variant: "indigo",
          content:
            "Japan has a variety of public transport options, including trains and buses. Understanding how to use these efficiently is crucial for daily life.",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Using the Particle に · 助詞「に」の使い方",
      icon: "📘",
      iconColor: "green",
      word: {
        jp: "に",
        romaji: "ni",
        en: "to (destination)",
      },
      explanation:
        "The particle <strong>に</strong> indicates the destination of movement. For example, in <strong>空港に行きます</strong> (I go to the airport), <strong>に</strong> marks the destination.",
    },
  ],
};

export default L13;

import type { LessonData } from "@/lib/lesson-types";

const L18: LessonData = {
  id: "L18",
  title: {
    jp: "どんないえですか",
    romaji: "Donnai ie desu ka",
    en: "What kind of house is it?",
  },
  topic: "Housing",
  intro: {
    en: "This lesson focuses on describing housing, rooms, and features. You'll learn how to talk about what you want to do on your days off and express desires related to travel and leisure activities in Japan.",
    jp: "このレッスンでは、住宅、部屋、特徴について説明することに焦点を当てます。また、休日にしたいことや、日本での旅行やレジャー活動に関連する願望を表現する方法を学びます。",
  },
  sections: [
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "もうすぐ夏休みですね。エジーニョさんはどうしますか？", romaji: "Mou sugu natsu yasumi desu ne. Ejīnyo-san wa dou shimasu ka?", en: "Summer vacation is coming soon, isn't it? What will you do, Ejīnyo-san?" },
        { speaker: "B", jp: "友だちが広島に住んでいます。会いに行きたいです。", romaji: "Tomodachi ga Hiroshima ni sundeimasu. Ai ni ikitai desu.", en: "I have a friend living in Hiroshima. I want to go see them." },
        { speaker: "A", jp: "へー、いいですね。", romaji: "Hē, ii desu ne.", en: "Oh, that's nice." },
      ],
    },
    {
      type: "phrase-list",
      title: "Desire Expressions · 願望の表現",
      icon: "✦",
      iconColor: "red",
      phrases: [
        { jp: "温泉に入りたいです。", romaji: "Onsen ni hairitai desu.", en: "I want to go to a hot spring.", audio: "18-01" },
        { jp: "雪が見たいです。", romaji: "Yuki ga mitai desu.", en: "I want to see snow.", audio: "18-02" },
        { jp: "新幹線に乗りたいです。", romaji: "Shinkansen ni noritai desu.", en: "I want to ride the Shinkansen.", audio: "18-03" },
        { jp: "どら焼きが食べたいです。", romaji: "Dorayaki ga tabetai desu.", en: "I want to eat dorayaki.", audio: "18-04" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "ゴールデンウィーク — Golden Week",
          variant: "amber",
          content:
            "Golden Week is a series of holidays in Japan from the end of April to early May. It includes Showa Day, Constitution Memorial Day, Greenery Day, and Children's Day. It is a time when many people travel, so planning ahead is essential.",
        },
        {
          label: "温泉 — Onsen (Hot Springs)",
          variant: "indigo",
          content:
            "Japan is famous for its hot springs due to its volcanic activity. Onsen etiquette includes washing before entering the bath and not soaking towels in the water. Popular onsen areas include Beppu and Kusatsu.",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "🗣",
      iconColor: "green",
      items: [
        { jp: "温泉", romaji: "onsen", en: "hot spring" },
        { jp: "旅行", romaji: "ryokou", en: "travel" },
        { jp: "休み", romaji: "yasumi", en: "holiday" },
        { jp: "友だち", romaji: "tomodachi", en: "friend" },
        { jp: "買い物", romaji: "kaimono", en: "shopping" },
      ],
    },
    {
      type: "usage-note",
      title: "Using たいです · Tai desu",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "たいです",
        romaji: "tai desu",
        en: "want to",
      },
      explanation:
        "The expression <strong>たいです</strong> is used to express a desire to do something. It is formed by dropping the ます from the verb's masu-form and adding <strong>たいです</strong>. For example, <em>買います</em> (kaimasu) becomes <em>買いたいです</em> (kaitai desu) to mean 'want to buy'.",
    },
  ],
};

export default L18;

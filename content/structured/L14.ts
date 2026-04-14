import type { LessonData } from "@/lib/lesson-types";

const L14: LessonData = {
  id: "L14",
  title: {
    jp: "大きな建物ですね",
    romaji: "Ookina tatemono desu ne",
    en: "That's a big building, isn't it?",
  },
  topic: "Walking the Town",
  intro: {
    en: "In this lesson, you'll learn how to ask for the location of facilities like toilets, ATMs, and convenience stores while exploring a town.",
    jp: "このレッスンでは、街を歩きながらトイレやATM、コンビニなどの場所を尋ねる方法を学びます。",
  },
  sections: [
    {
      type: "dialogue",
      title: "Sample Dialogues · かいわ",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "すみません。トイレは、どこですか？", romaji: "Sumimasen. Toire wa, doko desu ka?", en: "Excuse me. Where is the toilet?" },
        { speaker: "B", jp: "あちらです。", romaji: "Achira desu.", en: "Over there." },
        { speaker: "A", jp: "どうも。", romaji: "Doomo.", en: "Thank you." },
        { speaker: "A", jp: "あのう、飲み物の自動販売機は、どこにありますか？", romaji: "Anou, nomimono no jidou hanbaiki wa, doko ni arimasu ka?", en: "Excuse me, where is the vending machine for drinks?" },
        { speaker: "B", jp: "あっちにありますよ。", romaji: "Acchi ni arimasu yo.", en: "It's over there." },
        { speaker: "A", jp: "ありがとうございます。", romaji: "Arigatoo gozaimasu.", en: "Thank you very much." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Location Vocabulary · 場所の語彙",
      icon: "📍",
      iconColor: "red",
      items: [
        { jp: "上", romaji: "ue", en: "above" },
        { jp: "下", romaji: "shita", en: "below" },
        { jp: "前", romaji: "mae", en: "in front" },
        { jp: "後ろ", romaji: "ushiro", en: "behind" },
        { jp: "中", romaji: "naka", en: "inside" },
        { jp: "横", romaji: "yoko", en: "beside" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "コインロッカー — Coin Lockers",
          variant: "amber",
          content:
            "In Japan, coin lockers are found in many places such as train stations and shopping streets. They are convenient for storing belongings temporarily. The cost varies by size, and some lockers accept payment via prepaid cards.",
        },
        {
          label: "自動販売機 — Vending Machines",
          variant: "indigo",
          content:
            "Japan has a high number of vending machines, selling not only drinks but also snacks, magazines, and even umbrellas. Some vending machines require an adult ID card (taspo) for purchasing cigarettes.",
        },
      ],
    },
    {
      type: "usage-note",
      title: "How to Ask for Locations · 場所の尋ね方",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "どこですか？",
        romaji: "Doko desu ka?",
        en: "Where is it?",
      },
      explanation:
        "Use this phrase to ask where something is. For example, トイレはどこですか？ (Where is the toilet?). It is a simple and direct way to inquire about locations.",
    },
  ],
};

export default L14;

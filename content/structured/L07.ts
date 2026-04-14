import type { LessonData } from "@/lib/lesson-types";

const L07: LessonData = {
  id: "L07",
  title: {
    jp: "〜がふたつあります",
    romaji: "〜ga futatsu arimasu",
    en: "There are two of them",
  },
  topic: "Quantities & Existence",
  intro: {
    en: "In this lesson, you'll learn how to describe the quantities and existence of objects using あります and います. This will help you talk about what is present in a house or room.",
    jp: "このレッスンでは、ありますといますを使って物の数や存在を説明する方法を学びます。これにより、家や部屋に何があるかを話すことができます。",
  },
  sections: [
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "Nakagawa", jp: "どうぞ。入ってください。", romaji: "Doozo. Haitte kudasai.", en: "Please, come in." },
        { speaker: "Son & Thanh", jp: "はい。", romaji: "Hai.", en: "Yes." },
        { speaker: "Nakagawa", jp: "ここは玄関です。くつを脱いでください。", romaji: "Koko wa genkan desu. Kutsu o nuide kudasai.", en: "This is the entrance. Please take off your shoes." },
        { speaker: "Son & Thanh", jp: "はい。", romaji: "Hai.", en: "Yes." },
        { speaker: "Nakagawa", jp: "ここは管理人室です。", romaji: "Koko wa kanrininshitsu desu.", en: "This is the caretaker's room." },
        { speaker: "Caretaker", jp: "こんにちは。", romaji: "Konnichiwa.", en: "Hello." },
        { speaker: "Son", jp: "お世話になります。", romaji: "Osewa ni narimasu.", en: "I’ll be in your care." },
        { speaker: "Thanh", jp: "よろしくお願いします。", romaji: "Yoroshiku onegaishimasu.", en: "Please take care of us." },
        { speaker: "Nakagawa", jp: "ここはトイレです。", romaji: "Koko wa toire desu.", en: "This is the toilet." },
        { speaker: "Thanh", jp: "はい。", romaji: "Hai.", en: "Yes." },
        { speaker: "Nakagawa", jp: "ここは台所です。", romaji: "Koko wa daidokoro desu.", en: "This is the kitchen." },
        { speaker: "Son", jp: "はい。", romaji: "Hai.", en: "Yes." },
        { speaker: "Nakagawa", jp: "ここは食堂です。ご飯を食べます。", romaji: "Koko wa shokudoo desu. Gohan o tabemasu.", en: "This is the dining room. We eat meals here." },
        { speaker: "Son", jp: "わかりました。", romaji: "Wakarimashita.", en: "Understood." },
        { speaker: "Nakagawa", jp: "ここはお風呂です。", romaji: "Koko wa ofuro desu.", en: "This is the bath." },
        { speaker: "Thanh", jp: "はい。", romaji: "Hai.", en: "Yes." },
        { speaker: "Nakagawa", jp: "1階に部屋が4つあります。ここはソンさんの部屋です。", romaji: "Ikkai ni heya ga yottsu arimasu. Koko wa Son-san no heya desu.", en: "There are four rooms on the first floor. This is Son-san's room." },
        { speaker: "Son", jp: "あ、はい。", romaji: "A, hai.", en: "Oh, yes." },
        { speaker: "Nakagawa", jp: "ここに階段があります。2階にタインさんの部屋があります。", romaji: "Koko ni kaidan ga arimasu. Nikai ni Thanh-san no heya ga arimasu.", en: "Here are the stairs. Thanh-san's room is on the second floor." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Household Vocabulary · 家の語彙",
      icon: "🏠",
      iconColor: "amber",
      items: [
        { jp: "玄関", romaji: "genkan", en: "entrance" },
        { jp: "台所", romaji: "daidokoro", en: "kitchen" },
        { jp: "食堂", romaji: "shokudoo", en: "dining room" },
        { jp: "お風呂", romaji: "ofuro", en: "bath" },
        { jp: "部屋", romaji: "heya", en: "room" },
        { jp: "階段", romaji: "kaidan", en: "stairs" },
        { jp: "管理人室", romaji: "kanrininshitsu", en: "caretaker's room" },
        { jp: "トイレ", romaji: "toire", en: "toilet" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "玄関 — Genkan (Entrance)",
          variant: "amber",
          content:
            "In Japanese homes, the <strong>genkan</strong> serves as a transition space from the outside to the inside. Shoes are removed here to keep the interior clean.",
        },
        {
          label: "和室 — Washitsu (Japanese-style Room)",
          variant: "indigo",
          content:
            "A <strong>washitsu</strong> is a traditional Japanese room with tatami flooring. It often includes features like <strong>fusuma</strong> (sliding doors) and <strong>shooji</strong> (paper screens).",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Using あります and います",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "あります / います",
        romaji: "arimasu / imasu",
        en: "there is / there are",
      },
      explanation:
        "Use <strong>あります</strong> for inanimate objects and <strong>います</strong> for living things. For example, '犬がいます' (Inu ga imasu) means 'There is a dog.'",
    },
  ],
};

export default L07;

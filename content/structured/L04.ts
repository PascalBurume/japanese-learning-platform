import type { LessonData } from "@/lib/lesson-types";

const L04: LessonData = {
  id: "L04",
  title: {
    jp: "〜にすんでいます",
    romaji: "〜ni sundeimasu",
    en: "Where You Live",
  },
  topic: "Talking about where you live and your age",
  intro: {
    en: "In this lesson, you will learn how to talk about where you live and your age in Japanese. Understanding these expressions will help you introduce yourself and ask about others.",
    jp: "このレッスンでは、住んでいる場所や年齢について日本語で話す方法を学びます。これらの表現を理解することで、自己紹介や他の人について質問することができます。",
  },
  sections: [
    {
      type: "vocab-grid",
      title: "Family Vocabulary · 家族の言葉",
      icon: "👪",
      iconColor: "green",
      items: [
        { jp: "父", romaji: "chichi", en: "father" },
        { jp: "母", romaji: "haha", en: "mother" },
        { jp: "兄", romaji: "ani", en: "older brother" },
        { jp: "姉", romaji: "ane", en: "older sister" },
        { jp: "弟", romaji: "otooto", en: "younger brother" },
        { jp: "妹", romaji: "imooto", en: "younger sister" },
        { jp: "夫", romaji: "otto", en: "husband" },
        { jp: "妻", romaji: "tsuma", en: "wife" },
        { jp: "子ども", romaji: "kodomo", en: "child" },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogues · 例文",
      icon: "🗣",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "井上さん、こんにちは。", romaji: "Inoue-san, konnichiwa.", en: "Hello, Inoue-san." },
        { speaker: "B", jp: "こんにちは。呉さん、夫と子どもです。", romaji: "Konnichiwa. Kure-san, otto to kodomo desu.", en: "Hello. This is my husband and child." },
        { speaker: "A", jp: "石田さん。", romaji: "Ishida-san.", en: "Ishida-san." },
        { speaker: "B", jp: "バトさん。紹介します。妹と弟です。", romaji: "Bato-san. Shookai shimasu. Imooto to otooto desu.", en: "Bato-san. Let me introduce you. This is my younger sister and brother." },
      ],
    },
    {
      type: "usage-note",
      title: "Using '〜に住んでいます' · 〜ni sundeimasu",
      icon: "🏠",
      iconColor: "amber",
      word: {
        jp: "住んでいます",
        romaji: "sundeimasu",
        en: "live",
      },
      explanation:
        "Use <strong>〜に住んでいます</strong> to indicate where someone lives. For example, <em>東京に住んでいます</em> means 'I live in Tokyo'. Use the particle <strong>に</strong> after the place name.",
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌏",
      iconColor: "amber",
      notes: [
        {
          label: "Asking Age in Japan",
          variant: "amber",
          content:
            "In Japan, asking someone's age can be seen as rude by some, but it is also quite common. Age can determine social hierarchy, which is important in Japanese culture. If you don't want to reveal your age, you can say <strong>秘密です</strong> (It's a secret) or joke with <strong>ずっと18歳です</strong> (I'm forever 18).",
        },
        {
          label: "Japanese Cities",
          variant: "indigo",
          content:
            "Tokyo is the capital of Japan and is known for its high population density. Other major cities include Osaka, Kyoto, and Fukuoka. Knowing the locations of these cities can be helpful when discussing where you live.",
        },
      ],
    },
    {
      type: "phrase-list",
      title: "Common Phrases · よく使う表現",
      icon: "💬",
      iconColor: "red",
      phrases: [
        {
          jp: "どこに住んでいますか？",
          romaji: "Doko ni sundeimasu ka?",
          en: "Where do you live?",
          audio: "04-07",
        },
        {
          jp: "何歳ですか？",
          romaji: "Nan-sai desu ka?",
          en: "How old are you?",
          audio: "04-08",
        },
        {
          jp: "家族はどこに住んでいますか？",
          romaji: "Kazoku wa doko ni sundeimasu ka?",
          en: "Where does your family live?",
          audio: "04-09",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Numbers and Ages · 数字と年齢",
      icon: "🔢",
      iconColor: "green",
      items: [
        { jp: "1", romaji: "ichi", en: "one" },
        { jp: "2", romaji: "ni", en: "two" },
        { jp: "3", romaji: "san", en: "three" },
        { jp: "4", romaji: "yon", en: "four" },
        { jp: "5", romaji: "go", en: "five" },
        { jp: "6", romaji: "roku", en: "six" },
        { jp: "7", romaji: "nana", en: "seven" },
        { jp: "8", romaji: "hachi", en: "eight" },
        { jp: "9", romaji: "kyuu", en: "nine" },
        { jp: "10", romaji: "juu", en: "ten" },
        { jp: "25", romaji: "nijuu-go", en: "twenty-five" },
        { jp: "99", romaji: "kyuujuu-kyuu", en: "ninety-nine" },
      ],
    },
  ],
};

export default L04;

import type { LessonData } from "@/lib/lesson-types";

const L03: LessonData = {
  id: "L03",
  title: {
    jp: "はじめまして",
    romaji: "Hajimemashite",
    en: "Nice to meet you",
  },
  topic: "Self-Introduction",
  intro: {
    en: "In this lesson, you will learn how to introduce yourself, including stating your name, country, and hometown.",
    jp: "このレッスンでは、自分の名前、国、出身地を含めて自己紹介の方法を学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Key Phrases · 重要なフレーズ",
      icon: "✦",
      iconColor: "red",
      phrases: [
        {
          jp: "はじめまして。",
          romaji: "Hajimemashite.",
          en: "Nice to meet you.",
          audio: "03-01",
        },
        {
          jp: "よろしくお願いします。",
          romaji: "Yoroshiku onegaishimasu.",
          en: "Nice to meet you (please treat me well).",
          audio: "03-02",
        },
        {
          jp: "私はトンです。",
          romaji: "Watashi wa Ton desu.",
          en: "I am Ton.",
          audio: "03-03",
        },
        {
          jp: "タイから来ました。",
          romaji: "Tai kara kimashita.",
          en: "I am from Thailand.",
          audio: "03-04",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · 例文",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "はじめまして。トンです。タイから来ました。", romaji: "Hajimemashite. Ton desu. Tai kara kimashita.", en: "Nice to meet you. I am Ton. I am from Thailand." },
        { speaker: "B", jp: "はじめまして。ヤミンです。ミャンマーから来ました。", romaji: "Hajimemashite. Yamin desu. Myanmaa kara kimashita.", en: "Nice to meet you. I am Yamin. I am from Myanmar." },
        { speaker: "C", jp: "はじめまして。私はマルシアです。ブラジルから来ました。", romaji: "Hajimemashite. Watashi wa Marushia desu. Burajiru kara kimashita.", en: "Nice to meet you. I am Márcia. I am from Brazil." },
        { speaker: "D", jp: "パクです。パク・ソンジンです。韓国から来ました。", romaji: "Paku desu. Paku Sonjin desu. Kankoku kara kimashita.", en: "I am Park. I am Park Seong-jin. I am from Korea." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "🗣",
      iconColor: "green",
      items: [
        { jp: "名前", romaji: "namae", en: "name" },
        { jp: "国", romaji: "kuni", en: "country" },
        { jp: "出身", romaji: "shusshin", en: "hometown" },
        { jp: "私", romaji: "watashi", en: "I / myself" },
      ],
    },
    {
      type: "usage-note",
      title: "Using です and じゃないです",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "です",
        romaji: "desu",
        en: "is/am/are",
      },
      explanation:
        "The word <strong>です</strong> is used to end a sentence politely, indicating a state of being. To negate, use <strong>じゃないです</strong> for casual speech or <strong>ではありません</strong> for formal contexts.",
    },
    {
      type: "culture-note",
      title: "Japanese Naming Conventions · 日本の名前の呼び方",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "Using ～さん",
          variant: "amber",
          content:
            "In Japan, it is common to use <strong>～さん</strong> after a person's name to show respect. This can be used for both men and women, regardless of age.",
        },
        {
          label: "First Name vs. Family Name",
          variant: "indigo",
          content:
            "Japanese people often use family names with <strong>～さん</strong> in formal situations. Given names are typically used among family and close friends.",
        },
      ],
    },
  ],
};

export default L03;

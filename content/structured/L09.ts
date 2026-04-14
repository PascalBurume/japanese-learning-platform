import type { LessonData } from "@/lib/lesson-types";

const L09: LessonData = {
  id: "L09",
  title: {
    jp: "えきまでどうやっていきますか",
    romaji: "Eki made dou yatte ikimasu ka",
    en: "How do you get to the station?",
  },
  topic: "Transportation",
  intro: {
    en: "In this lesson, you will learn how to ask for and give directions, discuss transportation methods, and talk about travel times in Japanese.",
    jp: "このレッスンでは、道案内をしたり、交通手段について話したり、旅行時間について日本語で話す方法を学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Common Phrases · よく使うフレーズ",
      icon: "✈️",
      iconColor: "red",
      phrases: [
        {
          jp: "えきまでどうやっていきますか？",
          romaji: "Eki made dou yatte ikimasu ka?",
          en: "How do you get to the station?",
          audio: "09-01",
        },
        {
          jp: "バスでいきます。",
          romaji: "Basu de ikimasu.",
          en: "I go by bus.",
          audio: "09-02",
        },
        {
          jp: "じかんはどのくらいかかりますか？",
          romaji: "Jikan wa dono kurai kakarimasu ka?",
          en: "How long does it take?",
          audio: "09-03",
        },
        {
          jp: "だいたい30分です。",
          romaji: "Daitai sanjuppun desu.",
          en: "About 30 minutes.",
          audio: "09-04",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "🚗",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "えきまでどうやっていきますか？", romaji: "Eki made dou yatte ikimasu ka?", en: "How do you get to the station?" },
        { speaker: "B", jp: "バスでいきます。", romaji: "Basu de ikimasu.", en: "I go by bus." },
        { speaker: "A", jp: "じかんはどのくらいかかりますか？", romaji: "Jikan wa dono kurai kakarimasu ka?", en: "How long does it take?" },
        { speaker: "B", jp: "だいたい30分です。", romaji: "Daitai sanjuppun desu.", en: "About 30 minutes." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · たんご",
      icon: "🚌",
      iconColor: "amber",
      items: [
        { jp: "駅", romaji: "eki", en: "station" },
        { jp: "バス", romaji: "basu", en: "bus" },
        { jp: "電車", romaji: "densha", en: "train" },
        { jp: "自転車", romaji: "jitensha", en: "bicycle" },
        { jp: "歩く", romaji: "aruku", en: "walk" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · ぶんかノート",
      icon: "🌏",
      iconColor: "amber",
      notes: [
        {
          label: "朝礼 — Chōrei (Morning Assembly)",
          variant: "amber",
          content: "In many Japanese companies, employees start their day with a morning assembly called chōrei. It includes greetings and sharing work information.",
        },
        {
          label: "公営プール — Kōei Pūru (Public Pools)",
          variant: "indigo",
          content: "Public pools in Japan are typically open from July to August. They are affordable and have specific rules, such as wearing a swimming cap.",
        },
        {
          label: "映画館 — Eigakan (Cinema)",
          variant: "red",
          content: "Japanese cinemas often have assigned seating and show a variety of films. It's common to stay seated until all credits have finished.",
        },
      ],
    },
  ],
};

export default L09;

import type { LessonData } from "@/lib/lesson-types";

const L16: LessonData = {
  id: "L16",
  title: {
    jp: "しゅみはなんですか",
    romaji: "Shumi wa nan desu ka",
    en: "What is your hobby?",
  },
  topic: "Hobbies",
  intro: {
    en: "In this lesson, you will learn how to ask about and discuss hobbies, interests, and social media profiles in Japanese.",
    jp: "このレッスンでは、日本語で趣味や興味、ソーシャルメディアのプロフィールについて話す方法を学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Common Phrases · よく使うフレーズ",
      icon: "💬",
      iconColor: "green",
      phrases: [
        {
          jp: "しゅみはなんですか？",
          romaji: "Shumi wa nan desu ka?",
          en: "What is your hobby?",
          audio: "16-01",
        },
        {
          jp: "わたしのしゅみはえいがをみることです。",
          romaji: "Watashi no shumi wa eiga o miru koto desu.",
          en: "My hobby is watching movies.",
          audio: "16-02",
        },
        {
          jp: "どんなスポーツがすきですか？",
          romaji: "Donna supootsu ga suki desu ka?",
          en: "What kind of sports do you like?",
          audio: "16-03",
        },
        {
          jp: "わたしはサッカーがすきです。",
          romaji: "Watashi wa sakkaa ga suki desu.",
          en: "I like soccer.",
          audio: "16-04",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "🗨️",
      iconColor: "green",
      lines: [
        {
          speaker: "A",
          jp: "しゅみはなんですか？",
          romaji: "Shumi wa nan desu ka?",
          en: "What is your hobby?",
        },
        {
          speaker: "B",
          jp: "わたしのしゅみはりょうりです。",
          romaji: "Watashi no shumi wa ryoori desu.",
          en: "My hobby is cooking.",
        },
        {
          speaker: "A",
          jp: "どんなりょうりをつくりますか？",
          romaji: "Donna ryoori o tsukurimasu ka?",
          en: "What kind of food do you cook?",
        },
        {
          speaker: "B",
          jp: "イタリアりょうりをよくつくります。",
          romaji: "Itaria ryoori o yoku tsukurimasu.",
          en: "I often cook Italian food.",
        },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "🗒️",
      iconColor: "amber",
      items: [
        { jp: "趣味", romaji: "shumi", en: "hobby" },
        { jp: "映画", romaji: "eiga", en: "movie" },
        { jp: "料理", romaji: "ryoori", en: "cooking" },
        { jp: "スポーツ", romaji: "supootsu", en: "sports" },
        { jp: "音楽", romaji: "ongaku", en: "music" },
        { jp: "旅行", romaji: "ryokoo", en: "travel" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌟",
      iconColor: "amber",
      notes: [
        {
          label: "趣味と日本文化",
          variant: "amber",
          content:
            "In Japan, having a hobby is often seen as an important aspect of personal development. Many people join clubs or circles to pursue their interests, ranging from traditional arts like tea ceremony to modern activities like gaming.",
        },
        {
          label: "ソーシャルメディアのプロフィール",
          variant: "indigo",
          content:
            "Social media profiles in Japan often include sections for hobbies and interests. This is a common way for people to connect over shared interests and find like-minded communities online.",
        },
      ],
    },
  ],
};

export default L16;

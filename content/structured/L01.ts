import type { LessonData } from "@/lib/lesson-types";

const L01: LessonData = {
  id: "L01",
  title: {
    jp: "おはようございます",
    romaji: "Ohayoo gozaimasu",
    en: "Good morning — Greetings in Japanese",
  },
  topic: "Greetings · あいさつ",
  intro: {
    en: "In your language, what do you say when you meet someone or when you leave? Does it change depending on the time of day or who you're speaking to? In Japanese, greetings also vary by time and formality.",
    jp: "母語では、人に会ったときや別れるとき、どんなあいさつをしますか？時間や相手によって違いますか？",
  },
  sections: [
    {
      type: "time-of-day",
      title: "Greetings by Time of Day · 時間のあいさつ",
      icon: "☀",
      iconColor: "red",
      cards: [
        {
          period: "morning",
          label: "① Morning · あさ",
          jp: "おはようございます",
          romaji: "Ohayoo gozaimasu",
          en: "Good morning (polite)",
        },
        {
          period: "afternoon",
          label: "② Afternoon · ひる",
          jp: "こんにちは",
          romaji: "Konnichiwa",
          en: "Hello / Good afternoon",
        },
        {
          period: "evening",
          label: "③ Evening · よる",
          jp: "こんばんは",
          romaji: "Konbanwa",
          en: "Good evening",
        },
      ],
    },
    {
      type: "compare",
      title: "Polite vs. Casual · ていねいとくだけた",
      icon: "⇅",
      iconColor: "green",
      pairs: [
        {
          polite: { jp: "おはようございます", romaji: "Ohayoo gozaimasu" },
          casual: { jp: "おはよう", romaji: "Ohayoo" },
        },
      ],
      note: 'Use <strong>おはようございます</strong> with teachers, seniors, or strangers. Use <strong>おはよう</strong> with close friends, family, or classmates.',
    },
    {
      type: "phrase-list",
      title: "Farewell Phrases · さようなら",
      icon: "✦",
      iconColor: "red",
      phrases: [
        {
          jp: "じゃあ、また。",
          romaji: "Jaa, mata.",
          en: "See you later. (casual)",
          audio: "01-10",
        },
        {
          jp: "しつれいします。",
          romaji: "Shitsureeshimasu.",
          en: "Excuse me / Goodbye (formal)",
          audio: "01-11",
        },
        {
          jp: "お先に失礼します。",
          romaji: "Osaki ni shitsureeshimasu.",
          en: "I'll leave before you (polite, workplace)",
          audio: "01-12",
        },
        {
          jp: "おやすみなさい。",
          romaji: "Oyasuminasai.",
          en: "Good night (polite)",
          audio: "01-13",
        },
        {
          jp: "お疲れさまでした。",
          romaji: "Otsukaresama deshita.",
          en: "Thank you for your hard work",
          audio: "01-14",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "おはようございます。", romaji: "Ohayoo gozaimasu.", en: "Good morning." },
        { speaker: "B", jp: "あ、おはようございます。", romaji: "A, ohayoo gozaimasu.", en: "Oh, good morning!" },
        { speaker: "A", jp: "失礼します。", romaji: "Shitsureeshimasu.", en: "Excuse me (I'll be going now)." },
        { speaker: "B", jp: "じゃあ、また。", romaji: "Jaa, mata.", en: "See you later!" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · ぶんかノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "おじぎ — Ojigi (Bowing)",
          variant: "amber",
          content:
            'In Japan, people <strong>bow from the waist</strong> when greeting one another. This is called <strong>おじぎ (ojigi)</strong>. The deeper you bow, the more respectful it is. When you meet a friend on the street, you can simply nod your head lightly. It is <strong>not common</strong> to hug or kiss someone on the cheeks when you meet them. Handshakes exist in business contexts, but are also not very common.',
        },
        {
          label: "さようなら — Sayoonara",
          variant: "indigo",
          content:
            'Although <strong>さようなら</strong> is well-known abroad, it is <strong>rarely used in daily life</strong> in Japan. It is mainly used at school (between students and teachers) or when saying goodbye to someone you may never see again. In daily situations, people prefer <strong>じゃあ、また</strong> (casual) or <strong>失礼します</strong> (formal).',
        },
      ],
    },
    {
      type: "usage-note",
      title: "When to Use すみません · Sumimasen",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "すみません",
        romaji: "Sumimasen",
        en: "I'm sorry / Excuse me / Thank you (apology+thanks)",
      },
      explanation:
        'Use <strong>すみません</strong> when apologizing or when someone does something nice for you and you feel it has caused them inconvenience — for example, if someone gives up their seat on the train. Do <em>not</em> use it for simple compliments or congratulations — use <strong>ありがとう</strong> in those cases.',
    },
  ],
};

export default L01;

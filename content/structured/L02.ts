import type { LessonData } from "@/lib/lesson-types";

const L02: LessonData = {
  id: "L02",
  title: {
    jp: "すみません、よくわかりません",
    romaji: "Sumimasen, yoku wakarimasen",
    en: "Excuse me, I don't understand well",
  },
  topic: "Clarification",
  intro: {
    en: "What should you do if you don’t understand what someone has said? What should you do when you don’t know how to say something in Japanese?",
    jp: "相手の言っていることがわからないとき、どうしますか？日本語で言いたいけれど、ことばがわからないとき、どうすればいいですか？",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Clarification Phrases · 確認のフレーズ",
      icon: "❓",
      iconColor: "red",
      phrases: [
        {
          jp: "もういちど、お願いします。",
          romaji: "Moo ichido, onegaishimasu.",
          en: "Please say it again.",
          audio: "02-01",
        },
        {
          jp: "よくわかりません。",
          romaji: "Yoku wakarimasen.",
          en: "I don't understand well.",
          audio: "02-02",
        },
        {
          jp: "もう少し、ゆっくり言ってください。",
          romaji: "Moo sukoshi, yukkuri itte kudasai.",
          en: "Please say it a little slower.",
          audio: "02-03",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "💬",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "在留カード、見せてください。", romaji: "Zairyuu kaado, misete kudasai.", en: "Please show me your residence card." },
        { speaker: "B", jp: "すみません。よくわかりません。", romaji: "Sumimasen. Yoku wakarimasen.", en: "Excuse me. I don't understand well." },
        { speaker: "A", jp: "えー、在留カード、レジデンスカードです。", romaji: "Ee, zairyuu kaado, rejidensu kaado desu.", en: "Uh, residence card, it's a residence card." },
        { speaker: "B", jp: "あ、はい。", romaji: "A, hai.", en: "Oh, yes." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Vocabulary · 語彙",
      icon: "🗣",
      iconColor: "amber",
      items: [
        { jp: "在留カード", romaji: "zairyuu kaado", en: "residence card" },
        { jp: "名前", romaji: "namae", en: "name" },
        { jp: "部屋", romaji: "heya", en: "room" },
        { jp: "傘", romaji: "kasa", en: "umbrella" },
        { jp: "スマホ", romaji: "sumaho", en: "smartphone" },
        { jp: "免許証", romaji: "menkyoshoo", en: "driver's license" },
        { jp: "蚊", romaji: "ka", en: "mosquito" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌏",
      iconColor: "amber",
      notes: [
        {
          label: "在留カード — Zairyuu Kaado (Residence Card)",
          variant: "amber",
          content:
            "A residence card is used as a personal ID for foreign residents in Japan. People who will be living in Japan for three months or more will receive one. The card contains information such as name, age, sex, nationality/region, address in Japan, status of residence, and whether or not the person is allowed to work in Japan. It also has a photo of the person. Foreign residents in Japan must always have this card with them. If someone asks you to show your residence card but you do not have it, it could be a problem.",
        },
        {
          label: "おでん — Oden",
          variant: "indigo",
          content:
            "Oden is a pot of ingredients stewed in seasoned soup stock such as radish, potato, hard-boiled eggs, beef tendon, kelp, konnyaku (a jelly-like food made from the konjac plant), and nerimono (fishcake). It is especially popular in the cold seasons. You can enjoy oden at specialty restaurants or at street stalls while having a drink. It is also available at convenience stores in winter.",
        },
        {
          label: "略語 — Abbreviations",
          variant: "red",
          content:
            "Sumaho is an abbreviation of the word sumaatohon (smartphone). Such abbreviations are frequently used in Japanese. Japanese abbreviations are made by omitting the end of the word, or by combining one or two characters from each part of a compound word. Many abbreviations are made from words of foreign origin, but they are sometimes created from Japanese kanji and people’s names.",
        },
        {
          label: "蚊 — Mosquitoes",
          variant: "amber",
          content:
            "Mosquitoes appear in summer. If you go out, especially in the evenings, they may bite you and suck your blood. This will make your skin very itchy. However, mosquitoes in Japan rarely transmit infectious diseases such as malaria or dengue fever, so you do not need to worry. To avoid being bitten by mosquitoes, you can spray your arms and legs with insect repellent. Another way is to burn incense with ingredients that kill mosquitoes. This is known as katori senkoo (mosquito repellent incense).",
        },
      ],
    },
  ],
};

export default L02;

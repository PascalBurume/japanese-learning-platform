import type { LessonData } from "@/lib/lesson-types";

const L06: LessonData = {
  id: "L06",
  title: {
    jp: "いくらですか",
    romaji: "Ikura desu ka",
    en: "How much is it?",
  },
  topic: "Shopping",
  intro: {
    en: "In this lesson, you'll learn how to navigate a fast food menu, order food, and understand prices in Japanese. You'll also explore the culture of Japanese fast food and izakaya dining.",
    jp: "このレッスンでは、ファストフードのメニューを読み、注文し、価格を理解する方法を学びます。また、日本のファストフードと居酒屋の文化についても学びます。",
  },
  sections: [
    {
      type: "phrase-list",
      title: "Ordering Phrases · 注文のフレーズ",
      icon: "🍔",
      iconColor: "red",
      phrases: [
        {
          jp: "チーズバーガーください。",
          romaji: "Chiizubaagaa kudasai.",
          en: "Cheeseburger, please.",
          audio: "06-01",
        },
        {
          jp: "ホットコーヒー、お願いします。",
          romaji: "Hotto koohii, onegaishimasu.",
          en: "Hot coffee, please.",
          audio: "06-02",
        },
        {
          jp: "テイクアウトで。",
          romaji: "Teikuauto de.",
          en: "To take out, please.",
          audio: "06-03",
        },
        {
          jp: "こちらでお召し上がりですか？",
          romaji: "Kochira de omeshiagari desu ka?",
          en: "Would you like to eat in?",
          audio: "06-04",
        },
      ],
    },
    {
      type: "dialogue",
      title: "Sample Dialogue · サンプル会話",
      icon: "🗨️",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "いらっしゃいませ。おうかがいします。", romaji: "Irasshaimase. Oukagai shimasu.", en: "Welcome. May I take your order?" },
        { speaker: "B", jp: "ホットコーヒー、お願いします。", romaji: "Hotto koohii, onegaishimasu.", en: "Hot coffee, please." },
        { speaker: "A", jp: "サイズは？", romaji: "Saizu wa?", en: "What size?" },
        { speaker: "B", jp: "Sサイズで。", romaji: "Esu saizu de.", en: "Size S, please." },
        { speaker: "A", jp: "こちらでお召し上がりですか？", romaji: "Kochira de omeshiagari desu ka?", en: "Would you like to eat in?" },
        { speaker: "B", jp: "はい。", romaji: "Hai.", en: "Yes." },
      ],
    },
    {
      type: "vocab-grid",
      title: "Important Vocabulary · 大切なことば",
      icon: "📚",
      iconColor: "amber",
      items: [
        { jp: "ハンバーガー", romaji: "Hanbaagaa", en: "Hamburger" },
        { jp: "ダブル", romaji: "Daburu", en: "Double" },
        { jp: "チーズ", romaji: "Chiizu", en: "Cheese" },
        { jp: "てりやき", romaji: "Teriyaki", en: "Teriyaki" },
        { jp: "チキン", romaji: "Chikin", en: "Chicken" },
        { jp: "フィッシュ", romaji: "Fisshu", en: "Fish" },
        { jp: "フライドポテト", romaji: "Furaido poteto", en: "Fries" },
        { jp: "デザート", romaji: "Dezaato", en: "Desserts" },
        { jp: "アイスクリーム", romaji: "Aisukuriimu", en: "Ice cream" },
        { jp: "アップルパイ", romaji: "Appuru pai", en: "Apple pie" },
        { jp: "ドリンク", romaji: "Dorinku", en: "Drinks" },
        { jp: "ホットコーヒー", romaji: "Hotto koohii", en: "Hot coffee" },
        { jp: "アイスコーヒー", romaji: "Aisu koohii", en: "Iced coffee" },
        { jp: "ウーロン茶", romaji: "Uuroncha", en: "Oolong tea" },
        { jp: "単品", romaji: "Tanpin", en: "Single item" },
        { jp: "セット", romaji: "Setto", en: "Set" },
        { jp: "S", romaji: "Esu", en: "Small" },
        { jp: "M", romaji: "Emu", en: "Medium" },
        { jp: "L", romaji: "Eru", en: "Large" },
      ],
    },
    {
      type: "culture-note",
      title: "Culture Note · 文化ノート",
      icon: "🌟",
      iconColor: "amber",
      notes: [
        {
          label: "日本のハンバーガー店",
          variant: "amber",
          content: "日本でも、ハンバーガーはポピュラーな食べ物です。マクドナルドやバーガーキングなど、外国からのチェーン店だけでなく、モスバーガーやフレッシュネスバーガーのような、日本独自のチェーン店もあります。日本のハンバーガー店では、チーズバーガーやフィッシュバーガーなどの定番メニューに加えて、「てりやきバーガー」「月見バーガー」「チキンタツタ」「ライスバーガー」など日本独自のメニューを提供しています。沖縄のハンバーガー店では、「ゴーヤーバーガー」のような地域独自のメニューもあります。日本のハンバーガー店で、日本独自の味を見つけてみるのもおもしろいでしょう。",
        },
        {
          label: "食券システム",
          variant: "indigo",
          content: "日本の社員食堂や飲食店には、食券のシステムを採用しているところが多くあります。食券は、はじめに注文したい食べ物のチケットを自動券売機で買うシステムです。店の外、または、店に入ってすぐのところにある、食券の自動券売機に行きます。券売機にお金を入れて、ほしいメニューのボタンを押します。出てきた食券を取ります。「おつり」ボタンを押すと、（レバー式の場合もあります）、おつりが返ってきます。食券を買ったあとは、カウンターに食券を出します。カウンターで商品を受け取ってから、席に座って食べます。",
        },
      ],
    },
    {
      type: "usage-note",
      title: "Using ください and お願いします",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "ください / お願いします",
        romaji: "Kudasai / Onegaishimasu",
        en: "Please give me / Please",
      },
      explanation: "Use <strong>ください</strong> to request something directly, and <strong>お願いします</strong> to make a more polite request. For example, say 'コーヒー、ください' for 'Coffee, please' or 'コーヒー、お願いします' for a more polite 'Coffee, please'.",
    },
  ],
};

export default L06;

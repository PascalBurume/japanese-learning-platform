import type { LessonData } from "@/lib/lesson-types";

const L17: LessonData = {
  id: "L17",
  title: {
    jp: "りょこうはどうでしたか",
    romaji: "Ryokoo wa doo deshita ka",
    en: "How was the trip?",
  },
  topic: "Past Experiences",
  intro: {
    en: "In this lesson, we will learn how to talk about past experiences using the past tense form 〜ました. You will be able to describe what you did on your day off and share your impressions.",
    jp: "このレッスンでは、過去の経験について話す方法を学びます。〜ました形を使って、休みの日に何をしたか、感想を伝えることができます。",
  },
  sections: [
    {
      type: "dialogue",
      title: "Sample Dialogue · かいわ",
      icon: "✉",
      iconColor: "green",
      lines: [
        { speaker: "A", jp: "バユさん、休みは、どうでしたか？", romaji: "Bayu-san, yasumi wa, doo deshita ka?", en: "Bayu, how was your day off?" },
        { speaker: "B", jp: "映画を見に行きました。「ゴジラ」を見ました。", romaji: "Eiga o mi ni ikimashita. 'Gojira' o mimashita.", en: "I went to see a movie. I watched 'Godzilla'." },
        { speaker: "A", jp: "おもしろかったですか？", romaji: "Omoshirokatta desu ka?", en: "Was it interesting?" },
        { speaker: "B", jp: "まあまあでした。", romaji: "Maa maa deshita.", en: "It was okay." },
        { speaker: "A", jp: "そうですか。", romaji: "Soo desu ka.", en: "I see." },
        { speaker: "A", jp: "マリエルさんは？", romaji: "Marieru-san wa?", en: "And you, Mariel?" },
        { speaker: "B", jp: "私は、一日中、掃除と洗濯をしました。大変でした。", romaji: "Watashi wa, ichinichijuu, sooji to sentaku o shimashita. Taihen deshita.", en: "I spent the whole day cleaning and doing laundry. It was tough." },
        { speaker: "A", jp: "そうですか。", romaji: "Soo desu ka.", en: "I see." },
        { speaker: "A", jp: "デウィさんは？", romaji: "Dewi-san wa?", en: "And you, Dewi?" },
        { speaker: "B", jp: "私は、友だちと、中央公園の国際フェスティバルに行きました。", romaji: "Watashi wa, tomodachi to, chuuoo kooen no kokusai fesutibaru ni ikimashita.", en: "I went to the international festival at Central Park with a friend." },
        { speaker: "A", jp: "へー、どうでしたか？", romaji: "Hee, doo deshita ka?", en: "Oh, how was it?" },
        { speaker: "B", jp: "とてもよかったです。楽しかったです。", romaji: "Totemo yokatta desu. Tanoshikatta desu.", en: "It was very good. I had fun." },
        { speaker: "A", jp: "カノルさんは、どこに行きましたか？", romaji: "Kanoru-san wa, doko ni ikimashita ka?", en: "Kanor, where did you go?" },
        { speaker: "B", jp: "私は、どこにも行きませんでした。家で日本語を勉強しました。", romaji: "Watashi wa, doko ni mo ikimasen deshita. Ie de nihongo o benkyoo shimashita.", en: "I didn't go anywhere. I studied Japanese at home." },
        { speaker: "A", jp: "すごーい！", romaji: "Sugoo-i!", en: "Wow!" },
      ],
    },
    {
      type: "phrase-list",
      title: "Past Activities · 過去の活動",
      icon: "✦",
      iconColor: "red",
      phrases: [
        { jp: "運動しました", romaji: "Undoo shimashita", en: "Exercised", audio: "17-01" },
        { jp: "服を買いました", romaji: "Fuku o kaimashita", en: "Bought clothes", audio: "17-02" },
        { jp: "飲みに行きました", romaji: "Nomini ikimashita", en: "Went out for drinks", audio: "17-03" },
        { jp: "家族と話しました", romaji: "Kazoku to hanashimashita", en: "Talked with family", audio: "17-04" },
        { jp: "コンサートに行きました", romaji: "Konsaato ni ikimashita", en: "Went to a concert", audio: "17-05" },
        { jp: "ゆっくりしました", romaji: "Yukkuri shimashita", en: "Relaxed", audio: "17-06" },
        { jp: "掃除しました", romaji: "Sooji shimashita", en: "Did cleaning", audio: "17-07" },
        { jp: "寝ました", romaji: "Nemashita", en: "Slept", audio: "17-08" },
      ],
    },
    {
      type: "usage-note",
      title: "Using 〜ました and 〜ませんでした",
      icon: "✦",
      iconColor: "amber",
      word: {
        jp: "〜ました / 〜ませんでした",
        romaji: "〜mashita / 〜masen deshita",
        en: "Did / Did not",
      },
      explanation:
        '<strong>〜ました</strong> is used to express actions completed in the past. To form the past negative, use <strong>〜ませんでした</strong>. For example, "行きました" means "went", while "行きませんでした" means "did not go".',
    },
    {
      type: "culture-note",
      title: "Culture Note · ぶんかノート",
      icon: "★",
      iconColor: "amber",
      notes: [
        {
          label: "ゴジラ — Godzilla",
          variant: "amber",
          content:
            'Godzilla is a famous series of special-effects monster films that started in 1954. The series has evolved over time, with Godzilla taking on different roles, from fighting space monsters to being featured in Hollywood productions. Each film in the series is unique, leading to varied opinions among fans.',
        },
        {
          label: "水族館 — Aquariums",
          variant: "indigo",
          content:
            'Japan, surrounded by sea, has numerous aquariums. Famous ones include the Okinawa Churaumi Aquarium and the Osaka Aquarium KAIYUKAN. These aquariums attract tourists with their large collections of rare marine life, including whale sharks, and offer unique exhibits like jellyfish and penguins.',
        },
      ],
    },
  ],
};

export default L17;

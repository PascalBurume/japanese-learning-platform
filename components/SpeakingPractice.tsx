"use client";

import { useState } from "react";
import SpeakingRecorder from "./SpeakingRecorder";
import { CheckCircle2, ChevronRight } from "lucide-react";

interface Phrase {
  japanese: string;
  romaji: string;
  english: string;
  topic: string;
}

const PRACTICE_PHRASES: Phrase[] = [
  // Greetings
  { japanese: "こんにちは", romaji: "konnichiwa", english: "Hello", topic: "Greetings" },
  { japanese: "おはようございます", romaji: "ohayou gozaimasu", english: "Good morning", topic: "Greetings" },
  { japanese: "こんばんは", romaji: "konbanwa", english: "Good evening", topic: "Greetings" },
  { japanese: "ありがとうございます", romaji: "arigatou gozaimasu", english: "Thank you very much", topic: "Greetings" },
  { japanese: "すみません", romaji: "sumimasen", english: "Excuse me / Sorry", topic: "Greetings" },
  { japanese: "お元気ですか", romaji: "ogenki desu ka", english: "How are you?", topic: "Greetings" },
  { japanese: "はじめまして", romaji: "hajimemashite", english: "Nice to meet you", topic: "Greetings" },
  { japanese: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", english: "Please treat me well", topic: "Greetings" },
  // Daily Life
  { japanese: "いただきます", romaji: "itadakimasu", english: "Let's eat (before a meal)", topic: "Daily Life" },
  { japanese: "ごちそうさまでした", romaji: "gochisousama deshita", english: "Thank you for the meal", topic: "Daily Life" },
  { japanese: "おやすみなさい", romaji: "oyasuminasai", english: "Good night", topic: "Daily Life" },
  { japanese: "いってきます", romaji: "ittekimasu", english: "I'm leaving (I'll go and come back)", topic: "Daily Life" },
  { japanese: "ただいま", romaji: "tadaima", english: "I'm home", topic: "Daily Life" },
  // Self & School
  { japanese: "わたしは学生です", romaji: "watashi wa gakusei desu", english: "I am a student", topic: "Self & School" },
  { japanese: "日本語を勉強しています", romaji: "nihongo wo benkyou shiteimasu", english: "I am studying Japanese", topic: "Self & School" },
  { japanese: "わかりません", romaji: "wakarimasen", english: "I don't understand", topic: "Self & School" },
  { japanese: "もういちどおねがいします", romaji: "mou ichido onegaishimasu", english: "Please say that once more", topic: "Self & School" },
  // Shopping & Town
  { japanese: "いくらですか", romaji: "ikura desu ka", english: "How much is it?", topic: "Shopping" },
  { japanese: "これをください", romaji: "kore wo kudasai", english: "Please give me this", topic: "Shopping" },
  { japanese: "トイレはどこですか", romaji: "toire wa doko desu ka", english: "Where is the restroom?", topic: "Shopping" },
  { japanese: "えきまでどうやっていきますか", romaji: "eki made doyatte ikimasu ka", english: "How do I get to the station?", topic: "Shopping" },
];

const TOPICS = ["All", ...Array.from(new Set(PRACTICE_PHRASES.map((p) => p.topic)))];

export default function SpeakingPractice() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeTopic, setActiveTopic] = useState("All");
  const [practiced, setPracticed] = useState<Set<string>>(new Set());

  const filtered = activeTopic === "All"
    ? PRACTICE_PHRASES
    : PRACTICE_PHRASES.filter((p) => p.topic === activeTopic);

  const currentPhrase = filtered[selectedIndex] ?? filtered[0];
  const effectiveIndex = filtered.indexOf(currentPhrase);

  function handleComplete() {
    setPracticed((prev) => new Set(prev).add(currentPhrase.japanese));
    // Auto-advance to next phrase
    const nextIndex = (effectiveIndex + 1) % filtered.length;
    setSelectedIndex(nextIndex === effectiveIndex ? effectiveIndex : nextIndex);
  }

  function selectPhrase(index: number) {
    setSelectedIndex(index);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Speaking Practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a phrase, then click the microphone. AI will give you pronunciation feedback.
        </p>
      </div>

      {/* Topic filter */}
      <div className="flex flex-wrap gap-2">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => {
              setActiveTopic(topic);
              setSelectedIndex(0);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTopic === topic
                ? "bg-primary text-white shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            }`}
          >
            {topic}
          </button>
        ))}
        {practiced.size > 0 && (
          <span className="ml-auto text-xs text-muted-foreground self-center">
            {practiced.size} / {PRACTICE_PHRASES.length} practiced
          </span>
        )}
      </div>

      {/* Phrase grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((phrase, i) => {
          const isActive = i === (filtered.indexOf(currentPhrase));
          const isDone = practiced.has(phrase.japanese);
          return (
            <button
              key={phrase.japanese}
              onClick={() => selectPhrase(i)}
              className={`group relative rounded-xl border p-4 text-left transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary/8 shadow-md scale-[1.02]"
                  : isDone
                  ? "border-green-500/30 bg-green-500/5 hover:border-green-500/60"
                  : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
              }`}
            >
              {/* Done badge */}
              {isDone && (
                <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-green-500" />
              )}
              {/* Active indicator */}
              {isActive && !isDone && (
                <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary animate-pulse" />
              )}

              <p className={`text-xl font-bold jp-text leading-snug ${isActive ? "text-primary" : "text-foreground"}`}>
                {phrase.japanese}
              </p>
              <p className="mt-1 text-[11px] italic text-muted-foreground">{phrase.romaji}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{phrase.english}</p>
            </button>
          );
        })}
      </div>

      {/* Active phrase display + recorder */}
      {currentPhrase && (
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/5 to-transparent p-6 space-y-5">
          <div className="text-center space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-primary/70">Now practicing</p>
            <p className="text-4xl font-bold jp-text text-foreground leading-tight">
              {currentPhrase.japanese}
            </p>
            <p className="text-base italic text-muted-foreground">{currentPhrase.romaji}</p>
            <p className="text-sm text-muted-foreground font-medium">{currentPhrase.english}</p>
          </div>

          <SpeakingRecorder
            targetPhrase={currentPhrase.japanese}
            onComplete={handleComplete}
          />

          {/* Next phrase hint */}
          {filtered.length > 1 && (
            <div className="flex justify-center">
              <button
                onClick={handleComplete}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                Skip to next phrase <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

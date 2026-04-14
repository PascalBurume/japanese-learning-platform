// ─── Structured Lesson Data Types ────────────────────────────────────────────
// Each lesson is a LessonData object with typed sections.
// Section components render based on the discriminated `type` field.

export interface LessonData {
  id: string;          // "L01" .. "L18"
  title: {
    jp: string;        // e.g. "おはようございます"
    romaji: string;    // e.g. "Ohayoo gozaimasu"
    en: string;        // e.g. "Good morning — Greetings in Japanese"
  };
  topic: string;       // e.g. "Greetings · あいさつ"
  intro: {
    en: string;
    jp: string;
  };
  sections: LessonSection[];
}

// ─── Section Union Type ─────────────────────────────────────────────────────

export type LessonSection =
  | TimeOfDaySection
  | PhraseListSection
  | CompareSection
  | DialogueSection
  | CultureNoteSection
  | VocabGridSection
  | UsageNoteSection
  | TextSection;

// ─── Section Variants ───────────────────────────────────────────────────────

export interface SectionBase {
  title: string;       // Section heading text (e.g. "Greetings by Time of Day · 時間のあいさつ")
  icon?: string;       // Emoji or symbol for the section icon
  iconColor?: "red" | "green" | "amber";
}

export interface TimeOfDaySection extends SectionBase {
  type: "time-of-day";
  cards: TimeOfDayCard[];
}

export interface TimeOfDayCard {
  period: "morning" | "afternoon" | "evening";
  label: string;       // e.g. "① Morning · あさ"
  jp: string;
  romaji: string;
  en: string;
}

export interface PhraseListSection extends SectionBase {
  type: "phrase-list";
  phrases: PhraseCard[];
}

export interface PhraseCard {
  jp: string;
  romaji: string;
  en: string;
  audio?: string;      // e.g. "01-10"
}

export interface CompareSection extends SectionBase {
  type: "compare";
  pairs: ComparePair[];
  note?: string;       // HTML string for the note below the comparison
}

export interface ComparePair {
  polite: { jp: string; romaji: string };
  casual: { jp: string; romaji: string };
}

export interface DialogueSection extends SectionBase {
  type: "dialogue";
  lines: DialogueLine[];
}

export interface DialogueLine {
  speaker: string;   // "A", "B", or a name like "Nakagawa"
  jp: string;
  romaji: string;
  en: string;
}

export interface CultureNoteSection extends SectionBase {
  type: "culture-note";
  notes: CultureNoteItem[];
}

export interface CultureNoteItem {
  label: string;       // e.g. "おじぎ — Ojigi (Bowing)"
  content: string;     // HTML string content
  variant: "amber" | "indigo" | "red";
}

export interface VocabGridSection extends SectionBase {
  type: "vocab-grid";
  items: VocabItem[];
}

export interface VocabItem {
  jp: string;
  romaji: string;
  en: string;
  highlight?: boolean;
}

export interface UsageNoteSection extends SectionBase {
  type: "usage-note";
  word: {
    jp: string;
    romaji: string;
    en: string;
  };
  explanation: string;  // HTML string
}

export interface TextSection extends SectionBase {
  type: "text";
  content: string;     // HTML string for generic content
}

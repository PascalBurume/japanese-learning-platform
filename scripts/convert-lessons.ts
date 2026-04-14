/**
 * convert-lessons.ts — AI-powered lesson conversion script
 *
 * Reads raw markdown from content/lessons/ and uses OpenAI GPT-4o to generate
 * structured TypeScript lesson data files in content/structured/.
 *
 * Usage:
 *   npx tsx scripts/convert-lessons.ts              # Convert all missing lessons
 *   npx tsx scripts/convert-lessons.ts L02           # Convert a single lesson
 *   npx tsx scripts/convert-lessons.ts --dry-run     # Preview without writing
 *   npx tsx scripts/convert-lessons.ts --force       # Overwrite existing files
 */

import fs from "fs";
import path from "path";
import OpenAI from "openai";

const LESSONS_DIR = path.join(process.cwd(), "content", "lessons");
const STRUCTURED_DIR = path.join(process.cwd(), "content", "structured");
const L01_EXAMPLE = path.join(STRUCTURED_DIR, "L01.ts");

const LESSON_IDS = Array.from({ length: 18 }, (_, i) => `L${String(i + 1).padStart(2, "0")}`);

// ─── Type definitions (same as lib/lesson-types.ts) ──────────────────────────
const TYPE_DEFS = `
interface LessonData {
  id: string;
  title: { jp: string; romaji: string; en: string };
  topic: string;
  intro: { en: string; jp: string };
  sections: LessonSection[];
}

type LessonSection =
  | TimeOfDaySection | PhraseListSection | CompareSection
  | DialogueSection | CultureNoteSection | VocabGridSection
  | UsageNoteSection | TextSection;

interface SectionBase {
  title: string;
  icon?: string;
  iconColor?: "red" | "green" | "amber";
}

interface TimeOfDaySection extends SectionBase {
  type: "time-of-day";
  cards: { period: "morning" | "afternoon" | "evening"; label: string; jp: string; romaji: string; en: string }[];
}

interface PhraseListSection extends SectionBase {
  type: "phrase-list";
  phrases: { jp: string; romaji: string; en: string; audio?: string }[];
}

interface CompareSection extends SectionBase {
  type: "compare";
  pairs: { polite: { jp: string; romaji: string }; casual: { jp: string; romaji: string } }[];
  note?: string;
}

interface DialogueSection extends SectionBase {
  type: "dialogue";
  lines: { speaker: "A" | "B"; jp: string; romaji: string; en: string }[];
}

interface CultureNoteSection extends SectionBase {
  type: "culture-note";
  notes: { label: string; content: string; variant: "amber" | "indigo" | "red" }[];
}

interface VocabGridSection extends SectionBase {
  type: "vocab-grid";
  items: { jp: string; romaji: string; en: string; highlight?: boolean }[];
}

interface UsageNoteSection extends SectionBase {
  type: "usage-note";
  word: { jp: string; romaji: string; en: string };
  explanation: string;
}

interface TextSection extends SectionBase {
  type: "text";
  content: string;
}
`;

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const force = args.includes("--force");
  const specificId = args.find((a) => /^L\d{2}$/.test(a));

  if (!process.env.OPENAI_API_KEY) {
    console.error("Error: OPENAI_API_KEY environment variable is required.");
    process.exit(1);
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  // Read L01 example for few-shot
  if (!fs.existsSync(L01_EXAMPLE)) {
    console.error("Error: L01.ts example not found. Create it first.");
    process.exit(1);
  }
  const l01Example = fs.readFileSync(L01_EXAMPLE, "utf8");

  // Ensure output directory exists
  if (!dryRun) {
    fs.mkdirSync(STRUCTURED_DIR, { recursive: true });
  }

  const idsToConvert = specificId ? [specificId] : LESSON_IDS.filter((id) => id !== "L01");

  for (const id of idsToConvert) {
    const outPath = path.join(STRUCTURED_DIR, `${id}.ts`);

    // Skip if already exists (unless --force)
    if (!force && fs.existsSync(outPath)) {
      console.log(`⏭  ${id} — already exists, skipping (use --force to overwrite)`);
      continue;
    }

    // Read raw markdown
    const mdPath = path.join(LESSONS_DIR, `${id}.md`);
    if (!fs.existsSync(mdPath)) {
      console.warn(`⚠  ${id} — markdown file not found, skipping`);
      continue;
    }
    const rawMd = fs.readFileSync(mdPath, "utf8");

    console.log(`🔄 ${id} — converting...`);

    try {
      const result = await convertLesson(openai, id, rawMd, l01Example);

      if (dryRun) {
        console.log(`📋 ${id} — dry run output:\n${result.substring(0, 500)}...\n`);
      } else {
        fs.writeFileSync(outPath, result, "utf8");
        console.log(`✅ ${id} — written to ${outPath}`);
      }
    } catch (err) {
      console.error(`❌ ${id} — conversion failed:`, err);
    }
  }

  console.log("\nDone!");
}

async function convertLesson(
  openai: OpenAI,
  id: string,
  rawMarkdown: string,
  l01Example: string
): Promise<string> {
  const systemPrompt = `You are a Japanese language curriculum expert converting raw lesson content into structured TypeScript data.

You will receive:
1. TypeScript type definitions for the structured lesson format
2. A complete L01 example showing the expected output format
3. Raw markdown content extracted from a PDF for a specific lesson

Your task: Parse the raw markdown and produce a TypeScript file that default-exports a LessonData object.

Rules:
- Extract the lesson title in Japanese, romaji, and English
- Identify the topic from the content
- Write a bilingual intro (English + Japanese) that introduces the lesson theme
- Break the content into logical sections using the appropriate section types
- For phrases: extract Japanese, romaji, English translation, and audio references (format: XX-YY)
- For dialogues: identify speakers A and B with their lines
- For culture notes: create informative notes about Japanese culture relevant to the lesson
- For vocabulary: extract word lists with readings and meanings
- For comparisons: identify polite vs casual form pairs
- Use "time-of-day" sections only for Lesson 1 (greetings by time)
- Choose appropriate icons (emoji) and icon colors (red/green/amber) for each section
- The note and explanation fields can contain basic HTML (<strong>, <em>) for emphasis
- Remove PDF artifacts: copyright lines, image references, page numbers, broken furigana
- Clean up extracted text: merge broken lines, fix spacing around Japanese text
- Ensure romaji follows standard romanization (use long vowels: oo, uu, etc.)
- Output ONLY the TypeScript file content, no markdown fences or explanation

The output should start with:
import type { LessonData } from "@/lib/lesson-types";

const ${id}: LessonData = {

And end with:
export default ${id};`;

  const userPrompt = `## TypeScript Type Definitions

${TYPE_DEFS}

## L01 Example (reference for format and style)

${l01Example}

## Raw Markdown for ${id}

${rawMarkdown}

Convert this into a structured TypeScript file following the L01 example format. Output ONLY the TypeScript code.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
    max_tokens: 8000,
  });

  let content = response.choices[0]?.message?.content ?? "";

  // Strip markdown code fences if present
  content = content
    .replace(/^```(?:typescript|ts)?\n?/m, "")
    .replace(/\n?```$/m, "")
    .trim();

  // Validate basic structure
  if (!content.includes("LessonData") || !content.includes("export default")) {
    throw new Error("Output doesn't contain expected LessonData structure");
  }

  return content + "\n";
}

main().catch(console.error);

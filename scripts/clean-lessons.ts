import fs from "fs";
import path from "path";

/**
 * clean-lessons.ts
 * Reads raw X_L*.md files from the source directory,
 * adds frontmatter and copies to content/lessons/ as L*.md
 */

const SOURCE_DIR = path.join(process.cwd(), "source-lessons");
const TARGET_DIR = path.join(process.cwd(), "content", "lessons");

// Metadata extracted from OJLP1_Course_Review.md
const LESSON_META: Record<
  string,
  { title: string; topic: string; description: string }
> = {
  L01: {
    title: "おはようございます",
    topic: "Greetings",
    description: "Greetings and basic social expressions",
  },
  L02: {
    title: "すみません、よくわかりません",
    topic: "Clarification",
    description: "Asking for clarification when you don't understand",
  },
  L03: {
    title: "はじめまして",
    topic: "Self-Introduction",
    description: "Introducing yourself — name, country, hometown",
  },
  L04: {
    title: "〜にすんでいます",
    topic: "Where You Live",
    description: "Talking about where you live and your age",
  },
  L05: {
    title: "まいあさなんじにおきますか",
    topic: "Daily Schedule",
    description: "Daily schedule, routines, and telling time",
  },
  L06: {
    title: "いくらですか",
    topic: "Shopping",
    description: "Shopping, prices, and counter words",
  },
  L07: {
    title: "〜がふたつあります",
    topic: "Quantities & Existence",
    description: "Describing quantities and existence with あります/います",
  },
  L08: {
    title: "〜さんはどこにいますか",
    topic: "Locations",
    description: "Asking about locations and positional words",
  },
  L09: {
    title: "えきまでどうやっていきますか",
    topic: "Transportation",
    description: "Transportation, directions, and travel time",
  },
  L10: {
    title: "〜してください",
    topic: "Instructions & Requests",
    description: "Instructions and requests using て-form + ください",
  },
  L11: {
    title: "なにをたべますか",
    topic: "Food & Breakfast",
    description: "Talking about food and breakfast preferences",
  },
  L12: {
    title: "なにをたのみますか",
    topic: "Ordering Food",
    description: "Ordering food at restaurants and fast food shops",
  },
  L13: {
    title: "〜にいきますか",
    topic: "Plans & Invitations",
    description: "Plans, events, invitations, and scheduling",
  },
  L14: {
    title: "大きな建物ですね",
    topic: "Walking the Town",
    description: "Asking for the location of facilities (toilet, ATM, convenience store) while out in town",
  },
  L15: {
    title: "やすみのひになにをしますか",
    topic: "Free Time",
    description: "Talking about what you do on days off",
  },
  L16: {
    title: "しゅみはなんですか",
    topic: "Hobbies",
    description: "Hobbies, interests, and social media profiles",
  },
  L17: {
    title: "りょこうはどうでしたか",
    topic: "Past Experiences",
    description: "Talking about past experiences using 〜ました",
  },
  L18: {
    title: "どんないえですか",
    topic: "Housing",
    description: "Describing housing, rooms, and features",
  },
};

// Ensure target directory exists
if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

let processed = 0;

for (const [lessonId, meta] of Object.entries(LESSON_META)) {
  const num = lessonId.replace("L", "");
  const sourceFile = path.join(SOURCE_DIR, `X_L${num}.md`);
  const targetFile = path.join(TARGET_DIR, `${lessonId}.md`);

  let body: string;

  if (fs.existsSync(sourceFile)) {
    body = fs.readFileSync(sourceFile, "utf8").trim();
  } else {
    // Placeholder for missing lessons (e.g. L14)
    body = `# ${meta.title}\n\n> This lesson content is not yet available. Please check back later.`;
  }

  const frontmatter = `---
id: "${lessonId}"
title: "${meta.title}"
topic: "${meta.topic}"
description: "${meta.description}"
---

`;

  fs.writeFileSync(targetFile, frontmatter + body, "utf8");
  processed++;
  console.log(`✓ ${lessonId} → ${targetFile}`);
}

console.log(`\nDone — ${processed} lessons written to ${TARGET_DIR}`);

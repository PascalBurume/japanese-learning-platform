import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { LessonData } from "./lesson-types";

const LESSONS_DIR = path.join(process.cwd(), "content", "lessons");

export interface LessonMeta {
  id: string;       // "L01" .. "L18"
  title: string;
  topic: string;
  description?: string;
  slug: string;
}

export interface Lesson extends LessonMeta {
  content: string;  // Markdown body (no frontmatter)
}

// Returns all lessons sorted by lesson ID (L01 → L18)
export function getAllLessons(): LessonMeta[] {
  if (!fs.existsSync(LESSONS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(LESSONS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(LESSONS_DIR, f), "utf8");
      const { data } = matter(raw);
      return {
        id: data.id as string,
        title: data.title as string,
        topic: (data.topic as string) ?? "",
        description: (data.description as string) ?? "",
        slug: f.replace(".md", ""),
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

// Returns a single lesson with its full markdown content, or null
export function getLesson(id: string): Lesson | null {
  const filePath = path.join(LESSONS_DIR, `${id}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    id: data.id as string,
    title: data.title as string,
    topic: (data.topic as string) ?? "",
    slug: id,
    content,
  };
}

// Returns the next lesson ID after a given ID (e.g. "L01" → "L02")
export function getNextLesson(currentId: string): LessonMeta | null {
  const lessons = getAllLessons();
  const idx = lessons.findIndex((l) => l.id === currentId);
  return idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null;
}

// Returns the previous lesson before a given ID (e.g. "L02" → "L01")
export function getPrevLesson(currentId: string): LessonMeta | null {
  const lessons = getAllLessons();
  const idx = lessons.findIndex((l) => l.id === currentId);
  return idx > 0 ? lessons[idx - 1] : null;
}

// ─── Structured Lesson Data ─────────────────────────────────────────────────
// Structured lessons are TypeScript files in content/structured/ that export
// a typed LessonData object. We use a static import map to avoid dynamic
// require/import issues with Next.js bundling.

const structuredLessonImports: Record<string, () => Promise<{ default: LessonData }>> = {
  L01: () => import("@/content/structured/L01"),
  L02: () => import("@/content/structured/L02"),
  L03: () => import("@/content/structured/L03"),
  L04: () => import("@/content/structured/L04"),
  L05: () => import("@/content/structured/L05"),
  L06: () => import("@/content/structured/L06"),
  L07: () => import("@/content/structured/L07"),
  L08: () => import("@/content/structured/L08"),
  L09: () => import("@/content/structured/L09"),
  L10: () => import("@/content/structured/L10"),
  L11: () => import("@/content/structured/L11"),
  L12: () => import("@/content/structured/L12"),
  L13: () => import("@/content/structured/L13"),
  L14: () => import("@/content/structured/L14"),
  L15: () => import("@/content/structured/L15"),
  L16: () => import("@/content/structured/L16"),
  L17: () => import("@/content/structured/L17"),
  L18: () => import("@/content/structured/L18"),
};

export async function getStructuredLesson(id: string): Promise<LessonData | null> {
  const loader = structuredLessonImports[id];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.default;
  } catch {
    return null;
  }
}

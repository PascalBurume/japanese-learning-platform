import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/supabase-server";
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { TRANSLATE_SYSTEM } from "@/lib/prompts";

// POST /api/ai/translate — translate selected Japanese text to romaji + English
// Uses an in-memory cache per process to avoid redundant API calls

const cache = new Map<string, { romaji: string; english: string; breakdown: Array<{ word: string; romaji: string; meaning: string }> }>();
const MAX_CACHE_SIZE = 500;
const MAX_INPUT_LENGTH = 150;

const JP_REGEX = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { text?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { text } = body;

  if (!text || typeof text !== "string") {
    return NextResponse.json({ error: "text is required" }, { status: 400 });
  }

  const trimmed = text.trim().slice(0, MAX_INPUT_LENGTH);

  // Must contain Japanese characters
  if (!JP_REGEX.test(trimmed)) {
    return NextResponse.json({ error: "Text must contain Japanese characters" }, { status: 400 });
  }

  // Serve from cache if available
  const cached = cache.get(trimmed);
  if (cached) {
    return NextResponse.json(cached);
  }

  // Call OpenAI
  const completion = await getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    max_tokens: 400,
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: TRANSLATE_SYSTEM },
      { role: "user", content: trimmed },
    ],
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  let result: { romaji: string; english: string; breakdown: Array<{ word: string; romaji: string; meaning: string }> };

  try {
    result = JSON.parse(raw);
    if (!result.romaji || !result.english) throw new Error("Invalid response shape");
    if (!Array.isArray(result.breakdown)) result.breakdown = [];
  } catch {
    return NextResponse.json({ error: "AI returned an invalid response. Please try again." }, { status: 500 });
  }

  // Cache eviction — keep cache bounded
  if (cache.size >= MAX_CACHE_SIZE) {
    const firstKey = cache.keys().next().value;
    if (firstKey !== undefined) cache.delete(firstKey);
  }
  cache.set(trimmed, result);

  return NextResponse.json(result);
}

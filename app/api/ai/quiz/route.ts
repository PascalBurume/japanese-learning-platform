import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/supabase-server";
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { getLesson } from "@/lib/lessons";
import { QUIZ_SYSTEM } from "@/lib/prompts";

// POST /api/ai/quiz — generate quiz questions from a lesson via OpenAI
export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { lessonId, count = 5 } = await req.json();

  if (!lessonId) {
    return NextResponse.json({ error: "lessonId is required" }, { status: 400 });
  }

  const lesson = getLesson(lessonId);
  if (!lesson) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  const lessonExcerpt = lesson.content.slice(0, 3000);

  const message = await getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    max_tokens: 2048,
    messages: [
      { role: "system", content: QUIZ_SYSTEM },
      {
        role: "user",
        content: `Generate ${count} quiz questions from this OJLP-1 lesson:\n\nLesson: ${lesson.title}\n\n${lessonExcerpt}`,
      },
    ],
  });

  const raw = message.choices[0]?.message?.content ?? "";

  if (!raw) {
    return NextResponse.json(
      { error: "Quiz generation failed — empty response" },
      { status: 502 }
    );
  }

  // Extract JSON from response (model may wrap in markdown code blocks)
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return NextResponse.json(
      { error: "Quiz generation failed — no JSON found" },
      { status: 502 }
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonMatch[0]);
  } catch {
    return NextResponse.json(
      { error: "Quiz generation failed — invalid JSON" },
      { status: 502 }
    );
  }

  return NextResponse.json(parsed);
}

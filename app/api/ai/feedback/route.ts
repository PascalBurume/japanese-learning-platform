import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/supabase-server";
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { FEEDBACK_SYSTEM } from "@/lib/prompts";

// GET /api/ai/feedback — personalised study plan via OpenAI
export async function GET() {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [progress, quizResults] = await Promise.all([
    prisma.lessonProgress.findMany({ where: { userId: user.id } }),
    prisma.quizResult.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const summary = {
    totalLessons: 18,
    completed: progress.filter((p: { completed: boolean }) => p.completed).map((p: { lessonId: string }) => p.lessonId),
    recentScores: quizResults.map((q: { lessonId: string; score: number }) => ({
      lesson: q.lessonId,
      score: q.score,
    })),
  };

  const message = await getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    max_tokens: 512,
    messages: [
      { role: "system", content: FEEDBACK_SYSTEM },
      {
        role: "user",
        content: JSON.stringify(summary),
      },
    ],
  });

  const feedback = message.choices[0]?.message?.content ?? "";

  return NextResponse.json({ feedback });
}

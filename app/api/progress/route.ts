import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/supabase-server";
import { prisma } from "@/lib/prisma";

// GET /api/progress — fetch all lesson progress for the authenticated user
export async function GET() {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const progress = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
    orderBy: { lessonId: "asc" },
  });

  return NextResponse.json(progress);
}

// POST /api/progress — upsert a single lesson's completion state
export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { lessonId, completed } = body as {
    lessonId: string;
    completed: boolean;
  };

  if (!lessonId || typeof completed !== "boolean") {
    return NextResponse.json(
      { error: "lessonId and completed are required" },
      { status: 400 }
    );
  }

  const result = await prisma.lessonProgress.upsert({
    where: {
      userId_lessonId: { userId: user.id, lessonId },
    },
    create: {
      userId: user.id,
      lessonId,
      completed,
      completedAt: completed ? new Date() : null,
    },
    update: {
      completed,
      completedAt: completed ? new Date() : null,
    },
  });

  return NextResponse.json(result);
}

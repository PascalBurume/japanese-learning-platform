import { getAuthUser } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProgressBar from "@/components/ProgressBar";
import LessonCard from "@/components/LessonCard";
import { getAllLessons } from "@/lib/lessons";
import Link from "next/link";
import { MessageCircle, Mic, ClipboardCheck } from "lucide-react";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  // Ensure Prisma user record exists (for password-based login that skips callback)
  await prisma.user.upsert({
    where: { id: user.id },
    create: { id: user.id, email: user.email! },
    update: {},
  });

  const lessons = getAllLessons();
  const progress = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
  });

  const completedIds = new Set(
    progress.filter((p: { completed: boolean }) => p.completed).map((p: { lessonId: string }) => p.lessonId)
  );

  // Find next incomplete lesson
  const nextLesson = lessons.find((l) => !completedIds.has(l.id));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Welcome back to OJLP-1</p>
      </div>

      {/* Progress overview */}
      <div className="rounded-xl border border-border bg-card p-6">
        <ProgressBar
          label="Course Progress"
          completed={completedIds.size}
          total={lessons.length}
        />
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href={nextLesson ? `/lessons/${nextLesson.id}` : "/lessons"}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <ClipboardCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-sm">Continue Learning</p>
            <p className="text-xs text-muted-foreground">
              {nextLesson ? nextLesson.title : "All done!"}
            </p>
          </div>
        </Link>

        <Link
          href="/tutor"
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
            <MessageCircle className="h-5 w-5 text-blue-500" />
          </div>
          <div>
            <p className="font-semibold text-sm">AI Tutor</p>
            <p className="text-xs text-muted-foreground">Ask anything</p>
          </div>
        </Link>

        <Link
          href="/speaking"
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
            <Mic className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <p className="font-semibold text-sm">Speaking Practice</p>
            <p className="text-xs text-muted-foreground">Pronunciation drills</p>
          </div>
        </Link>
      </div>

      {/* Recent lessons */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Recent Lessons</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.slice(0, 6).map((lesson) => (
            <LessonCard
              key={lesson.id}
              id={lesson.id}
              title={lesson.title}
              description={lesson.description}
              completed={completedIds.has(lesson.id)}
            />
          ))}
        </div>
        {lessons.length > 6 && (
          <Link
            href="/lessons"
            className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
          >
            View all {lessons.length} lessons →
          </Link>
        )}
      </div>
    </div>
  );
}

import { getAuthUser } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAllLessons } from "@/lib/lessons";
import LessonCard from "@/components/LessonCard";
import ProgressBar from "@/components/ProgressBar";

export default async function LessonsPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const lessons = getAllLessons();
  const progress = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
  });

  const completedIds = new Set(
    progress.filter((p: { completed: boolean }) => p.completed).map((p: { lessonId: string }) => p.lessonId)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Lessons</h1>
        <p className="mt-1 text-muted-foreground">
          OJLP-1 Beginner Japanese — {lessons.length} lessons
        </p>
      </div>

      <ProgressBar
        label="Overall Progress"
        completed={completedIds.size}
        total={lessons.length}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            id={lesson.id}
            title={lesson.title}
            description={lesson.description}
            completed={completedIds.has(lesson.id)}
          />
        ))}
      </div>
    </div>
  );
}

import { getAuthUser } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAllLessons } from "@/lib/lessons";
import CertificateButton from "@/components/Certificate";
import ProgressBar from "@/components/ProgressBar";
import Link from "next/link";

export default async function TestPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const lessons = getAllLessons();
  const progress = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
  });

  const completedIds = new Set(
    progress.filter((p: { completed: boolean }) => p.completed).map((p: { lessonId: string }) => p.lessonId)
  );

  const allComplete = completedIds.size >= lessons.length;

  const quizResults = await prisma.quizResult.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  // Compute average quiz score
  const avgScore =
    quizResults.length > 0
      ? Math.round(
          (quizResults.reduce((sum: number, q: { score: number }) => sum + q.score, 0) / quizResults.length) * 100
        ) / 100
      : 0;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Course Completion</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Complete all lessons to earn your certificate.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-6">
        <ProgressBar
          label="Lesson Completion"
          completed={completedIds.size}
          total={lessons.length}
        />

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-2xl font-bold">{quizResults.length}</p>
            <p className="text-xs text-muted-foreground">Quizzes Taken</p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-2xl font-bold">{avgScore}</p>
            <p className="text-xs text-muted-foreground">Avg Score</p>
          </div>
        </div>

        {allComplete ? (
          <div className="flex flex-col items-center gap-4 py-4">
            <p className="text-lg font-semibold text-green-600">
              🎉 Congratulations! You've completed all lessons.
            </p>
            <CertificateButton studentName={user.email ?? "Student"} />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-4">
            <p className="text-sm text-muted-foreground">
              Complete {lessons.length - completedIds.size} more lesson(s) to
              unlock your certificate.
            </p>
            <Link
              href="/lessons"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Continue Lessons
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

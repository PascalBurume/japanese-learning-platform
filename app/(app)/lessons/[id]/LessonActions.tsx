"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface LessonActionsProps {
  lessonId: string;
  nextLessonId?: string;
}

export default function LessonActions({ lessonId, nextLessonId }: LessonActionsProps) {
  const router = useRouter();

  async function markComplete() {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, completed: true }),
    });
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
      <button
        onClick={markComplete}
        className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700 transition-colors"
      >
        <CheckCircle2 className="h-4 w-4" /> Mark Complete
      </button>

      <Link
        href={`/quiz/${lessonId}`}
        className="rounded-lg border border-primary bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
      >
        Take Quiz
      </Link>

      {nextLessonId && (
        <Link
          href={`/lessons/${nextLessonId}`}
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
        >
          Next Lesson →
        </Link>
      )}
    </div>
  );
}

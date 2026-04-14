import { getAuthUser } from "@/lib/supabase-server";
import { redirect, notFound } from "next/navigation";
import { getLesson } from "@/lib/lessons";
import QuizPlayer from "@/components/QuizPlayer";

interface Props {
  params: Promise<{ lessonId: string }>;
}

export default async function QuizPage({ params }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  if (!lesson) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quiz: {lesson.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          AI-generated questions based on the lesson content
        </p>
      </div>
      <QuizPlayer lessonId={lessonId} />
    </div>
  );
}

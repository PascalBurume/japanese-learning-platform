import { getAuthUser } from "@/lib/supabase-server";
import { redirect, notFound } from "next/navigation";
import { getAllLessons, getStructuredLesson, getNextLesson, getPrevLesson } from "@/lib/lessons";
import LessonViewer from "@/components/LessonViewer";
import LessonActions from "./LessonActions";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function LessonDetailPage({ params }: Props) {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const lesson = await getStructuredLesson(id);
  if (!lesson) notFound();

  const allLessons = getAllLessons();
  const nextLesson = getNextLesson(id);
  const prevLesson = getPrevLesson(id);

  return (
    <div>
      {/* Lesson content */}
      <LessonViewer
        lesson={lesson}
        totalLessons={allLessons.length}
        prevLessonId={prevLesson?.id}
        nextLessonId={nextLesson?.id}
      />

      {/* Actions */}
      <div className="max-w-[820px] px-6 sm:px-12 pb-12">
        <LessonActions lessonId={id} nextLessonId={nextLesson?.id} />
      </div>
    </div>
  );
}

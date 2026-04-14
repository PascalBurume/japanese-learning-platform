import { getAllLessons } from "@/lib/lessons";
import LessonSidebar from "@/components/lesson/LessonSidebar";

export default function LessonsLayout({ children }: { children: React.ReactNode }) {
  const lessons = getAllLessons();

  return (
    <div className="flex min-h-screen">
      <LessonSidebar lessons={lessons} />
      <div className="flex-1 lg:ml-[260px]">
        {children}
      </div>
    </div>
  );
}

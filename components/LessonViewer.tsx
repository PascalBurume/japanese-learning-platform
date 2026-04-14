"use client";

import type { LessonData } from "@/lib/lesson-types";
import JapaneseTooltip from "./JapaneseTooltip";
import LessonHeader from "./lesson/LessonHeader";
import IntroCard from "./lesson/IntroCard";
import SectionRenderer from "./lesson/SectionRenderer";
import Link from "next/link";

interface LessonViewerProps {
  lesson: LessonData;
  totalLessons: number;
  completedCount?: number;
  prevLessonId?: string | null;
  nextLessonId?: string | null;
}

export default function LessonViewer({
  lesson,
  totalLessons,
  completedCount = 0,
  prevLessonId,
  nextLessonId,
}: LessonViewerProps) {
  const lessonNum = parseInt(lesson.id.replace("L", ""), 10);
  const pct = totalLessons > 0 ? Math.round((lessonNum / totalLessons) * 100) : 0;

  return (
    <JapaneseTooltip>
      <div className="max-w-[820px] px-6 sm:px-12 pb-20">
        {/* Top bar */}
        <div className="flex items-center justify-between py-6 pb-8 border-b border-border mb-10">
          <span className="inline-flex items-center gap-1.5 bg-red-light text-primary px-3 py-1 rounded-full text-xs font-medium">
            ◆ 入門 Nyumon — Beginner Level
          </span>
          <div className="flex items-center gap-2.5 text-xs text-ink-soft">
            <span>{lessonNum} / {totalLessons} lessons</span>
            <div className="w-[120px] h-1 bg-border rounded-sm overflow-hidden">
              <div className="h-full bg-primary rounded-sm" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* Lesson Header */}
        <LessonHeader
          lessonId={lesson.id}
          topic={lesson.topic}
          titleJp={lesson.title.jp}
          titleRomaji={lesson.title.romaji}
          titleEn={lesson.title.en}
        />

        {/* Intro Card */}
        <IntroCard en={lesson.intro.en} jp={lesson.intro.jp} />

        {/* Sections */}
        {lesson.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} />
        ))}

        {/* Footer navigation */}
        <div className="flex items-center justify-between mt-16 pt-6 border-t border-border">
          {prevLessonId ? (
            <Link
              href={`/lessons/${prevLessonId}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-lg bg-card text-sm text-ink-mid hover:border-primary hover:text-primary transition-colors"
            >
              ← Previous
            </Link>
          ) : (
            <div />
          )}
          <span className="text-[13px] text-ink-soft">
            Lesson {lessonNum} of {totalLessons}
          </span>
          {nextLessonId ? (
            <Link
              href={`/lessons/${nextLessonId}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white border border-primary rounded-lg text-sm hover:bg-[#a82318] transition-colors"
            >
              Next Lesson →
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </JapaneseTooltip>
  );
}

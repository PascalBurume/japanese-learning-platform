interface LessonHeaderProps {
  lessonId: string;
  topic: string;
  titleJp: string;
  titleRomaji: string;
  titleEn: string;
}

export default function LessonHeader({ lessonId, topic, titleJp, titleRomaji, titleEn }: LessonHeaderProps) {
  const num = lessonId.replace("L", "");
  return (
    <div className="mb-10">
      <div className="text-[11px] tracking-[0.15em] uppercase text-ink-soft mb-3">
        Lesson {num} — {topic}
      </div>
      <h1 className="font-[family-name:var(--font-noto-serif-jp)] text-5xl text-primary leading-tight mb-2">
        {titleJp}
      </h1>
      <div className="font-[family-name:var(--font-dm-serif)] italic text-[22px] text-ink-mid mb-1.5">
        {titleRomaji}
      </div>
      <div className="text-[15px] text-ink-soft font-light">
        {titleEn}
      </div>
      <div className="w-[60px] h-[3px] bg-primary rounded-sm mt-5" />
    </div>
  );
}

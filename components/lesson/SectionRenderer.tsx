import type { LessonSection } from "@/lib/lesson-types";
import TimeOfDayGrid from "./TimeOfDayGrid";
import PhraseList from "./PhraseList";
import CompareGrid from "./CompareGrid";
import DialogueBlock from "./DialogueBlock";
import CultureNote from "./CultureNote";
import VocabGrid from "./VocabGrid";
import UsageNote from "./UsageNote";
import TextBlock from "./TextBlock";

interface SectionRendererProps {
  section: LessonSection;
}

const iconColorMap: Record<string, string> = {
  red: "bg-red-light text-primary",
  green: "bg-lesson-green-light text-lesson-green",
  amber: "bg-lesson-amber-light text-lesson-amber",
};

function SectionHeader({ title, icon, iconColor }: { title: string; icon?: string; iconColor?: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      {icon && (
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${iconColorMap[iconColor ?? "red"]}`}>
          {icon}
        </div>
      )}
      <div className="text-[13px] font-medium tracking-[0.1em] uppercase text-ink-mid">
        {title}
      </div>
    </div>
  );
}

export default function SectionRenderer({ section }: SectionRendererProps) {
  return (
    <div className="mb-11">
      <SectionHeader title={section.title} icon={section.icon} iconColor={section.iconColor} />

      {section.type === "time-of-day" && <TimeOfDayGrid cards={section.cards} />}
      {section.type === "phrase-list" && <PhraseList phrases={section.phrases} />}
      {section.type === "compare" && <CompareGrid pairs={section.pairs} note={section.note} />}
      {section.type === "dialogue" && <DialogueBlock lines={section.lines} />}
      {section.type === "culture-note" && <CultureNote notes={section.notes} />}
      {section.type === "vocab-grid" && <VocabGrid items={section.items} />}
      {section.type === "usage-note" && <UsageNote word={section.word} explanation={section.explanation} />}
      {section.type === "text" && <TextBlock content={section.content} />}
    </div>
  );
}

import type { CultureNoteItem } from "@/lib/lesson-types";

interface CultureNoteProps {
  notes: CultureNoteItem[];
}

const variantStyles: Record<string, { bg: string; border: string; labelColor: string; strongColor: string }> = {
  amber: {
    bg: "bg-lesson-amber-light",
    border: "border-[#f0d090]",
    labelColor: "text-lesson-amber",
    strongColor: "#8B5E1A",
  },
  indigo: {
    bg: "bg-[#EEF2FF]",
    border: "border-[#c7d2fe]",
    labelColor: "text-[#4338ca]",
    strongColor: "#4338ca",
  },
  red: {
    bg: "bg-red-light",
    border: "border-red-mid",
    labelColor: "text-primary",
    strongColor: "#C0392B",
  },
};

export default function CultureNote({ notes }: CultureNoteProps) {
  return (
    <div className="flex flex-col gap-4">
      {notes.map((note, i) => {
        const style = variantStyles[note.variant] ?? variantStyles.amber;
        return (
          <div key={i} className={`${style.bg} ${style.border} border rounded-xl px-6 py-5`}>
            <div className="flex items-center gap-2 mb-3">
              <div className={`text-[11px] font-medium tracking-[0.12em] uppercase ${style.labelColor}`}>
                {note.label}
              </div>
            </div>
            <p
              className="text-sm leading-[1.8] text-ink-mid"
              style={{ ["--strong-color" as string]: style.strongColor }}
              dangerouslySetInnerHTML={{ __html: note.content.replace(/<strong>/g, `<strong style="color:${style.strongColor};font-weight:500">`) }}
            />
          </div>
        );
      })}
    </div>
  );
}

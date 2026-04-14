import type { DialogueLine } from "@/lib/lesson-types";

interface DialogueBlockProps {
  lines: DialogueLine[];
}

export default function DialogueBlock({ lines }: DialogueBlockProps) {
  return (
    <div className="bg-parchment-dark rounded-xl p-6 flex flex-col gap-4">
      {lines.map((line, i) => (
        <div key={i} className="flex gap-3.5 items-start">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium shrink-0 ${
              line.speaker === "A" || i % 2 === 0
                ? "bg-primary text-white"
                : "bg-ink text-white"
            }`}
            title={line.speaker}
          >
            {line.speaker.charAt(0).toUpperCase()}
          </div>
          <div className="bg-card border border-border rounded-[10px] px-4 py-3 flex-1">
            <div className="font-[family-name:var(--font-noto-jp)] text-base text-foreground mb-1">
              {line.jp}
            </div>
            <div className="font-[family-name:var(--font-dm-serif)] italic text-xs text-ink-soft mb-0.5">
              {line.romaji}
            </div>
            <div className="text-xs text-ink-soft">{line.en}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

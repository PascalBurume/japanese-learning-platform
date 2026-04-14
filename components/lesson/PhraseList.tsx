import type { PhraseCard } from "@/lib/lesson-types";

interface PhraseListProps {
  phrases: PhraseCard[];
}

export default function PhraseList({ phrases }: PhraseListProps) {
  return (
    <div className="flex flex-col gap-3">
      {phrases.map((phrase) => (
        <div key={phrase.jp} className="bg-card border border-border rounded-[10px] px-5 py-4 flex items-center gap-5">
          <div className="font-[family-name:var(--font-noto-serif-jp)] text-xl text-foreground min-w-[200px]">
            {phrase.jp}
          </div>
          <div className="flex-1">
            <div className="font-[family-name:var(--font-dm-serif)] italic text-sm text-ink-mid mb-0.5">
              {phrase.romaji}
            </div>
            <div className="text-[13px] text-ink-soft">{phrase.en}</div>
          </div>
          {phrase.audio && (
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-red-light text-primary rounded-full text-[11px] font-medium shrink-0">
              ▶ {phrase.audio}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

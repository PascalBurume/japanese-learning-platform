interface UsageNoteProps {
  word: { jp: string; romaji: string; en: string };
  explanation: string;
}

export default function UsageNote({ word, explanation }: UsageNoteProps) {
  return (
    <div>
      <div className="grid grid-cols-1 mb-3.5">
        <div className="bg-red-light border border-red-mid rounded-lg px-4 py-3 flex justify-between items-center">
          <div className="font-[family-name:var(--font-noto-jp)] text-lg text-primary">
            {word.jp}
          </div>
          <div className="text-right">
            <div className="font-[family-name:var(--font-dm-serif)] italic text-xs text-ink-mid">
              {word.romaji}
            </div>
            <div className="text-xs text-ink-soft">{word.en}</div>
          </div>
        </div>
      </div>
      <p
        className="text-[13px] text-ink-soft leading-[1.8] [&_strong]:text-ink-mid [&_strong]:font-medium [&_em]:italic"
        dangerouslySetInnerHTML={{ __html: explanation }}
      />
    </div>
  );
}

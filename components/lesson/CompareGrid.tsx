import type { ComparePair } from "@/lib/lesson-types";

interface CompareGridProps {
  pairs: ComparePair[];
  note?: string;
}

export default function CompareGrid({ pairs, note }: CompareGridProps) {
  return (
    <div>
      {pairs.map((pair, i) => (
        <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
          <div className="rounded-xl p-5 border bg-[#EBF8F5] border-[#a7e3d5]">
            <div className="text-[10px] tracking-[0.15em] uppercase font-medium text-lesson-green mb-2.5">
              Polite · ていねい
            </div>
            <div className="font-[family-name:var(--font-noto-serif-jp)] text-[22px] text-foreground mb-1">
              {pair.polite.jp}
            </div>
            <div className="font-[family-name:var(--font-dm-serif)] italic text-[13px] text-ink-soft">
              {pair.polite.romaji}
            </div>
          </div>
          <div className="rounded-xl p-5 border bg-[#FFF7ED] border-[#f9d5a5]">
            <div className="text-[10px] tracking-[0.15em] uppercase font-medium text-lesson-amber mb-2.5">
              Casual · くだけた
            </div>
            <div className="font-[family-name:var(--font-noto-serif-jp)] text-[22px] text-foreground mb-1">
              {pair.casual.jp}
            </div>
            <div className="font-[family-name:var(--font-dm-serif)] italic text-[13px] text-ink-soft">
              {pair.casual.romaji}
            </div>
          </div>
        </div>
      ))}
      {note && (
        <p
          className="text-[13px] text-ink-soft mt-3 leading-[1.7] [&_strong]:text-ink-mid [&_strong]:font-medium"
          dangerouslySetInnerHTML={{ __html: note }}
        />
      )}
    </div>
  );
}

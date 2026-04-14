import type { VocabItem } from "@/lib/lesson-types";

interface VocabGridProps {
  items: VocabItem[];
}

export default function VocabGrid({ items }: VocabGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {items.map((item) => (
        <div
          key={item.jp}
          className={`bg-card border rounded-lg px-4 py-3 flex justify-between items-center ${
            item.highlight
              ? "border-red-mid bg-red-light col-span-full"
              : "border-border"
          }`}
        >
          <div className={`font-[family-name:var(--font-noto-jp)] text-lg ${item.highlight ? "text-primary" : "text-foreground"}`}>
            {item.jp}
          </div>
          <div className="text-right">
            <div className="font-[family-name:var(--font-dm-serif)] italic text-xs text-ink-mid">
              {item.romaji}
            </div>
            <div className="text-xs text-ink-soft">{item.en}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

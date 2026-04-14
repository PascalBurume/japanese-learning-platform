import type { TimeOfDayCard } from "@/lib/lesson-types";

interface TimeOfDayGridProps {
  cards: TimeOfDayCard[];
}

const periodColors: Record<string, string> = {
  morning: "bg-[#F6AD55]",
  afternoon: "bg-[#48BB78]",
  evening: "bg-[#667EEA]",
};

export default function TimeOfDayGrid({ cards }: TimeOfDayGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
      {cards.map((card) => (
        <div key={card.period} className="bg-card border border-border rounded-xl p-4 pt-0 text-center relative overflow-hidden">
          <div className={`h-[3px] -mx-4 mb-4 ${periodColors[card.period] ?? "bg-primary"}`} />
          <div className="text-[10px] uppercase tracking-[0.12em] text-ink-soft mb-2.5">
            {card.label}
          </div>
          <span className="font-[family-name:var(--font-noto-serif-jp)] text-[22px] text-foreground block mb-1">
            {card.jp}
          </span>
          <div className="font-[family-name:var(--font-dm-serif)] italic text-[13px] text-ink-soft mb-1.5">
            {card.romaji}
          </div>
          <div className="text-xs text-ink-soft font-light">{card.en}</div>
        </div>
      ))}
    </div>
  );
}

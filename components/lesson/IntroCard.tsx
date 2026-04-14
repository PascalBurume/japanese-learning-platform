interface IntroCardProps {
  en: string;
  jp: string;
}

export default function IntroCard({ en, jp }: IntroCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl px-7 py-6 mb-9">
      <p className="text-sm text-ink-mid leading-[1.8] mb-2.5">{en}</p>
      <p className="font-[family-name:var(--font-noto-jp)] text-[13px] text-ink-mid leading-[1.8]">{jp}</p>
    </div>
  );
}

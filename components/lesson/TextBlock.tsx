interface TextBlockProps {
  content: string;
}

export default function TextBlock({ content }: TextBlockProps) {
  return (
    <div
      className="text-sm text-ink-mid leading-[1.8] [&_strong]:text-ink-mid [&_strong]:font-medium [&_em]:italic"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

interface MarqueeProps {
  text: string;
  className?: string;
  separator?: string;
}

export default function Marquee({ text, className = '', separator = '—' }: MarqueeProps) {
  const item = (key: number) => (
    <span key={key} className="mx-6 inline-flex items-center gap-6">
      <span>{text}</span>
      <span className="text-muted">{separator}</span>
    </span>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap norail ${className}`}>
      <div className="inline-flex animate-marqd">
        {Array.from({ length: 8 }).map((_, i) => item(i))}
      </div>
      <div className="inline-flex animate-marqd" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => item(i + 8))}
      </div>
    </div>
  );
}

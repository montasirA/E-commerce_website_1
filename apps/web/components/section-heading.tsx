type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs uppercase tracking-[0.28em] text-black/45">{eyebrow}</p>
      <h2 className="max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-sm leading-7 text-black/65 sm:text-base">{description}</p>
    </div>
  );
}


interface ChapterHeroProps {
  number: number;
  title: string;
  subtitle?: string;
}

export function ChapterHero({ number, title, subtitle }: ChapterHeroProps) {
  return (
    <div className="relative w-full min-h-[60vh] flex items-end bg-surface">
      {/* Placeholder for future hero images */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="relative max-w-4xl mx-auto px-6 pb-16 pt-32 w-full">
        <span className="text-accent text-sm tracking-[0.3em] uppercase font-sans">
          Chapter {number}
        </span>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-4 leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg md:text-xl text-foreground/60 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

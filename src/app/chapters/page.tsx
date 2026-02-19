import Link from "next/link";
import { getChapters, formatDate } from "@/lib/chapters";

export const metadata = {
  title: "Chapters",
  description: "The narrative spine of Gaysingh Road.",
};

export default function ChaptersPage() {
  const chapters = getChapters();

  return (
    <div className="pt-28 pb-16 px-6 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
          Chapters
        </h1>
        <p className="mt-4 text-lg text-muted max-w-xl">
          The narrative unfolds across chapters — each one a window into the
          Indian diaspora in Africa.
        </p>
      </header>

      {chapters.length === 0 ? (
        <div className="border border-border/50 rounded p-12 text-center">
          <p className="text-muted">Chapters coming soon.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {chapters.map((chapter) => (
            <Link
              key={chapter.slug}
              href={`/chapters/${chapter.slug}`}
              className="group block py-8 border-b border-border/30 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-baseline gap-6">
                <span className="text-accent/60 text-sm font-mono shrink-0">
                  {String(chapter.metadata.number).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-tight group-hover:text-accent transition-colors">
                    {chapter.metadata.title}
                  </h2>
                  {chapter.metadata.subtitle && (
                    <p className="mt-1 text-foreground/50">
                      {chapter.metadata.subtitle}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-muted">
                    {chapter.metadata.summary}
                  </p>
                  <p className="mt-2 text-xs text-muted/60">
                    {formatDate(chapter.metadata.publishedAt)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

import { notFound } from "next/navigation";
import { CustomMDX } from "@/app/components/mdx";
import { ChapterHero } from "@/app/components/chapter-hero";
import { getChapters, getChapter, formatDate } from "@/lib/chapters";
import Link from "next/link";

export async function generateStaticParams() {
  const chapters = getChapters();
  return chapters.map((chapter) => ({
    slug: chapter.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return;

  return {
    title: `Chapter ${chapter.metadata.number}: ${chapter.metadata.title}`,
    description: chapter.metadata.summary,
    openGraph: {
      title: chapter.metadata.title,
      description: chapter.metadata.summary,
      type: "article",
      publishedTime: chapter.metadata.publishedAt,
    },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapter(slug);

  if (!chapter) {
    notFound();
  }

  const chapters = getChapters();
  const currentIndex = chapters.findIndex((ch) => ch.slug === slug);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  return (
    <>
      <ChapterHero
        number={chapter.metadata.number}
        title={chapter.metadata.title}
        subtitle={chapter.metadata.subtitle}
      />

      <div className="px-6 py-16">
        <div className="prose mx-auto">
          <p className="text-sm text-muted mb-8">
            {formatDate(chapter.metadata.publishedAt)}
          </p>
          <CustomMDX source={chapter.content} />
        </div>

        {/* Chapter navigation */}
        <nav className="max-w-[680px] mx-auto mt-20 pt-8 border-t border-border/30 flex justify-between">
          {prevChapter ? (
            <Link
              href={`/chapters/${prevChapter.slug}`}
              className="group text-sm text-muted hover:text-foreground transition-colors"
            >
              <span className="block text-xs text-accent/60 mb-1">
                &larr; Previous
              </span>
              <span className="font-serif text-lg group-hover:text-accent transition-colors">
                {prevChapter.metadata.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {nextChapter ? (
            <Link
              href={`/chapters/${nextChapter.slug}`}
              className="group text-sm text-muted hover:text-foreground transition-colors text-right"
            >
              <span className="block text-xs text-accent/60 mb-1">
                Next &rarr;
              </span>
              <span className="font-serif text-lg group-hover:text-accent transition-colors">
                {nextChapter.metadata.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </>
  );
}

export const metadata = {
  title: "Gallery",
  description: "Art and photography from the Gaysingh Road project.",
};

export default function GalleryPage() {
  const placeholders = Array.from({ length: 6 });

  return (
    <div className="pt-28 pb-16 px-6 max-w-6xl mx-auto">
      <header className="mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
          Gallery
        </h1>
        <p className="mt-4 text-lg text-muted max-w-xl">
          Art, photography, and visual artifacts from the research — images that
          tell the stories words cannot.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {placeholders.map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-surface-raised border border-border/30 rounded flex items-center justify-center text-muted/40 text-sm"
          >
            Coming soon
          </div>
        ))}
      </div>
    </div>
  );
}

export const metadata = {
  title: "Archive",
  description: "Research materials, sources, maps, and timelines.",
};

const categories = [
  {
    name: "Documents",
    description: "Historical records, letters, and official documents",
  },
  {
    name: "Maps",
    description: "Routes, settlements, and geographic traces of the diaspora",
  },
  {
    name: "Timelines",
    description: "Key dates and events in the history of Indian migration to Africa",
  },
  {
    name: "Oral Histories",
    description: "Transcripts and notes from interviews and conversations",
  },
  {
    name: "Bibliography",
    description: "Books, papers, and articles that inform this project",
  },
  {
    name: "Photographs",
    description: "Historical and contemporary photographs",
  },
];

export default function ArchivePage() {
  return (
    <div className="pt-28 pb-16 px-6 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
          Archive
        </h1>
        <p className="mt-4 text-lg text-muted max-w-xl">
          Research materials, sources, and references — the foundation beneath
          the narrative.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => (
          <div
            key={category.name}
            className="border border-border/30 rounded p-6 hover:border-accent/20 transition-colors"
          >
            <h2 className="font-serif text-xl font-semibold">
              {category.name}
            </h2>
            <p className="mt-2 text-sm text-muted">{category.description}</p>
            <p className="mt-4 text-xs text-muted/50 uppercase tracking-wider">
              Coming soon
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

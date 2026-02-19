import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <Link
            href="/"
            className="font-serif text-lg tracking-wide text-foreground hover:text-accent transition-colors"
          >
            Gaysingh Road
          </Link>
          <p className="mt-2 text-sm text-muted max-w-sm">
            An immersive narrative exploring the Indian diaspora in Africa —
            part story, part art, part research.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-muted">
          <Link href="/chapters" className="hover:text-foreground transition-colors">
            Chapters
          </Link>
          <Link href="/gallery" className="hover:text-foreground transition-colors">
            Gallery
          </Link>
          <Link href="/archive" className="hover:text-foreground transition-colors">
            Archive
          </Link>
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}

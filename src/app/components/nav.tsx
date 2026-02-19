"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/chapters", label: "Chapters" },
  { href: "/gallery", label: "Gallery" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-lg tracking-wide text-foreground hover:text-accent transition-colors"
        >
          Gaysingh Road
        </Link>
        <div className="flex gap-6 text-sm">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`transition-colors ${
                pathname?.startsWith(href)
                  ? "text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

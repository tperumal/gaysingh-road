import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
      {/* Atmospheric background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />

      <div className="relative text-center max-w-3xl">
        <p className="text-accent text-sm tracking-[0.4em] uppercase mb-6 fade-in-up">
          A narrative project
        </p>
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none fade-in-up fade-in-up-delay-1">
          Gaysingh
          <br />
          Road
        </h1>
        <p className="mt-8 text-lg md:text-xl text-foreground/60 max-w-xl mx-auto leading-relaxed fade-in-up fade-in-up-delay-2">
          Exploring the Indian diaspora in Africa — part story, part art, part
          research.
        </p>
        <div className="mt-12 fade-in-up fade-in-up-delay-3">
          <Link
            href="/chapters"
            className="inline-flex items-center gap-2 text-accent border border-accent/30 px-8 py-3 text-sm tracking-widest uppercase hover:bg-accent/10 transition-colors"
          >
            Begin
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

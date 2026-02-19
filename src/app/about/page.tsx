export const metadata = {
  title: "About",
  description: "About the Gaysingh Road project — its origins and purpose.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16 px-6 max-w-3xl mx-auto">
      <header className="mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
          About This Project
        </h1>
      </header>

      <div className="space-y-6 text-lg text-foreground/85 leading-relaxed">
        <p>
          <strong className="text-foreground">Gaysingh Road</strong> is a
          narrative project exploring the Indian diaspora in Africa — the
          migrations, the settlements, the cultures that emerged at the
          intersection of two ancient worlds.
        </p>

        <p>
          It is part story, part art, part research. The chapters unfold
          slowly, drawing on oral histories, archival materials, photography,
          and personal memory to build a picture of a diaspora that is vast
          but often invisible in mainstream narratives.
        </p>

        <p>
          The project takes its name from a road — real or imagined — that
          represents the paths traveled by generations of Indian families who
          made Africa their home. Some came as indentured laborers, others as
          traders, still others as refugees from partition or economic
          upheaval. Their stories are diverse, sometimes contradictory, always
          human.
        </p>

        <h2 className="font-serif text-2xl font-semibold mt-12 mb-4 text-foreground">
          Why This Project
        </h2>

        <p>
          The Indian presence in Africa spans centuries, yet it remains
          under-documented and under-told. Family stories evaporate with each
          generation. Archives are scattered across continents. The lived
          experience of diaspora — the daily negotiations of identity,
          belonging, and memory — resists easy categorization.
        </p>

        <p>
          This project is an attempt to gather some of those threads before
          they disappear entirely.
        </p>

        <h2 className="font-serif text-2xl font-semibold mt-12 mb-4 text-foreground">
          How to Follow Along
        </h2>

        <p>
          New chapters and materials are added as the research progresses.
          This is a living project — it grows and changes as new stories are
          uncovered.
        </p>

        <div className="mt-12 pt-8 border-t border-border/30">
          <p className="text-muted text-sm">
            Gaysingh Road is a project by Todd Perumal.
          </p>
        </div>
      </div>
    </div>
  );
}

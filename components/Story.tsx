import { sections } from "@/lib/stories";
import Link from "next/link";
import type { Guide } from "@/lib/guides";
import { Art } from "./Art";
import { ShareBar } from "./ShareBar";
export function Story({ guide: g, folder }: { guide: Guide; folder: string }) {
  const category = sections.find((s) => s.title === g.kicker);
  const related = category?.entries
    .filter((entry) => entry.slug !== g.slug)
    .slice(0, 2);
  return (
    <article className="wrap mag story">
      <Link className="rubric" href={"/guias#" + category?.id}>
        ← Historias · {g.kicker}
      </Link>
      <h1>{g.title}</h1>
      <p>{g.description}</p>
      <Art name={g.art} eager />
      {g.paragraphs.slice(0, -1).map((p) => (
        <p key={p}>{p}</p>
      ))}
      <blockquote>{g.paragraphs.at(-1)}</blockquote>
      <ShareBar
        heading="Compartir esta historia"
        title={g.title}
        path={"/" + folder + "/" + g.slug}
      />
      <div className="actions">
        <Link className="pill" href="/#cita">
          Buscar un plan para dos →
        </Link>
      </div>
      <aside className="related">
        <h2>Para seguir leyendo</h2>
        {related?.map((entry) => (
          <Link key={entry.path} className="entry" href={entry.path}>
            {entry.title}
          </Link>
        ))}
      </aside>
    </article>
  );
}

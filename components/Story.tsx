import { sections } from "@/lib/stories";
import Link from "next/link";
import { guideWordCount, type Guide } from "@/lib/guides";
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
      <div className="story-tools">
        <span>
          Escena ficticia · {Math.ceil(guideWordCount(g) / 200)} min de lectura
        </span>
        <a className="ink" href="#practica">
          Ir al ejercicio ↓
        </a>
      </div>
      <Art name={g.art} eager />
      {g.blocks.map(({ kind, text }) => {
        switch (kind) {
          case "heading":
            return <h2 key={text}>{text}</h2>;
          case "incoming":
          case "outgoing":
            return (
              <p key={text} className={"bubble " + kind}>
                {text}
              </p>
            );
          case "exercise":
            return (
              <section className="practice" key={text} id="practica">
                <h2>Para probar esta noche</h2>
                <p>{text}</p>
                <Link className="ink" href="/que-le-digo">
                  ¿Qué le digo? →
                </Link>
              </section>
            );
          case "question":
            return <blockquote key={text}>{text}</blockquote>;
          case "paragraph":
            return <p key={text}>{text}</p>;
        }
      })}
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

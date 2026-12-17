import Link from "next/link";
import { doors, type Audience } from "@/lib/doors";
import { stories } from "@/lib/stories";
import { pageMeta } from "@/lib/site";
import { Art } from "./Art";
export function Doors() {
  return (
    <section className="shelf">
      <p className="rubric">Para ti</p>
      <h2>Dos personas. Dos pantallas.</h2>
      <p>
        Y un montón de cosas que todavía no saben cómo decirse. ¿Por dónde
        empezamos?
      </p>
      <div className="doors">
        {doors.map((d) => (
          <Link key={d.key} href={"/" + d.key}>
            <Art name={d.key} />
            <h3>
              {d.title} <span className="ink">→</span>
            </h3>
            <p>{d.intro}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
function door(key: Audience) {
  return doors.find((d) => d.key === key)!;
}
export function audienceMeta(key: Audience) {
  const d = door(key);
  return pageMeta({
    path: "/" + key,
    title: d.title,
    description: d.intro,
    art: key,
  });
}
export function AudiencePage({ id }: { id: Audience }) {
  const d = door(id);
  return (
    <div className="wrap mag archive">
      <section className="lead">
        <div>
          <p className="rubric">Comunicación a distancia</p>
          <h1>{d.title}</h1>
          <p>{d.intro}</p>
          <div className="actions">
            <Link className="pill" href="/que-le-digo">
              ¿Qué le digo?
            </Link>
            <Link href="/#cita">Plan para dos →</Link>
          </div>
        </div>
        <Art name={id} eager />
      </section>
      <section className="shelf">
        <h2>¿Qué te está pasando?</h2>
        <div>
          {d.tips.map(([q, a]) => (
            <details className="tip" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="shelf">
        <h2>Para leer con calma</h2>
        <div>
          {d.slugs
            .map((slug) => stories.find((s) => s.slug === slug))
            .map(
              (s) =>
                s && (
                  <Link className="entry" href={s.path} key={s.path}>
                    {s.title}
                  </Link>
                ),
            )}
          <Link className="entry ink" href="/ponte-en-sus-zapatos">
            Ponte en sus zapatos
          </Link>
        </div>
      </section>
      <nav className="actions pb-10" aria-label="Otras perspectivas">
        {doors
          .filter((x) => x.key !== id)
          .map((x) => (
            <Link key={x.key} href={"/" + x.key}>
              {x.title} →
            </Link>
          ))}
      </nav>
    </div>
  );
}

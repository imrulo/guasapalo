import Link from "next/link";
import { sections } from "@/lib/stories";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({
  title: "Historias",
  description: "Amor, deseo y conversaciones para dos a distancia.",
  path: "/guias",
});
export default function Stories() {
  return (
    <div className="wrap mag archive">
      <header>
        <p className="rubric">El archivo de Guasapalo</p>
        <h1>Historias para dos</h1>
        <nav className="actions" aria-label="Categorías">
          {sections.map((s) => (
            <Link key={s.id} href={"#" + s.id}>
              {s.title} ↓
            </Link>
          ))}
        </nav>
      </header>
      {sections.map(({ title, id, entries }) => (
        <section key={id} className="shelf" id={id}>
          <h2>{title}</h2>
          <div>
            {entries.map((g) => (
              <Link className="entry" key={g.path} href={g.path}>
                <h3>{g.title}</h3>
                <span>{g.teaser}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

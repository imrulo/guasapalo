import { Doors } from "@/components/Audience";
import Link from "next/link";
import { Plans } from "@/components/Plans";
import { Art } from "@/components/Art";
import { guides } from "@/lib/guides";
import { pageMeta, site } from "@/lib/site";
export const metadata = pageMeta({
  title: site.tagline,
  description: site.description,
  path: "/",
});
export default function Home() {
  return (
    <div className="wrap mag">
      <section className="lead">
        <div>
          <p className="rubric">Revista de amor a distancia · +18</p>
          <h1>
            Lejos de tus manos. <em>Cerca de tus ganas.</em>
          </h1>
          <p>
            Historias, juegos y alguna que otra indecencia para quienes duermen
            en ciudades distintas.
          </p>
          <div className="actions">
            <Link className="pill" href="/que-le-digo">
              ¿Qué le digo? →
            </Link>
            <Link href="/guias">Leer historias →</Link>
          </div>
        </div>
        <Art name="portada" eager />
      </section>
      <Doors />
      <section className="shelf">
        <div className="line">
          <h2>Recién salido del chat</h2>
          <Link href="/guias">Ver todo →</Link>
        </div>
        <div className="covers">
          {[guides[2], guides[3]].map((g) => (
            <Link key={g.slug} href={"/guias/" + g.slug}>
              <Art name={g.art} />
              <p className="rubric">{g.kicker}</p>
              <h3>{g.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="duo">
        <div>
          <p className="rubric">Ponte en sus zapatos</p>
          <h2>Él oyó una burla. A ella le dio la risa.</h2>
        </div>
        <div>
          <p>
            Un audio de diecisiete segundos, dos versiones de la misma noche y
            un silencio que ya va por el desayuno.
          </p>
          <Link href="/ponte-en-sus-zapatos" className="ink">
            Leer las dos versiones →
          </Link>
        </div>
      </section>
      <section id="cita" className="duo">
        <Art name="cupido" />
        <Plans />
      </section>
      <section id="debate" className="duo">
        <div>
          <p className="rubric">Se armó el debate</p>
          <h2>¿Funcionan las relaciones a distancia?</h2>
        </div>
        <div>
          <p>
            En los lives de TikTok bastaba soltar esa pregunta y ahí mismo se
            formaba. Entre amigos le decíamos «guasapalo» a hacer el amor por
            WhatsApp. De la broma salió esta revista.
          </p>
          <p>
            Yo cambiaría un poquito la pregunta. Cuando llevas seis meses
            diciendo «ya falta menos» y todavía no hay billetes, ¿qué necesitas
            para seguir apostando por los dos?
          </p>
          <a
            className="ink"
            href={
              "https://wa.me/?text=" +
              encodeURIComponent(
                "¿Qué te haría sentir que esto avanza mientras esperamos a vernos? https://guasapalo.com/#debate",
              )
            }
          >
            Llevar la pregunta al chat ↗
          </a>
        </div>
      </section>
      <section className="duo">
        <div>
          <p className="rubric">El buzón · +18</p>
          <h2>Tengo una pregunta incómoda</h2>
        </div>
        <div>
          <p>
            ¿Te da más vergüenza pedir una videollamada picante o admitir que te
            duermes a mitad de la película? Aquí caben las dos.
          </p>
          <Link className="pill" href="/buzon">
            Abrir el buzón →
          </Link>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { Art } from "@/components/Art";
import { pageMeta, waUrl } from "@/lib/site";
export const metadata = pageMeta({
  title: "Tengo una pregunta incómoda",
  description:
    "El buzón de Guasapalo para preguntas sobre amor y deseo a distancia y propuestas de colaboración.",
  path: "/buzon",
  art: "cupido",
});
export default function Buzon() {
  return (
    <div className="wrap mag">
      <section className="lead">
        <div>
          <p className="rubric">El buzón · +18</p>
          <h1>
            Tengo una pregunta <em>incómoda</em>
          </h1>
          <p>
            «¿Cómo le digo que a veces finjo que se corta la llamada porque
            quiero dormir?»
          </p>
          <p>
            Hay cosas que no te atreves a preguntar en el grupo de amigos.
            Cuéntanos la tuya. Igual hasta Cupido aprende algo.
          </p>
        </div>
        <Art name="cupido" eager />
      </section>
      <section className="duo">
        <div>
          <h2>Antes de escribir</h2>
          <p>
            Si envías el mensaje por WhatsApp, veremos tu número. Evita nombres,
            capturas, fotos íntimas y datos que identifiquen a otras personas.
          </p>
          <p>
            Solo publicaremos tu pregunta con tu permiso y sin datos
            identificativos.{" "}
            <Link className="ink" href="/privacidad">
              Ver privacidad →
            </Link>
          </p>
        </div>
        <div>
          <a
            className="pill"
            href={waUrl(
              "Hola, Rulo. Tengo una pregunta incómoda para Guasapalo…",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mandar mi pregunta ↗
          </a>
          <p>Se abrirá WhatsApp. Tú decides si la envías.</p>
          <a
            className="ink"
            href={waUrl(
              "Hola, Rulo. Quiero proponer una colaboración para Guasapalo.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Proponer una colaboración ↗
          </a>
        </div>
      </section>
    </div>
  );
}

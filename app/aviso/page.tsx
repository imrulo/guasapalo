import Link from "next/link";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({
  title: "Aviso legal",
  description:
    "Uso de la revista, participación en el buzón y respeto a la intimidad.",
  path: "/aviso",
});
export default function Aviso() {
  return (
    <div className="wrap mag story">
      <h1>Aviso legal</h1>
      <h2>Para mayores de 18 años</h2>
      <p>
        Guasapalo es una revista de rulo.digital sobre relaciones a distancia.
        Las historias y los juegos son propuestas de entretenimiento y
        conversación. Si necesitas apoyo clínico, consulta a un profesional
        cualificado.
      </p>
      <h2>La intimidad se cuida</h2>
      <p>
        Antes de participar, asegúrense de que ambos quieren hacerlo. Cualquiera
        puede parar en cualquier momento. Pide permiso antes de grabar, guardar
        o compartir contenido privado.
      </p>
      <h2>Participación</h2>
      <p>
        Envía únicamente textos propios. No compartas mensajes ni datos de
        terceros. Publicar una colaboración requiere tu autorización. Puedes
        compartir los enlaces de la revista y consultarnos sobre otros usos de
        los textos e imágenes.
      </p>
      <Link className="ink" href="/buzon">
        Contactar con Guasapalo →
      </Link>
    </div>
  );
}

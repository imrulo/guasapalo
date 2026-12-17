import Link from "next/link";
import { pageMeta, waUrl } from "@/lib/site";
export const metadata = pageMeta({
  title: "Privacidad",
  description:
    "Qué ocurre con tu número, tus preguntas y tus propuestas cuando escribes a Guasapalo.",
  path: "/privacidad",
});
export default function Privacidad() {
  return (
    <div className="wrap mag story">
      <h1>Privacidad</h1>
      <h2>Cuando nos escribes</h2>
      <p>
        El buzón abre WhatsApp. Si envías el mensaje, rulo.digital, responsable
        de Guasapalo, verá tu número, el texto y los datos de perfil que permita
        tu configuración. WhatsApp procesa el mensaje según su propia política
        de privacidad.
      </p>
      <p>
        Usamos esos datos para responder y gestionar tus propuestas. Conservamos
        la conversación mientras sea necesaria para ese fin. Puedes pedirnos que
        la eliminemos. Evita compartir nombres, capturas, fotos íntimas o
        información de terceros.
      </p>
      <h2>Tu pregunta es tuya</h2>
      <p>
        Antes de publicar una pregunta te pediremos permiso expreso y quitaremos
        los detalles identificativos. Las invitaciones para dos van al contacto
        que tú elijas. Guasapalo no recibe esos mensajes.
      </p>
      <h2>Datos de navegación</h2>
      <p>
        Los proveedores de alojamiento y red pueden procesar tu dirección IP y
        datos técnicos para servir y proteger la página. Consulta nuestra{" "}
        <Link href="/cookies" className="ink">
          información sobre cookies
        </Link>
        .
      </p>
      <h2>Tus derechos</h2>
      <p>
        Para consultar, rectificar o borrar tus datos, o retirar tu
        autorización, escribe a Guasapalo por WhatsApp. Al hacerlo veremos tu
        número.
      </p>
      <a
        className="ink"
        href={waUrl(
          "Hola, Rulo. Tengo una consulta de privacidad sobre Guasapalo.",
        )}
      >
        Consultar sobre privacidad ↗
      </a>
    </div>
  );
}

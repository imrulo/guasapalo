"use client";
import { useState } from "react";
const plans = [
  [
    "Dos copas y una canción",
    "20 min",
    "Cada cual elige una bebida y una canción que pondría si el otro entrara ahora por la puerta. Brindamos por vídeo y adivinamos por qué elegimos esas dos.",
  ],
  [
    "El audio que borré",
    "5 min",
    "Grabemos diez segundos empezando por «Si estuvieras aquí…». Vale ponerse dulce, picante o pasar turno. Los audios se quedan entre nosotros.",
  ],
  [
    "Cita a oscuras",
    "15 min",
    "Apagamos las cámaras. Cada uno hace tres sonidos con cosas de casa. Quien adivine más elige el desayuno de nuestra próxima mañana juntos.",
  ],
  [
    "Te robo un beso",
    "10 min",
    "Cada cual describe en tres pistas el lugar donde le gustaría que fuera nuestro próximo beso. Si coincidimos, ponemos fecha. Si no, ya tenemos dos citas.",
  ],
  [
    "El museo del desastre",
    "10 min",
    "Busquemos el objeto más absurdo de cada casa. Tenemos un minuto para venderlo como una obra de arte en videollamada. Pierde quien se ría primero.",
  ],
];
export function Plans() {
  const [index, setIndex] = useState(0);
  const [title, time, body] = plans[index];
  return (
    <div>
      <p className="rubric">Esta noche · Plan para dos</p>
      <h2>¿Qué hacemos hoy?</h2>
      <div aria-live="polite" aria-atomic="true">
        <h3>
          {title} · {time}
        </h3>
        <p>{body}</p>
      </div>
      <div className="actions">
        <button
          className="pill"
          onClick={() => setIndex((index + 1) % plans.length)}
        >
          Otro plan ↻
        </button>
        <a
          href={
            "https://wa.me/?text=" +
            encodeURIComponent(
              "¿Te apuntas esta noche? " +
                title +
                " · " +
                time +
                "\n" +
                body +
                "\nhttps://guasapalo.com/#cita",
            )
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          Invitar por WhatsApp ↗
        </a>
      </div>
    </div>
  );
}

export type Guide = {
  slug: string;
  art: import("./art").Artwork;
  title: string;
  kicker: string;
  description: string;
  teaser: string;
  paragraphs: string[];
};

export const guides: Guide[] = [
  {
    slug: "por-que-se-te-va-la-voz",
    art: "cupido",
    kicker: "Entre dos",
    title: "Me dijo «háblame» y se me olvidó hasta mi nombre",
    description:
      "El micrófono lleva ocho segundos abierto. Lo único que se oye es el ventilador.",
    teaser:
      "El micrófono lleva ocho segundos abierto. Lo único que se oye es el ventilador.",
    paragraphs: [
      "Tú, que contando el chisme de la oficina necesitas tres notas de voz y un mapa, de repente no encuentras una frase. Igual lo divertido es dejar que se note.",
      "«Llevo un rato buscando cómo impresionarte y acaba de pasar una moto por encima de mi mejor intento».",
      "Si se ríen, prueba con un recuerdo pequeño. ¿Cómo sonaba su voz el día que se conocieron? Cuéntaselo sin ensayar. Y si hoy prefieren escribir, que descanse el ventilador.",
      "¿Qué te cuesta menos decir por escrito?",
    ],
  },
  {
    slug: "las-4-puertas",
    art: "portada",
    kicker: "Con ganas",
    title: "Cuatro puertas para entrar en la conversación",
    description:
      "Escribiste «¿qué haces?» y te contestaron «lavando arroz». A ver cómo remontamos esto.",
    teaser:
      "Escribiste «¿qué haces?» y te contestaron «lavando arroz». A ver cómo remontamos esto.",
    paragraphs: [
      "Primera puerta, la curiosidad. «¿En tu casa también se peleaban por el fondo de la olla?». A lo mejor acabas conociendo a su abuela.",
      "Segunda, la imaginación. «Si aparezco con una botella, ¿me guardas un plato?». Tercera, la memoria. «Me acordé de la primera vez que cocinamos juntos. Todavía huele a quemado».",
      "Cuarta, las ganas. «¿Te apetece que te cuente lo que haría después de fregar?». Si la respuesta es «hoy solo quiero cenar», respeta la cena. El arroz tampoco espera.",
      "¿Por cuál entrarías hoy?",
    ],
  },
  {
    slug: "por-que-que-linda-enfria",
    art: "que-linda",
    kicker: "Con ganas",
    title: "Le mandaste un «qué linda» y se fue a dormir",
    description: "Una pequeña tragedia moderna en dos palabras.",
    teaser: "Una pequeña tragedia moderna en dos palabras.",
    paragraphs: [
      "Son las 11:47. Después de cuarenta minutos hablando de la compañera que le tiene la paciencia por el suelo, te llega una foto. La miras. Amplías. Vuelves a mirar.",
      "«Qué linda 😍». Tres minutos después llega el parte de defunción de la noche. «Bueno, amor, mañana hablamos».",
      "A lo mejor tenía sueño. O quería que notaras los pendientes que le regalaste. O sí, estaba intentando provocarte. La foto sola no te lo dice.",
      "Si te quedaste con las ganas, prueba mañana con algo tuyo. «Anoche me quedé mirando la foto y se me olvidó coquetear. ¿Todavía estoy a tiempo?».",
      "¿Qué detalle de la foto te hizo volver a mirarla?",
    ],
  },
  {
    slug: "el-minuto-despues",
    art: "despues",
    kicker: "Entre dos",
    title: "El minuto después",
    description: "Colgamos y volvió a oírse la nevera.",
    teaser: "Colgamos y volvió a oírse la nevera.",
    paragraphs: [
      "Qué cosa más rara, extrañar a alguien con quien acabas de pasar dos horas. Hace un segundo ocupaba la habitación entera. Ahora tienes el teléfono caliente y los pies fríos.",
      "Para quien tenía que madrugar, colgar fue un alivio. Para quien se quedó mirando la pantalla, la noche terminó de golpe. Las dos cosas caben en la misma llamada.",
      "Prueben a avisarse cuando queden cinco minutos. Uno elige una canción para cerrar y el otro deja una frase para mañana. Si hoy no queda batería, basta con decirlo.",
      "«¿Te quedas un ratito mientras apago las luces?». ¿Cómo te gusta despedirte?",
    ],
  },
  {
    slug: "chat-vs-camara",
    art: "portada",
    kicker: "Entre dos",
    title: "¿Eres más valiente por chat que en cámara?",
    description:
      "Por escrito te atreves a todo. En vídeo llevas diez minutos acomodándote el pelo.",
    teaser:
      "Por escrito te atreves a todo. En vídeo llevas diez minutos acomodándote el pelo.",
    paragraphs: [
      "Tienes tres ventanitas abiertas. Tu pareja, tu propia cara y la pregunta de si siempre has tenido esa nariz. Vaya competencia para una cita.",
      "Prueba a ocultar tu vista previa. O deja la cámara apagada y cuenta algo que tengas delante. «Aquí hay una taza con tu pintalabios y todavía no he querido lavarla».",
      "Esta noche cambien de canal a mitad de conversación si les apetece. Una pregunta por texto, la respuesta en audio. Las fotos y las grabaciones necesitan permiso aparte.",
      "¿En qué formato te sientes más tú?",
    ],
  },
];
export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guideWordCount(guide: Guide): number {
  return guide.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
}

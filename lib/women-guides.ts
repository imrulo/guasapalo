import type { Guide } from "@/lib/guides";

export const womenGuides: Guide[] = [
  {
    slug: "haz-lo-que-quieras",
    art: "que-linda",
    kicker: "Con ganas",
    title: "«Haz lo que quieras». ¿Por dónde empiezo?",
    description:
      "Pediste una sorpresa y te llegó el enlace de una película de tres horas.",
    teaser:
      "Pediste una sorpresa y te llegó el enlace de una película de tres horas.",
    paragraphs: [
      "Tú pensabas en una llamada con un poquito de malicia. La otra persona se pasó media tarde buscando una película sin subtítulos porque sabe que te duermes leyendo. Los dos pusieron de su parte.",
      "Dale una pista y deja libre el resto. «Hoy me provoca que me conquistes por la voz. Te dejo elegir cómo empezamos».",
      "Prueben a ofrecer dos opciones que de verdad les gusten. Si ninguna encaja, se vale proponer una tercera. Hasta la película.",
      "¿Qué parte de la sorpresa quieres elegir tú?",
    ],
  },
  {
    slug: "pena",
    art: "cupido",
    kicker: "Con ganas",
    title: "Me da pena decirte las ganas que tengo",
    description:
      "Has escrito una barbaridad preciosa. La has borrado. Ahora el chat dice «jajaja».",
    teaser:
      "Has escrito una barbaridad preciosa. La has borrado. Ahora el chat dice «jajaja».",
    paragraphs: [
      "El problema del «jajaja» es que del otro lado nadie vio el primer borrador. Puedes recuperar una esquina de lo que querías decir sin mandarlo entero.",
      "«Acabo de borrar algo que me dio un poquito de vergüenza. ¿Te apetece una pista?». Si hay curiosidad, empieza por el momento del día en que te acordaste de esa persona.",
      "Si hoy no apetece jugar, guárdate la idea. Que te atrevas a preguntar también deja espacio para escuchar la respuesta.",
      "¿Qué palabra te da risa incluso antes de escribirla?",
    ],
  },
  {
    slug: "el-lo-dice-mal",
    art: "cupido",
    kicker: "Entre dos",
    title: "Cuando el coqueteo parece una entrevista de trabajo",
    description:
      "«¿Qué llevas puesto?». «¿Qué más?». «¿Y ahora?». En cualquier momento te piden referencias.",
    teaser:
      "«¿Qué llevas puesto?». «¿Qué más?». «¿Y ahora?». En cualquier momento te piden referencias.",
    paragraphs: [
      "A veces preguntamos tanto porque estamos esperando una señal. Al otro lado, alguien empieza a preguntarse cuándo le toca escuchar algo bonito.",
      "Intercambien una pregunta por una pequeña confesión. «Te iba a preguntar otra cosa, pero la verdad es que me encanta cómo bajas la voz cuando todos duermen».",
      "Prueben una ronda en la que cada cual cuente algo sin pedir una respuesta. Si aparece un silencio, déjenlo durar un poco.",
      "¿Qué te gustaría escuchar sin tener que pedirlo?",
    ],
  },
  {
    slug: "wow",
    art: "que-linda",
    kicker: "Entre dos",
    title: "Se atrevió a decirlo y te dio la risa",
    description:
      "Era la primera vez que usaba ese apodo. Justo en ese momento el vecino arrancó la licuadora.",
    teaser:
      "Era la primera vez que usaba ese apodo. Justo en ese momento el vecino arrancó la licuadora.",
    paragraphs: [
      "Tú te reíste de la coincidencia. Tu pareja oyó la carcajada y guardó el apodo en el cajón de las cosas que jamás volverá a intentar.",
      "Acláralo pronto. «Me reí por el ruido. Perdona, entiendo que te quedaras con la duda. ¿Cómo te cayó?». Después dale tiempo para responder.",
      "Si el apodo tampoco te gustó, prueba a decir qué sí te gusta. Se puede cuidar a alguien sin fingir entusiasmo.",
      "¿Qué metida de pata ya pueden contar entre risas?",
    ],
  },
  {
    slug: "despues",
    art: "despues",
    kicker: "Entre dos",
    title: "Después también necesito sentirte cerca",
    description: "A las dos de la mañana vuelve un mensaje. «¿Te dormiste?».",
    teaser: "A las dos de la mañana vuelve un mensaje. «¿Te dormiste?».",
    paragraphs: [
      "Lo habías escrito tres veces antes de enviarlo. Ya sabías que estaba durmiendo. Lo que querías era que quedara algo de la noche para cuando abriera los ojos.",
      "Hablen de eso a plena luz del día. «Me gusta encontrar algo tuyo al despertar. ¿Nos dejamos un audio de vez en cuando?».",
      "Esta semana prueben el correo de madrugada. Un mensaje breve que empiece con «Para cuando despiertes» y que pueda esperar hasta el desayuno. Acuerden antes cómo silenciar las notificaciones.",
      "¿Qué te haría sonreír mañana antes del primer café?",
    ],
  },
];
export function getWomenGuide(slug: string): Guide | undefined {
  return womenGuides.find((guide) => guide.slug === slug);
}

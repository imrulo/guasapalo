export const doors = [
  {
    key: "hombres",
    title: "Para él",
    intro:
      "Para cuando te quedas en blanco. Y para cuando ya vas por el cuarto audio y debiste parar en el segundo.",
    slugs: [
      "por-que-se-te-va-la-voz",
      "por-que-que-linda-enfria",
      "el-lo-dice-mal",
      "pena",
    ],
    tips: [
      [
        "Me pide que le hable y me bloqueo",
        "Empieza con algo que acabas de oír. «Te cambió la voz cuando dijiste mi nombre. Vuelve a decirlo, anda». Déjale el micrófono. Si sigue el juego, cuéntale qué te pasó al escucharla.",
      ],
      [
        "Le mandé un podcast sin querer",
        "Antes de grabar la quinta parte, vuelve a su último audio. ¿Qué te estaba contando cuando te arrancaste tú? «Me fui por las ramas. ¿Cómo acabó lo de tu hermana?». Si ya se desconectó, guarda la pregunta para mañana.",
      ],
      [
        "También quiero que me busque",
        "«Cuando veo que me estás llamando sin que hayamos quedado me cambia la cara. ¿Esta semana me sorprendes tú?». Si los horarios chocan, acuerden una franja que deje sitio a la sorpresa.",
      ],
    ],
  },
  {
    key: "mujeres",
    title: "Para ella",
    intro:
      "Para pedir lo que te gusta, atreverte a llamarlo primero o encontrar las palabras cuando él también se corta.",
    slugs: ["pena", "haz-lo-que-quieras", "wow", "despues"],
    tips: [
      [
        "Quiero provocarlo y me da pena",
        "Graba una frase que ya le hayas dicho por escrito. «Me preguntaste qué extraño de ti. Ponte los auriculares y te lo cuento». Espera a que esté a solas. Si grabarte te corta las ganas, empieza por chat.",
      ],
      [
        "Se trabó y me salió corregirlo",
        "En vez de dirigirle el audio palabra por palabra, recupera un detalle que sí te gustó. «Cuando dijiste mi nombre tan bajito se me olvidó lo que iba a decirte». Y si algo te incomoda, dilo claro. Puedes parar ahí.",
      ],
      [
        "Solo me llama cuando tiene ganas",
        "Prueba a decirlo fuera del momento íntimo. «Me gusta que me desees. También echo de menos que me llames de camino a casa para contarme cualquier bobería». Fíjate en qué ocurre después de pedirlo. No tienes que aceptar una llamada íntima para conseguir compañía.",
      ],
    ],
  },
  {
    key: "parejas",
    title: "Entre los dos",
    intro:
      "Uno está preparando café y el otro se va a dormir. ¿Cómo hacemos para coincidir también en las ganas?",
    slugs: ["el-minuto-despues", "chat-vs-camara", "las-4-puertas", "wow"],
    tips: [
      [
        "Siempre pierde sueño la misma persona",
        "Abran los dos relojes del móvil y busquen dos ratos de veinte minutos. Alternen quién mueve su horario. Si esta semana no coinciden, dejen un audio para el desayuno sin esperar respuesta inmediata.",
      ],
      [
        "La videollamada se volvió una reunión",
        "Pongan un temporizador de diez minutos para resolver billetes y cuentas. Después, cada cual elige una canción que pondría si pudiera abrirle la puerta al otro esta noche. Adivinen por qué.",
      ],
      [
        "Uno quiere juego y el otro descanso",
        "Pregunten «¿hoy te apetece que te provoque, que te escuche o que te deje dormir?». Acepten la respuesta. Si nunca coinciden, hablen en otro momento de qué les falta y qué puede ofrecer cada cual.",
      ],
    ],
  },
] as const;
export type Audience = (typeof doors)[number]["key"];

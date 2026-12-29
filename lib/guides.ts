export type Guide = {
  slug: string;
  art: import("./art").Artwork;
  title: string;
  kicker: string;
  description: string;
  teaser: string;
  blocks: {
    kind:
      | "paragraph"
      | "heading"
      | "incoming"
      | "outgoing"
      | "exercise"
      | "question";
    text: string;
  }[];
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
    blocks: [
      {
        kind: "paragraph",
        text: "Tú, que contando el chisme de la oficina necesitas tres notas de voz y un mapa, de repente no encuentras una frase. Ella acerca el teléfono a la almohada. Oyes el roce de la funda. Después, bajito, otra vez.",
      },
      { kind: "incoming", text: "—Háblame, anda." },
      { kind: "outgoing", text: "—¿De qué?" },
      { kind: "incoming", text: "—De lo que quieras." },
      { kind: "paragraph", text: "La libertad absoluta. Qué desgracia." },
      {
        kind: "paragraph",
        text: "Hasta hace veinte segundos le estabas explicando cómo arreglar una puerta que no cierra. Tenías vocabulario, iniciativa y hasta conocimientos de carpintería que desconocías. Ahora sospechas que se espera de ti algo bastante más interesante que una recomendación sobre bisagras.",
      },
      { kind: "heading", text: "¿Qué oíste cuando dijo «háblame»?" },
      {
        kind: "paragraph",
        text: "A lo mejor oíste «demuéstrame que sabes ponerme a mil». Por eso estás buscando una frase espectacular. Pregúntale mañana qué quería y puede que te diga que echaba de menos oírte medio dormido, cuando empiezas las frases con entusiasmo y las terminas en otro idioma.",
      },
      {
        kind: "paragraph",
        text: "También puede que sí, que quisiera un poquito de guasapalo. Qué buena noticia que puedas aclararlo manteniendo el juego.",
      },
      {
        kind: "outgoing",
        text: "—Tengo dos versiones de esta conversación. En una te cuento cómo quedó la puerta.",
      },
      { kind: "incoming", text: "—¿Y en la otra?" },
      {
        kind: "outgoing",
        text: "—En la otra te cuento por qué llevo un rato deseando que la cierres.",
      },
      {
        kind: "paragraph",
        text: "Si se ríe y vuelve a preguntar por la puerta, sigue con la puerta. Y si tú estabas muerto de sueño y la versión atrevida te parece una obligación, prueba con algo más sencillo. «Me gusta que me lo pidas. Hoy tengo cabeza para hacerte compañía y poco más».",
      },
      { kind: "heading", text: "Empieza con lo que llega por el auricular" },
      {
        kind: "paragraph",
        text: "Prueba este ejercicio sin público. Abre la grabadora de tu teléfono. En diez segundos describe un sonido de tu habitación. Después cuenta qué te hace recordar. Escucha las dos grabaciones una sola vez. ¿En cuál reconoces tu manera de hablar?",
      },
      {
        kind: "paragraph",
        text: "«Está lloviendo» describe el tiempo. «Está lloviendo como aquella tarde que perdimos el autobús por quedarnos debajo del toldo» ya los sitúa bajo el mismo techo. Si nunca se han visto, también tienen recuerdos. La noche que se fue la luz y acabaron cantando a oscuras por teléfono es de ustedes.",
      },
      {
        kind: "paragraph",
        text: "Ahora viene la parte que suele costar más. Cuenta por qué elegiste ese recuerdo. «Yo sí vi venir el autobús». Y cállate un momento. Deja que ella descubra lo que acabas de confesar. Tal vez lleva años creyendo que el único despistado de esa historia era el conductor.",
      },
      {
        kind: "heading",
        text: "Y si eres tú quien está esperando al otro lado",
      },
      {
        kind: "paragraph",
        text: "Hay una manera bastante cruel de ayudar a alguien que se ha quedado en blanco. Consiste en preguntarle cada treinta segundos si ya se le ocurrió algo. Desde el otro teléfono se oye hasta el tic tac.",
      },
      {
        kind: "paragraph",
        text: "Dale un punto de partida que también te exponga un poco. «Te pedí que me hablaras porque hoy, cuando mandaste aquel audio desde la calle, me dieron unas ganas tremendas de tenerte aquí. ¿Dónde estabas?». Ahora tiene una calle, una hora y una curiosidad tuya para empezar.",
      },
      {
        kind: "paragraph",
        text: "Si a ti también se te corta la voz, escríbelo mientras siguen en la llamada. Pocas cosas tan divertidas como escuchar en directo la reacción de alguien al leer lo que tú no te atrevías a decir en voz alta.",
      },
      { kind: "heading", text: "Cuando el bloqueo tiene nombre y apellido" },
      {
        kind: "paragraph",
        text: "Si puedes hablar tranquilamente hasta que recuerdas aquella vez que se burló de tu acento, el ejercicio de la grabadora se queda corto. Hay una conversación pendiente. «Desde que imitaste cómo lo dije, cada vez que voy a mandarte un audio me escucho con tus oídos y lo borro».",
      },
      {
        kind: "paragraph",
        text: "Cuesta decirlo. Y si vuelve a imitarte después de saber que te duele, tienes motivos para dejar la llamada. Puedes elegir con quién te apetece practicar algo tan vulnerable.",
      },
      {
        kind: "exercise",
        text: "Esta noche, manden un audio cada uno sobre una ocasión en que quisieron alargar una llamada. Cuenten qué excusa inventaron. Quien haya dicho «espera, que te voy a enseñar al gato» tendrá que reconocer los méritos del animal.",
      },
      {
        kind: "question",
        text: "¿Qué te gustaría que te dijera tu pareja cuando escucha que te has quedado en blanco?",
      },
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
    blocks: [
      {
        kind: "paragraph",
        text: "El problema de la pregunta «¿qué haces?» es que hay gente tan honesta que te contesta exactamente eso. Y ahora tienes un grano de arroz, cinco mil kilómetros y la firme intención de enamorar a alguien antes de que hierva el agua.",
      },
      {
        kind: "paragraph",
        text: "Por suerte, alcanza. Vamos a probar cuatro conversaciones distintas a partir del mismo mensaje. Elige una. Si las mandas todas de golpe vas a conseguir que esa persona le coja miedo a la cocina.",
      },
      { kind: "heading", text: "1. La curiosidad de verdad" },
      {
        kind: "outgoing",
        text: "—¿En tu casa también había pelea por el arroz pegadito al fondo?",
      },
      {
        kind: "incoming",
        text: "—Mi abuela se lo guardaba a mi hermano. Todavía estoy resentida.",
      },
      {
        kind: "paragraph",
        text: "Aquí tienes una elección. Puedes contar que tú conoces un truco para que no se pegue o puedes investigar el escándalo de favoritismo familiar que acaba de salir a la luz. Yo iría por la abuela.",
      },
      {
        kind: "paragraph",
        text: "«¿Y a ti qué te guardaba?» es una pregunta pequeña que demuestra que escuchaste la respuesta. A lo mejor descubres que le apartaba el primer plátano frito. Ya tienes un detalle precioso para el día que puedan cocinar juntos.",
      },
      {
        kind: "heading",
        text: "2. La imaginación con presupuesto de bolsillo",
      },
      {
        kind: "paragraph",
        text: "«Toco a tu puerta con una botella y una bolsa de hielo. ¿Me dejas entrar o te aviso con dos días de antelación para que escondas la ropa de la silla?».",
      },
      {
        kind: "paragraph",
        text: "En una relación donde cada visita cuesta medio sueldo, imaginar una tarde cualquiera puede dar más juego que planear otra luna de miel imposible. Pongan una condición absurda. Solo pueden añadir a la cena cosas que encuentren ahora mismo en sus respectivas neveras.",
      },
      {
        kind: "paragraph",
        text: "Si la respuesta es «ojalá pudieras venir de verdad», detente ahí. Quizás hoy hacerse ilusiones le duela. Puedes decir «A mí también me pesa. ¿Quieres que hablemos de cuándo podemos vernos?». La cena imaginaria aguanta en la nevera.",
      },
      { kind: "heading", text: "3. Algo que ya les pasó" },
      { kind: "incoming", text: "—Estoy lavando arroz." },
      { kind: "outgoing", text: "—¿Con el teléfono en la repisa?" },
      { kind: "incoming", text: "—Sí. ¿Cómo sabes?" },
      {
        kind: "outgoing",
        text: "—Porque la última vez que hiciste eso pasé cuarenta minutos hablando con una lata de tomate.",
      },
      {
        kind: "paragraph",
        text: "Las parejas a distancia también tienen lugares propios. La repisa donde apoyas el móvil. El tramo del paseo en que se pierde la señal. El ascensor donde caben exactamente dos besos antes de que se corte. Mencionar uno de esos lugares dice «me fijo en cómo vives» sin necesidad de pronunciar un discurso.",
      },
      { kind: "heading", text: "4. Las ganas, si hay tiempo para ellas" },
      {
        kind: "paragraph",
        text: "«Hoy tengo un plan para cuando acabes de fregar. ¿Te lo cuento o tienes compañía?». Preguntar por el contexto evita que tu voz más íntima termine saliendo por el altavoz de la cocina delante de una señora que hasta ayer te consideraba un muchacho muy educado.",
      },
      {
        kind: "paragraph",
        text: "Si te dice que sí, concreta algo que puedas cumplir desde allí. «Quiero que elijas una canción. Cuando empiece, te voy a contar al oído cómo bailaría contigo en esa cocina». La música les da un principio y un final. Nadie tiene que improvisar durante una hora.",
      },
      { kind: "heading", text: "¿Y si solo responde «ajá»?" },
      {
        kind: "paragraph",
        text: "Prueba a cerrar con cariño. «Te dejo cocinar. Cuando termines me cuentas si sobrevivió el arroz». Luego cumple tu palabra. No hay que abrir otra puerta cada vez que alguien quiere cenar tranquilo.",
      },
      {
        kind: "paragraph",
        text: "Si durante semanas eres tú quien busca todos los temas, merece la pena preguntarse qué pasa con la iniciativa. «Me gusta inventar planes contigo, pero últimamente siento que si yo no escribo se acaba la conversación. ¿Cómo lo estás viviendo tú?».",
      },
      {
        kind: "exercise",
        text: "Elijan una tarea doméstica para compartir por teléfono. Durante diez minutos, cada cual puede interrumpir una sola vez con «¿y si yo estuviera ahí?». A ver quién termina primero y quién deja la ropa a medio doblar.",
      },
      {
        kind: "question",
        text: "¿Qué rincón de la casa de tu pareja conoces perfectamente sin haberlo pisado nunca?",
      },
    ],
  },
  {
    slug: "por-que-que-linda-enfria",
    art: "que-linda",
    kicker: "Con ganas",
    title: "Le mandaste un «qué linda» y se fue a dormir",
    description: "Una pequeña tragedia moderna en dos palabras.",
    teaser: "Una pequeña tragedia moderna en dos palabras.",
    blocks: [
      {
        kind: "paragraph",
        text: "Son las 11:47 de la noche en Madrid. En Miami todavía queda tarde. Después de cuarenta minutos hablando de la compañera que le tiene la paciencia por el suelo, te llega una foto.",
      },
      {
        kind: "paragraph",
        text: "La miras. Vuelves a mirarla. Amplías un poquito, porque uno también tiene derecho a apreciar los detalles artísticos de una composición fotográfica.",
      },
      {
        kind: "paragraph",
        text: "Y después de semejante despliegue de emociones, produces esta joya de la literatura contemporánea.",
      },
      { kind: "outgoing", text: "—Qué linda 😍" },
      { kind: "incoming", text: "—Gracias, amor." },
      { kind: "outgoing", text: "—❤️" },
      { kind: "incoming", text: "—Bueno, voy a dormir. Mañana hablamos." },
      {
        kind: "paragraph",
        text: "Y ahí estás tú, todavía con el teléfono en la mano, preguntándote si acabas de perder un avión que ni siquiera sabías que estaba embarcando.",
      },
      { kind: "heading", text: "Veinte minutos antes, en Madrid" },
      {
        kind: "paragraph",
        text: "Ella se había soltado el pelo y había puesto música. Se miró en el espejo, probó un ángulo y descubrió que tenía que recoger la habitación. Por muy sensual que una quiera ponerse, hay una bolsa del supermercado que insiste en aparecer en el fondo.",
      },
      {
        kind: "paragraph",
        text: "Hizo varias fotos. En una le gustaban los ojos. En otra, cómo le quedaba el vestido. Acabó mandando la única en que se estaba riendo porque el gato había metido la cabeza en la dichosa bolsa.",
      },
      {
        kind: "paragraph",
        text: "Dejó el teléfono boca abajo. Lo volvió a coger. Estabas escribiendo. Dejaste de escribir. Volviste a escribir.",
      },
      { kind: "paragraph", text: "«Qué linda»." },
      {
        kind: "paragraph",
        text: "Eso mismo le escribió su tía en Facebook el domingo pasado.",
      },
      { kind: "heading", text: "Vamos a defender al acusado un momento" },
      {
        kind: "paragraph",
        text: "En Miami, cuando llegó la foto, él estaba en la cola de la farmacia. Le tocaba el turno. La señora del mostrador quería saber si tenía tarjeta de cliente y él, sinceramente, en ese instante no sabía ni si tenía coche.",
      },
      {
        kind: "paragraph",
        text: "Lo primero que pensó fue que ella se había puesto los pendientes del primer viaje. Lo segundo fue que quería volver a estar en aquel bar, cuando ella se recogió el pelo y le pidió que le abrochara uno porque se le había soltado el cierre.",
      },
      {
        kind: "paragraph",
        text: "Lo tercero fue «debería llamarla en cuanto salga de aquí».",
      },
      {
        kind: "paragraph",
        text: "De todo eso, a Madrid llegaron dos palabras y un muñequito con problemas de visión.",
      },
      { kind: "heading", text: "El detalle que se quedó en la farmacia" },
      {
        kind: "paragraph",
        text: "Decirle a tu pareja que está linda puede alegrarle el día. El problema aparece cuando usas la misma respuesta para el vestido, la foto con el sobrino y esa mirada que te dejó sin saber qué ibas a comprar. Del otro lado resulta difícil saber cuál de las tres cosas te hizo perder el turno.",
      },
      {
        kind: "paragraph",
        text: "Hay una manera de encontrar palabras propias incluso si te cuesta coquetear. Vuelve a mirar la foto y fíjate en el sitio donde se detuvieron tus ojos. Luego pregúntate adónde te fuiste tú durante ese segundo. Ahí suele estar la segunda frase.",
      },
      {
        kind: "outgoing",
        text: "—Qué linda. ¿Son los pendientes de aquella noche?",
      },
      { kind: "incoming", text: "—Mira quién se acuerda." },
      {
        kind: "outgoing",
        text: "—Cómo no me voy a acordar. Me tomó tres intentos abrocharte uno.",
      },
      { kind: "incoming", text: "—Siempre pensé que eras un poco torpe." },
      {
        kind: "outgoing",
        text: "—El primero fue por torpe. Los otros dos fueron por quedarme ahí.",
      },
      {
        kind: "paragraph",
        text: "Eso último funciona porque existe una historia detrás. Copiarlo sin haber estado nunca cerca de la oreja de esa mujer sería una decisión artística difícil de defender.",
      },
      { kind: "heading", text: "Si todavía no se han visto en persona" },
      {
        kind: "paragraph",
        text: "También se pueden reconocer detalles del mundo que comparten por teléfono. «¿Ese es el vestido que estabas arreglando mientras yo te leía las instrucciones de la máquina de coser? Nos quedó espectacular». Ese «nos» puede ganarte una carcajada y una aclaración bastante precisa sobre quién cosió aquello.",
      },
      {
        kind: "paragraph",
        text: "Si lo que quieres es subir la temperatura, deja que la otra persona participe en la decisión. «Estoy en una farmacia y acabo de ponerme colorado. ¿Te llamo cuando salga y te cuento por qué?». Una foto puede ser una invitación a coquetear o una forma de compartir que por fin se atrevió a ponerse aquel vestido. La respuesta te orientará mejor que el escote.",
      },
      { kind: "heading", text: "Si fuiste tú quien mandó la foto" },
      {
        kind: "paragraph",
        text: "Puedes pedir una reacción más personal. «Gracias, amor. Hoy tenía ganas de que me coquetearas un poquito. ¿Te pillé en mal momento?». Sé que da rabia tener que decirlo. Una parte del encanto consistía precisamente en que se le ocurriera sin ayuda.",
      },
      {
        kind: "paragraph",
        text: "Si te pasa a menudo, habla de lo que echas de menos cuando ya no estés esperando una reacción con el móvil en la mano. «Antes me mandabas un audio de camino a casa contándome qué te había gustado. Echo de menos escuchar esa sonrisa tuya». Eso da una pista más útil que «antes eras diferente».",
      },
      {
        kind: "paragraph",
        text: "Y si te contesta que se siente examinado cada vez que llega una foto, escúchalo. Tal vez llevan meses usando el chat como una prueba sorpresa de cuánto se desean. Una pareja puede acabar agotada de aprobar exámenes que ni siquiera sabe que tiene.",
      },
      { kind: "heading", text: "El mensaje de mañana" },
      {
        kind: "paragraph",
        text: "En nuestra historia, él sale de la farmacia y llama. Ella ya está dormida. Por la mañana encuentra un audio de doce segundos.",
      },
      {
        kind: "paragraph",
        text: "«Anoche me quedé mirando tus pendientes y se me olvidó coquetear. Por cierto, todavía me sé el camino de aquel bar al hotel».",
      },
      {
        kind: "paragraph",
        text: "A las nueve ella responde con una ubicación. Es la farmacia. «Vuelve, anda. Que al final no me dijiste si conseguiste lo que ibas a buscar».",
      },
      {
        kind: "exercise",
        text: "Busca una foto que tu pareja ya haya compartido contigo y que siga en su conversación. Cuéntale algo que pensaste aquel día y que nunca llegó al chat. La foto puede quedarse donde está. Basta con el recuerdo.",
      },
      {
        kind: "question",
        text: "Cuando mandas una foto con un poquito de intención, ¿qué te gustaría que la otra persona notara?",
      },
    ],
  },
  {
    slug: "el-minuto-despues",
    art: "despues",
    kicker: "Entre dos",
    title: "El minuto después",
    description: "Colgamos y volvió a oírse la nevera.",
    teaser: "Colgamos y volvió a oírse la nevera.",
    blocks: [
      {
        kind: "paragraph",
        text: "Qué cosa más rara, extrañar a alguien con quien acabas de pasar dos horas. Hace un segundo ocupaba la habitación entera. Ahora tienes el teléfono caliente y los pies fríos.",
      },
      {
        kind: "paragraph",
        text: "Durante la llamada te habías olvidado de que el vecino de arriba arrastra los muebles a las doce, de que mañana tienes que madrugar y de que llevas cuatro días comiendo de la misma olla. Colgaste y regresaron todos juntos. Hasta la olla.",
      },
      { kind: "heading", text: "A un lado de la pantalla ya amaneció" },
      {
        kind: "paragraph",
        text: "Piensa en una pareja que vive con varias horas de diferencia. A ella le queda toda la tarde. Va a hacer la compra, pasar por casa de una amiga y discutir el precio de los aguacates. Él acaba de apagar la única luz que quedaba encendida en el apartamento.",
      },
      {
        kind: "paragraph",
        text: "Han estado jugando por teléfono, riéndose, diciéndose cosas que con la luz del día les darían un poquito de vergüenza. Ella termina con un «me encantó, mi amor, te dejo dormir». Lo dice con todo el cariño del mundo.",
      },
      { kind: "paragraph", text: "Él oye «ya terminé contigo»." },
      {
        kind: "paragraph",
        text: "Antes de que alguien salga corriendo a juzgar a la muchacha, hagamos memoria. Fue él quien le pidió el lunes que, por favor, esta semana lo ayudara a acostarse temprano. Y ahora resulta que le duele precisamente que ella haya cumplido.",
      },
      { kind: "heading", text: "El último minuto también se puede elegir" },
      {
        kind: "paragraph",
        text: "En persona, después de un momento íntimo, todavía queda alguien buscando agua, robándote sábana o preguntando dónde diablos dejó las gafas. Una llamada puede pasar de la máxima cercanía al negro absoluto con un movimiento del pulgar.",
      },
      {
        kind: "paragraph",
        text: "Si ese salto te deja raro, pide algo concreto antes de que llegue la despedida. A veces basta con dejar que la conversación vuelva a lo cotidiano mientras todavía se oyen.",
      },
      {
        kind: "outgoing",
        text: "—Oye, antes de colgar, ¿te quedas mientras pongo el despertador?",
      },
      {
        kind: "incoming",
        text: "—Sí. Pero por favor pon uno solo. El concierto de ayer me llegó hasta México.",
      },
      {
        kind: "outgoing",
        text: "—Trato hecho. Y dime otra vez eso que me dijiste hace un rato.",
      },
      { kind: "incoming", text: "—¿Qué cosa?" },
      {
        kind: "outgoing",
        text: "—Que te gusta cómo me río cuando me da pena.",
      },
      {
        kind: "paragraph",
        text: "Quizá esas eran las palabras que necesitaba escuchar con la voz normal, después del juego. Hay mucha intimidad en descubrir que sigues gustándole al otro cuando ya se te ha pasado el momento de hacerte el interesante.",
      },
      { kind: "heading", text: "Tres finales para tres noches distintas" },
      {
        kind: "paragraph",
        text: "Si mañana hay que madrugar, avisen cuando queden cinco minutos. Pongan una canción corta y terminen con ella. Si eligen la versión en directo con dieciocho minutos de solo de guitarra, voy a sospechar que alguien está haciendo trampa.",
      },
      {
        kind: "paragraph",
        text: "Si cada cual se queda con una emoción distinta, cambien «¿todo bien?» por «¿cómo te quedas?». Una respuesta posible es «contenta y un poquito triste». Se puede escuchar sin prometer un vuelo que ninguno sabe cuándo podrá pagar.",
      },
      {
        kind: "paragraph",
        text: "Si la llamada termina de golpe porque alguien entró en la habitación, acuerden una frase de emergencia. «Se llenó la casa. Luego te escribo». Después esperen a tener privacidad. Devolver la llamada seis veces puede hacer bastante más incómoda la situación.",
      },
      { kind: "heading", text: "Cuando siempre te quedas con mal sabor" },
      {
        kind: "paragraph",
        text: "Hay una diferencia entre una despedida torpe y que alguien solo aparezca para tener un rato íntimo y desaparezca en cuanto quieres contarle cómo estás. Mira qué ocurre también los días en que prefieres hablar sin coquetear. ¿Hay interés por tu vida? ¿Hay sitio para que digas que hoy no?",
      },
      {
        kind: "paragraph",
        text: "Si esa parte falta, quizá convenga elegir una tarde tranquila y decir «Echo de menos que nos llamemos también para hacer la compra». La respuesta importa. Lo que pase durante las próximas llamadas te dirá todavía más.",
      },
      {
        kind: "exercise",
        text: "Antes de empezar la próxima videollamada, elijan juntos el final. Puede ser un minuto de compañía a oscuras o un beso y a dormir. Al día siguiente cuenten qué parte de la despedida les hizo bien y cuál les sobró.",
      },
      {
        kind: "question",
        text: "¿Qué sonido te gustaría llevarte a la cama cuando se apague la pantalla?",
      },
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
    blocks: [
      {
        kind: "paragraph",
        text: "Tienes tres ventanitas abiertas. Tu pareja, tu propia cara y la pregunta de si siempre has tenido esa nariz. Vaya competencia para una cita.",
      },
      {
        kind: "paragraph",
        text: "Anoche por escrito eras capaz de decirle lo que harías si tuvieran una tarde entera sin obligaciones. Hoy acaba de preguntarte cómo empezarías y tú le has enseñado una planta. Lo peor es que se ha interesado por la planta. Llevan once minutos hablando de drenaje.",
      },
      { kind: "heading", text: "El chat te deja ensayar" },
      {
        kind: "paragraph",
        text: "Puedes escribir una frase atrevida, releerla, cambiar una palabra que en tu país significa una cosa y en el suyo una auténtica barbaridad, y decidir si la mandas. En vídeo, tu cara suele enviar el mensaje antes de que tú lo hayas terminado de redactar.",
      },
      {
        kind: "paragraph",
        text: "Hay quien disfruta precisamente de eso. «Me gusta verte pensar la respuesta», te dice. Maravilloso. A ti verte pensar la respuesta te produce las mismas sensaciones que aparcar con ocho personas mirando desde una terraza.",
      },
      {
        kind: "paragraph",
        text: "Prueba a ocultar tu propia imagen si tu aplicación lo permite. Eso solo cambia lo que ves tú. Si quieres que tampoco te vean, apaga la cámara. Dilo con naturalidad. «Te estoy mirando menos a ti que a mi flequillo. Voy a quitar esto un rato».",
      },
      { kind: "heading", text: "Una cita en tres formatos" },
      {
        kind: "paragraph",
        text: "Elijan una pregunta que les haga gracia a ambos. Por ejemplo, «si llegara a tu ciudad y tuviéramos una hora antes de que salga mi tren, ¿adónde me llevarías?». La misma pregunta sirve para probar qué les aporta cada formato.",
      },
      {
        kind: "paragraph",
        text: "Por escrito, cada uno tiene dos minutos para elegir un lugar. Compartan las respuestas a la vez. A lo mejor tú elegiste el mirador más bonito de la ciudad y la otra persona eligió la cafetería de la estación. Antes de ofenderte, escucha el motivo.",
      },
      {
        kind: "incoming",
        text: "—¿La cafetería? ¿Después de venir hasta aquí?",
      },
      {
        kind: "outgoing",
        text: "—Es que al mirador hay que subir andando veinte minutos.",
      },
      { kind: "incoming", text: "—¿Y?" },
      {
        kind: "outgoing",
        text: "—Que prefiero tener cincuenta y cinco para besarte.",
      },
      {
        kind: "paragraph",
        text: "Pasen al audio si les apetece. Cada cual describe un detalle de ese encuentro. Cómo pronunciarían el nombre del otro al verlo llegar. Qué se oiría por los altavoces. Dónde dejarían la dichosa maleta. Si nunca se han visto, pueden inventar varias versiones sin comprometerse a cumplir ninguna.",
      },
      {
        kind: "paragraph",
        text: "Para la parte en vídeo, enseñen un objeto que llevarían a la estación. A veces una bufanda, un libro o una flor robada del balcón ayudan a olvidarse de estar posando. También es perfectamente válido quedarse en la cafetería imaginaria por audio.",
      },
      { kind: "heading", text: "Cuando la cámara se vuelve una exigencia" },
      {
        kind: "paragraph",
        text: "Si te encanta verle la cara y lleva tres semanas evitando las videollamadas, puedes decir que te hace falta. «Extraño verte reír. ¿Hay algún rato en que estés a gusto con la cámara?». Una habitación compartida, una mala conexión o sentirse observado pueden cambiar por completo la respuesta.",
      },
      {
        kind: "paragraph",
        text: "Si eres quien prefiere apagarla, explica hasta donde te resulte cómodo. «Puedo hablar en el balcón, pero se ven las ventanas de mis vecinos. Hoy prefiero voz». No tienes que hacer un recorrido por tu casa para probarlo.",
      },
      {
        kind: "paragraph",
        text: "Y una cosa que conviene acordar cuando todavía están hablando de plantas. Nada de capturas, grabaciones ni terceros escuchando sin permiso. Incluso con acuerdos, las imágenes pueden guardarse. Si eso te preocupa, conserva el formato que te dé tranquilidad.",
      },
      {
        kind: "exercise",
        text: "Prueben la cita de la estación con dos formatos. Al terminar, cada cual completa «Me solté más cuando…». Para la próxima cita, empiecen por ahí.",
      },
      {
        kind: "question",
        text: "¿Qué parte de tu personalidad sale por chat y todavía no se ha atrevido a asomarse a la cámara?",
      },
    ],
  },
  {
    slug: "cuando-todo-queda-en-bien",
    art: "portada",
    kicker: "Entre dos",
    title: "¿Cómo te fue? Bien. ¿Y ahora qué nos contamos?",
    description: "Cómo retomar una conversación a distancia cuando el día cabe en un «bien». Prueba con una escena de diez segundos.",
    teaser: "Era la cuarta noche que se les acababa la conversación antes de que a Laura se le secara el pelo.",
    blocks: [
      {
        kind: "incoming",
        text: "—¿Cómo te fue hoy?",
      },
      {
        kind: "outgoing",
        text: "—Bien, mi amor. ¿Y a ti?",
      },
      {
        kind: "incoming",
        text: "—Bien también.",
      },
      {
        kind: "paragraph",
        text: "Y ahí se quedaron los dos, mirando el «en línea» como si de pronto le tocara hablar a WhatsApp.",
      },
      {
        kind: "paragraph",
        text: "A Laura le dio por contar. Era la cuarta noche seguida que llegaban a ese punto antes de que se le secara el pelo. Y mira que se habían pasado meses viendo amanecer por videollamada. Una vez él se quedó dormido con los audífonos puestos y ella se enteró de que roncaba mucho antes de saber cuánto medía.",
      },
      {
        kind: "paragraph",
        text: "Esa noche escribió «¿Tú y yo todavía tenemos algo que contarnos?». Se quedó con el dedo encima de la flechita. Borró la pregunta. Mandó un corazón y se acostó con la duda.",
      },
      {
        kind: "heading",
        text: "Lo que cabe en un «bien»",
      },
      {
        kind: "paragraph",
        text: "Del otro lado, Dani estaba sentado en la cocina con un zapato puesto y el otro en la mano. Le habían ofrecido cambiar de turno. Iba a ganar un poquito más, pero perdería la única hora en que los dos coincidían despiertos entre semana. Llevaba media tarde haciendo cuentas. ¿Cómo iba a explicarle todo eso en los siete minutos que le quedaban antes de salir a buscar a su hija?",
      },
      {
        kind: "paragraph",
        text: "Laura no tenía manera de saberlo. Y tú tampoco puedes adivinar si detrás de una respuesta corta hay cansancio, preocupación o un día tan tranquilo que lo más emocionante fue encontrar estacionamiento.",
      },
      {
        kind: "paragraph",
        text: "Lo que sí puedes hacer es contar un pedacito de tu día y dejarle al otro un lugar por donde entrar.",
      },
      {
        kind: "heading",
        text: "Prueba con una escena chiquita",
      },
      {
        kind: "paragraph",
        text: "Al día siguiente, Laura le mandó una nota de voz desde la parada.",
      },
      {
        kind: "incoming",
        text: "—Hoy me monté en la guagua equivocada. ¿Y sabes cuándo me di cuenta? Cuando pasé por delante de mi casa por segunda vez.",
      },
      {
        kind: "outgoing",
        text: "—Dime por Dios que te bajaste.",
      },
      {
        kind: "incoming",
        text: "—¡Claro! Y ahora tengo al mismo chofer saludándome desde la otra acera.",
      },
      {
        kind: "paragraph",
        text: "A Dani se le salió la carcajada en plena farmacia. Le mandó una foto de su zapato. Laura amplió la imagen buscando la gracia.",
      },
      {
        kind: "outgoing",
        text: "—Anoche me quedé veinte minutos con este zapato en la mano pensando cómo contarte una cosa del trabajo. ¿Tienes un ratico hoy?",
      },
      {
        kind: "paragraph",
        text: "No siempre van a llegar a una confesión. A veces la historia termina con el chofer y ya. Qué rico poder reírse juntos un martes cualquiera.",
      },
      {
        kind: "heading",
        text: "Si tú eres quien tiene pocas palabras",
      },
      {
        kind: "paragraph",
        text: "Hay días en que hasta elegir qué contar da trabajo. Puedes decir exactamente eso y hacer una propuesta que te quede cómoda.",
      },
      {
        kind: "outgoing",
        text: "—Tengo la cabeza frita, mi vida. ¿Me cuentas algo tú mientras me quito estos zapatos?",
      },
      {
        kind: "paragraph",
        text: "Si hay un asunto pendiente, ayuda dar una hora que de verdad puedas cumplir. «Quiero hablarte de un cambio en el trabajo. ¿Te llamo cuando acueste a la niña, a las nueve tuyas?». Si a esa hora se complica, avisa y busca otro momento entre los dos.",
      },
      {
        kind: "paragraph",
        text: "Y si te pasa al revés, si arrancas contando lo del desayuno y cuando respiras ya vas por la cena, haz una pausa. «Oye, me embalé. ¿Qué ibas a decirme cuando te interrumpí?». Dale tiempo para acordarse.",
      },
      {
        kind: "heading",
        text: "¿Y si lo que te falta es un poquito de descaro?",
      },
      {
        kind: "paragraph",
        text: "También puedes compartir una escena que dejaste a medias en tu imaginación.",
      },
      {
        kind: "incoming",
        text: "—Hoy tuve que cambiar de caja en el supermercado por culpa tuya.",
      },
      {
        kind: "outgoing",
        text: "—¿Y ahora qué hice yo desde acá?",
      },
      {
        kind: "incoming",
        text: "—Me mandaste ese audio con la voz de recién levantado. Se me olvidó hasta la clave de la tarjeta.",
      },
      {
        kind: "paragraph",
        text: "Si te sigue el juego, prueba con «¿Te cuento lo que pensé o te lo guardo para esta noche?». Si anda en otra cosa, puedes guardar la anécdota para después.",
      },
      {
        kind: "heading",
        text: "Cuando el silencio ya te está doliendo",
      },
      {
        kind: "paragraph",
        text: "Hay una conversación que Laura todavía le debía a Dani. La del corazón que mandó para salir del paso.",
      },
      {
        kind: "incoming",
        text: "—Últimamente me da tristeza que nos despidamos tan rápido. Extraño hablar contigo sin estar mirando la hora. ¿Cómo lo estás viviendo tú?",
      },
      {
        kind: "paragraph",
        text: "Hablaron del cambio de turno. Todavía no sabían si les iban a cuadrar los horarios. Por lo pronto, quedaron en probar una llamada larga el sábado y decidir después si ese rato les alcanzaba. A Laura le seguía preocupando el miércoles. Esta vez se lo dijo.",
      },
      {
        kind: "exercise",
        text: "Hoy cambia una pregunta de rutina por una escena de diez segundos. Empieza con «Si hubieras estado aquí, te habrías reído cuando…». Después deja que tu pareja elija qué parte quiere saber. Mañana cambien de narrador.",
      },
      {
        kind: "question",
        text: "¿Qué cosita de tu día dejaste de contar porque pensaste que a tu pareja le iba a parecer una bobería?",
      },
    ],
  },
];
export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guideWordCount(guide: Guide): number {
  return guide.blocks
    .map((b) => b.text)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

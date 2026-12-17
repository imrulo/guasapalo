import { Art } from "@/components/Art";
import { ShareBar } from "@/components/ShareBar";
import { pageMeta } from "@/lib/site";
const path = "/ponte-en-sus-zapatos";
const title = "Él oyó una burla. A ella le dio la risa.";
export const metadata = pageMeta({
  title,
  path,
  description:
    "Una videollamada incómoda vista desde los dos lados de la pantalla.",
  art: "parejas",
});
export default function Page() {
  return (
    <article className="wrap mag story">
      <p className="rubric">Ponte en sus zapatos · Escena ficticia</p>
      <h1>{title}</h1>
      <p>
        A las once de la noche en Belgrado, él lleva seis intentos de audio. En
        Ciudad de México, ella acaba de salir de una reunión. A los dos les
        quedan veinte minutos antes de que vuelva a sonar la alarma de su
        calendario.
      </p>
      <Art name="parejas" eager />
      <h2>El teléfono de él</h2>
      <p>
        «Me dijo que extrañaba al tipo que le coqueteaba en los primeros meses.
        Ese tipo soy yo, coño. Lo que pasa es que en persona bastaba con
        acercarme un poquito. Ahora me oigo en el teléfono y parezco un señor
        anunciando perfumes».
      </p>
      <p>
        Al séptimo intento se olvida de poner voz de madrugada. Le manda
        diecisiete segundos contando que la noche anterior se quedó pensando en
        cómo le rozó la oreja al despedirse en el aeropuerto. Termina bajito.
        «La próxima vez, por favor, empieza por ahí».
      </p>
      <p>
        Ella pide vídeo. Él contesta y lo primero que oye es una carcajada.
        «¿Pero a ti qué te dio hoy?».
      </p>
      <p>
        «Me ardieron hasta las orejas. Le dije que se me hacía tarde, que mañana
        hablábamos. Y me quedé despierto una hora viendo vídeos de un señor que
        restaura cafeteras».
      </p>
      <h2>El teléfono de ella</h2>
      <p>
        «Lo escuché tres veces en el ascensor. Cuando dijo “por ahí” apreté el
        botón de mi propio piso. Ya estaba en mi piso».
      </p>
      <p>
        Había pedido vídeo porque le apetecía verlo ponerse colorado. En cuanto
        apareció él en pantalla se puso colorada ella. Y le salió la risa que le
        sale siempre que tiene el corazón en la garganta.
      </p>
      <p>
        «Pensé que me iba a seguir la broma. En cambio me dijo buenas noches con
        la misma voz que usa para pedir factura. Escribí “era broma”. Lo borré.
        ¿Cómo le explico que llevo media tarde pensando en su oreja?».
      </p>
      <h2>Lo que sí llegó por la pantalla</h2>
      <p>
        Él no vio lo del ascensor. Ella no oyó los seis intentos. La única parte
        que compartieron fue una risa seguida de una despedida seca. Con eso
        cada uno escribió una película completa y, casualmente, en las dos el
        protagonista hace el ridículo.
      </p>
      <p>
        Antes de leer el resto, piensa en la última llamada que acabaste de mal
        humor. ¿Qué palabras escuchaste de verdad? ¿Qué parte añadiste después,
        ya a solas?
      </p>
      <h2>Dos maneras de volver al chat</h2>
      <p>
        Si fuiste quien se sintió expuesto, puedes nombrar lo que pasó sin
        atribuir intenciones. «Cuando te reíste pensé que te sonaba ridículo. Me
        dio tanta vergüenza que corté. ¿Qué te pasó a ti?».
      </p>
      <p>
        Si fuiste quien se rio, empieza por lo que pudo doler. «Te dejé ahí, con
        la cara cambiada, y seguí haciendo chistes. Perdona. Me puse nerviosa
        porque me gustó escucharte. Si tienes ganas de hablar, hoy te llamo yo».
      </p>
      <p>
        ¿Y si en realidad el audio te incomodó? Tampoco hace falta concederle un
        premio por el esfuerzo. «Esa frase me cortó el rollo. Prefiero que me
        preguntes antes de mandarme algo íntimo, sobre todo cuando estoy en el
        trabajo».
      </p>
      <h2>Si ya pasó otras veces</h2>
      <p>
        Una risa nerviosa y una costumbre de ridiculizar al otro merecen
        conversaciones distintas. Si cada vez que cuentas que algo te dolió
        recibes otro chiste a tu costa, puedes terminar la llamada y poner un
        límite. Nadie tiene que exponerse otra vez para probar que tiene sentido
        del humor.
      </p>
      <p>
        A la mañana siguiente él encuentra un mensaje. «¿Tienes diez minutos
        para hablar de ayer?». Hoy tiene una reunión. Contesta «Al salir te
        digo». Todavía no sabe si le apetece encender la cámara.
      </p>
      <blockquote>
        Para la próxima llamada, completen por turnos «Cuando me pongo nervioso
        o nerviosa por teléfono, a veces parezco…». ¿Qué señal les ayudaría a
        entenderse?
      </blockquote>
      <ShareBar
        title={title}
        path={path}
        heading="Comparte las dos versiones"
      />
    </article>
  );
}

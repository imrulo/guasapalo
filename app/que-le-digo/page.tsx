import { Phrases } from "@/components/Phrases";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({
  title: "¿Qué le digo?",
  description: "Frases para dos, desde el primer café hasta el último audio.",
  path: "/que-le-digo",
  art: "parejas",
});
export default function Page() {
  return (
    <div className="mag wrap story">
      <p className="rubric">Para cuando te faltan palabras</p>
      <h1>¿Qué le digo?</h1>
      <p>
        Escoge una idea y cámbiale un detalle que solo ustedes dos entiendan.
      </p>
      <Phrases />
    </div>
  );
}

import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { fullFaq } from "@/lib/faq";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta({
  title: "Preguntas frecuentes",
  description:
    "Cómo usar los planes para dos, participar en el buzón y colaborar con Guasapalo.",
  path: "/faq",
});
export default function FAQ() {
  return (
    <div className="wrap mag story">
      <h1>Preguntas frecuentes</h1>
      <FaqList items={fullFaq} />
      <div className="actions">
        <Link className="pill" href="/buzon">
          Abrir el buzón →
        </Link>
        <Link href="/#cita">Esta noche →</Link>
      </div>
    </div>
  );
}

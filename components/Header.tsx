import { ForYou } from "./ForYou";
import Link from "next/link";
export function Header() {
  return (
    <header className="mast wrap">
      <Link className="brand" href="/">
        Guasapalo<span>✳</span>
      </Link>
      <nav aria-label="Principal">
        <ForYou />
        <Link href="/que-le-digo">¿Qué le digo?</Link>
        <Link href="/guias">Historias</Link>
        <Link href="/buzon">Buzón</Link>
        <Link className="pill" href="/#cita">
          Esta noche ↗
        </Link>
      </nav>
    </header>
  );
}

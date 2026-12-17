import Link from "next/link";
export function Header() {
  return (
    <header className="mast wrap">
      <Link className="brand" href="/">
        Guasapalo<span>✳</span>
      </Link>
      <nav aria-label="Principal">
        <Link href="/guias">Historias</Link>
        <Link href="/#debate">Debate</Link>
        <Link href="/buzon">Buzón</Link>
        <Link className="pill" href="/#cita">
          Esta noche ↗
        </Link>
      </nav>
    </header>
  );
}

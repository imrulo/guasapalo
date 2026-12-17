import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap mag story">
      <p className="rubric">404 · Sin cobertura</p>
      <h1>Esta página se nos perdió.</h1>
      <Link className="pill" href="/guias">
        Volver a las historias →
      </Link>
    </div>
  );
}

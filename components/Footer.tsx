import Link from "next/link";
export function Footer() {
  return (
    <footer className="wrap mast">
      <p>
        Guasapalo · Por{" "}
        <a className="ink" href="https://rulo.digital/">
          rulo.digital
        </a>{" "}
        · +18
      </p>
      <nav aria-label="Información">
        {["faq", "aviso", "privacidad", "cookies"].map((x) => (
          <Link className="capitalize" href={"/" + x} key={x}>
            {x}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

"use client";
import { useState } from "react";
import { moments, recipients, tones } from "@/lib/phrases";
const openings = [
  [
    "Para cuando estés despierto, guapo…",
    "Para cuando estés despierta, guapa…",
  ],
  ["¿Sigues por ahí, guapo?", "¿Sigues por ahí, guapa?"],
  ["Me dejaste sin palabras, hombre.", "Me dejaste sin palabras, mujer."],
  ["¿Estás libre esta noche, guapo?", "¿Estás libre esta noche, guapa?"],
  ["Duerme rico, guapo.", "Duerme rico, guapa."],
];
export function Phrases() {
  const [to, pick] = useState(2),
    [moment, choose] = useState(0),
    [tone, tune] = useState(0),
    [option, swap] = useState(0);
  const [status, report] = useState("");
  const current = moments[moment];
  const base = current.lines[tone][option];
  const text = to === 2 ? base : openings[moment][to] + " " + base;
  function select(set: (v: number) => void, value: number) {
    set(value);
    swap(0);
    report("");
  }
  return (
    <div className="picker">
      <fieldset>
        <legend>¿A quién quieres escribirle?</legend>
        {recipients.map((name, i) => (
          <button
            key={name}
            aria-pressed={to === i}
            onClick={() => select(pick, i)}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <label>
        ¿Qué está pasando?
        <select
          value={moment}
          onChange={(e) => select(choose, Number(e.target.value))}
        >
          {moments.map((m, i) => (
            <option key={m.title} value={i}>
              {m.title}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>Elige el tono</legend>
        {tones.map((name, i) => (
          <button
            key={name}
            aria-pressed={tone === i}
            onClick={() => select(tune, i)}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <div aria-live="polite">
        <blockquote>{text}</blockquote>
        <p>
          {tone > 2 ? "Úsala si ya están jugando los dos. " : ""}
          {current.tip}
        </p>
      </div>
      <div className="actions">
        <button
          className="pill"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              report("Frase copiada");
            } catch {
              report("Selecciona la frase para copiarla manualmente.");
            }
          }}
        >
          Copiar frase
        </button>
        <button
          onClick={() => {
            swap(1 - option);
            report("");
          }}
        >
          Otra frase ↻
        </button>
        <a
          className="ink"
          target="_blank"
          rel="noopener noreferrer"
          href={"https://wa.me/?text=" + encodeURIComponent(text)}
        >
          WhatsApp ↗
        </a>
      </div>
      <p role="status">{status}</p>
    </div>
  );
}

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Política de noviembre para este sitio de la rama 16. No es un escáner de diciembre.
export function checkNext(lock, installed) {
  const packages = lock.packages;
  const root = packages?.["node_modules/next"];
  if (!root || installed.name !== "next" || installed.version !== root.version) {
    throw new Error("Next instalado no coincide con la resolución raíz del package-lock.");
  }

  const found = [];
  for (const [path, entry] of Object.entries(packages)) {
    if (!/(?:^|\/)node_modules\/next$/.test(path) && entry.name !== "next") continue;
    const match = /^16\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(entry.version);
    if ((entry.name && entry.name !== "next") || !match ||
        +match[1] < 4 || (+match[1] === 4 && +match[2] < 5)) {
      throw new Error(`${path}: ${entry.version}; se exige Next 16 estable >=16.4.5.`);
    }
    found.push(`${path}: ${entry.version}`);
  }
  return found;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const json = (file) => JSON.parse(readFileSync(resolve(file), "utf8"));
  const copies = checkNext(json("package-lock.json"), json("node_modules/next/package.json"));
  console.log(copies.join("\n"));
}

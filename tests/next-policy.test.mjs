import assert from "node:assert/strict";
import test from "node:test";
import { checkNext } from "../scripts/check-next.mjs";

const root = "node_modules/next";
const fixture = (version) => ({
  packages: { "": { dependencies: { next: "^16.4.5" } }, [root]: { version } },
});
const installed = (version) => ({ name: "next", version });

test("admite el mínimo, el parche elegido y versiones estables 16 posteriores", () => {
  for (const version of ["16.4.5", "16.4.6", "16.4.10", "16.10.0"]) {
    assert.deepEqual(checkNext(fixture(version), installed(version)), [`${root}: ${version}`]);
  }
});

test("rechaza vulnerables, prereleases y versiones ajenas al canal estable 16", () => {
  for (const version of ["16.3.3", "16.4.4", "16.5.0-canary.2", "17.0.0", "latest", undefined]) {
    assert.throws(() => checkNext(fixture(version), installed(version)), /estable/);
  }
});

test("rechaza una copia vulnerable transitiva o con alias aunque la raíz sea segura", () => {
  const lock = fixture("16.4.6");
  for (const [path, entry] of [
    ["node_modules/demo/node_modules/next", { version: "16.4.4" }],
    ["node_modules/alias", { name: "next", version: "16.4.4" }],
  ]) {
    assert.throws(() => checkNext({ packages: { ...lock.packages, [path]: entry } },
      installed("16.4.6")), /estable/);
  }
});

test("falla sin resolución raíz o si discrepa la instalación", () => {
  assert.throws(() => checkNext({ packages: {} }, installed("16.4.6")), /raíz/);
  assert.throws(() => checkNext(fixture("16.4.6"), installed("16.4.5")), /raíz/);
});

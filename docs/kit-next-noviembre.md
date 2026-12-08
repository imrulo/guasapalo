# Kit de validación · Next 16 · noviembre 2026

Alcance: correcciones de Next de noviembre. El mínimo de la rama 16 es **16.4.5 estable**; el lock fija **16.4.6** ([release](https://github.com/vercel/next.js/releases/tag/v16.4.6)). El control no certifica otros paquetes, otros majors ni los avisos de diciembre.

## Reproducir

Desde la raíz, usar Node 24 (como Vercel), npm y el `package-lock.json` versionado:

```sh
npm ci
npm run check:next
npm ls next eslint-config-next react react-dom
npm run lint
npm run typecheck
npm test
npm run build
npx --no-install playwright install --with-deps chromium
npm run smoke
```

`check:next` compara el Next instalado con el lock y comprueba también resoluciones anidadas y alias npm. Sale con código distinto de cero ante una regresión. Las pruebas incluyen 16.3.3, el límite 16.4.4/16.4.5 y una versión canary. El workflow ejecuta el control en push y PR; `npm run build` también lo ejecuta antes de compilar, incluso en Vercel sin un runner de GitHub. Para reutilizarlo en otro sitio npm/Next 16, llevar el script y sus pruebas, y mantener el smoke propio del sitio.

El smoke arranca `next start` sobre el build, recorre inicio → Sesión en escritorio y móvil, verifica número y textos de los CTA y simula el destino de WhatsApp **antes de que salga la petición**. No requiere cuenta ni envía mensajes. Para comprobar el mismo flujo en una preview ya construida:

```sh
SMOKE_BASE_URL=https://URL-INMUTABLE-DE-PREVIEW npm run smoke
```

Si la preview está protegida, usar además `SMOKE_STORAGE_STATE` con la ruta a un estado Playwright autenticado, guardado **fuera del repo**. No desactivar la protección. Si cambia la interfaz o los metadatos, adjuntar también capturas y Lighthouse de las rutas afectadas.

## Evidencia de entrega y reversión

1. Registrar dominio → deployment de producción → SHA de Git → versión del log de build. Para esta intervención la base es `guasapalo.com` → `www.guasapalo.com`, `dpl_GtbzinKSa7nezwCpUWAfdPUKKgxc`, `e7d38d6a381544b275e59f43f8c05682d05e7a1c`, Next 16.3.3.
2. Registrar rama, SHA candidato, URL inmutable y alias de preview, versión detectada por Vercel, resultado de CI y de ambos smokes. Una URL de rama por sí sola no identifica qué commit se verificó.
3. Mientras el piloto esté pendiente, dejar el dominio en el deployment anterior. Si la preview falla, corregir la rama o descartar la preview: no hay nada que revertir en producción. Si más adelante se autoriza el cambio y hay regresión, el deployment anterior es el punto de rollback; volver a comprobar ambos alias y el flujo. No tratar esa reversión como una corrección de seguridad.

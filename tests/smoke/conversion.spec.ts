import { expect, test } from "@playwright/test";

test("inicio → sesión → CTA de WhatsApp (interceptado)", async ({ baseURL, page, context }) => {
  const origin = new URL(baseURL!).origin;
  const handoffs: string[] = [];
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.origin === "https://wa.me") {
      handoffs.push(url.href);
      return route.fulfill({ contentType: "text/plain", body: "Destino simulado" });
    }
    return route.abort();
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("¿Qué es guasapalo?");
  const homeCta = page.getByRole("main").getByRole("link", { name: "Escribir GUASA", exact: true }).first();
  await expect(homeCta).toBeVisible();
  const home = new URL((await homeCta.getAttribute("href"))!);
  expect(home.origin).toBe("https://wa.me");
  expect(home.pathname).toMatch(/^\/[1-9]\d{6,14}$/);
  expect(home.searchParams.get("text")).toBe("GUASA. Vi guasapalo.com. Relación a distancia. Quiero la sesión.");

  await page.getByRole("navigation", { name: "Principal", exact: true })
    .getByRole("link", { name: "Sesión", exact: true }).click();
  await expect(page).toHaveURL(new URL("/sesion", origin).href);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("45 minutos");
  const cta = page.getByRole("link", { name: "Quiero la sesión · 69 USD", exact: true });
  const [popup] = await Promise.all([page.waitForEvent("popup"), cta.click()]);
  await expect(popup.getByText("Destino simulado")).toBeVisible();
  const session = new URL(popup.url());
  expect(session.origin).toBe(home.origin);
  expect(session.pathname).toBe(home.pathname);
  expect(session.searchParams.get("text")).toBe("GUASA. Vi /sesion. Quiero agendar la sesión de 45 min.");
  expect(handoffs).toEqual([session.href]);
});

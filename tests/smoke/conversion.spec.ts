import { expect, test } from "@playwright/test";

test("inicio → buzón → CTA de WhatsApp (interceptado)", async ({
  baseURL,
  page,
  context,
}) => {
  const origin = new URL(baseURL!).origin;
  const handoffs: string[] = [];
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.origin === "https://wa.me") {
      handoffs.push(url.href);
      return route.fulfill({
        contentType: "text/plain",
        body: "Destino simulado",
      });
    }
    return route.abort();
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Lejos de tus manos. Cerca de tus ganas.",
  );
  await page
    .getByRole("navigation", { name: "Principal" })
    .getByRole("link", { name: "Buzón" })
    .click();
  await expect(page).toHaveURL(origin + "/buzon");
  await expect(page.getByText(/veremos tu número/)).toBeVisible();
  for (const [name, word] of [
    ["Mandar mi pregunta", "pregunta incómoda"],
    ["Proponer una colaboración", "colaboración"],
  ]) {
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: new RegExp(name) }).click(),
    ]);
    await expect(popup.getByText("Destino simulado")).toBeVisible();
    const target = new URL(popup.url());
    expect(target.origin).toBe("https://wa.me");
    expect(target.pathname).toBe(
      "/" +
        (process.env.NEXT_PUBLIC_GUASAPALO_WHATSAPP?.replace(/\D/g, "") ||
          "381631446514"),
    );
    expect(target.searchParams.get("text")).toContain(word);
    await popup.close();
  }
  expect(handoffs).toHaveLength(2);
  await page.goto("/sesion");
  await expect(page).toHaveURL(origin + "/buzon");
});

test("una cita nueva actualiza la invitación sin enviarla", async ({
  page,
}) => {
  await page.goto("/#cita");
  const invite = page.getByRole("link", { name: /Invitar por WhatsApp/ });
  const seen = new Set();
  for (let n = 0; n < 5; n++) {
    const heading = await page.locator("#cita h3").innerText();
    const url = new URL((await invite.getAttribute("href"))!);
    expect(url.pathname).toBe("/");
    expect(url.searchParams.get("text")).toContain(heading);
    seen.add(heading);
    await page.getByRole("button", { name: /Otro plan/ }).click();
  }
  expect(seen.size).toBe(5);
});

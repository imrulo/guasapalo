import { test, expect } from "@playwright/test";
test("acceso directo a las tres perspectivas y sus consejos", async ({
  page,
}) => {
  for (const section of ["mujeres", "hombres", "parejas"]) {
    await page.goto("/");
    await page.locator('.doors a[href="/' + section + '"]').click();
    await expect(page).toHaveURL(new RegExp("/" + section + "$"));
    await page.locator(".tip summary").first().click();
    await expect(page.locator(".tip p").first()).toBeVisible();
  }
});
test("la frase compartida respeta la selección y deja libre el destinatario", async ({
  page,
}) => {
  await page.goto("/que-le-digo");
  await page.getByRole("button", { name: "A él", exact: true }).click();
  await page.getByRole("combobox").selectOption("3");
  await page.getByRole("button", { name: "Juguetón" }).click();
  const phrase = page.locator("blockquote");
  const first = await phrase.innerText();
  await page.getByRole("button", { name: /Otra frase/ }).click();
  await expect(phrase).not.toHaveText(first);
  const link = new URL((await page.locator(".picker a").getAttribute("href"))!);
  expect(link.pathname).toBe("/");
  expect(link.searchParams.get("text")).toBe(await phrase.innerText());
});

test("las once historias conservan su ejercicio y su pregunta", async ({
  page,
}) => {
  await page.goto("/guias");
  const links = await page
    .locator("section a.entry")
    .evaluateAll((items) => items.map((a) => a.getAttribute("href")!));
  expect(new Set(links).size).toBe(11);
  expect(links).toContain("/guias/cuando-todo-queda-en-bien");
  for (const path of links) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("article blockquote")).toContainText("¿");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByText("Ir al ejercicio ↓").click();
    await expect(page.locator("#practica")).toBeInViewport();
    await expect(page.locator("#practica a")).toHaveAttribute(
      "href",
      "/que-le-digo",
    );
  }
});

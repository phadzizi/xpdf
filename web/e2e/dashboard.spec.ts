import { expect, test } from "@playwright/test";

test("dashboard renders available tools", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /pdf tools dashboard/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /merge pdfs planned/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /pdf metadata planned/i })).toBeVisible();
});

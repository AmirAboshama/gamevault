import { expect, test } from "@playwright/test";

// Assumes the DB has been seeded (`npm run seed`) so the mmorpg category has
// at least one game. Navigates via the UI rather than a hardcoded slug since
// the catalog is now sourced live from the Free-to-Play Games Database API.
test("register, log in, post a review, edit it, then delete it", async ({ page }) => {
  const unique = Date.now();
  const email = `e2e-${unique}@example.com`;
  const password = "TestPassword123!";

  await page.goto("/register");
  await page.getByLabel("Name").fill("E2E Tester");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await page.getByRole("button", { name: /create account/i }).click();
  await expect(page).toHaveURL("/profile");
  await expect(page.getByText(email)).toBeVisible();

  await page.getByRole("button", { name: /log out/i }).click();
  await expect(page).toHaveURL("/");

  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: /log in/i }).click();
  await expect(page).toHaveURL("/profile");

  await page.goto("/");
  await page.locator('a[href^="/games/"]').first().click();
  await expect(page.locator("h1")).toBeVisible();

  await page.getByRole("radio", { name: "4 stars" }).click();
  await page.getByLabel("Title").fill("Great game");
  await page.getByLabel("Review").fill("Really enjoyed the guild warfare mechanics.");
  await page.getByRole("button", { name: /post review/i }).click();
  await expect(page.getByText("Great game", { exact: true })).toBeVisible();
  await expect(page.getByText("Your review")).toBeVisible();

  await page.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Title").fill("Great game, updated");
  await page.getByRole("button", { name: /save changes/i }).click();
  await expect(page.getByText("Great game, updated")).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByText("Great game, updated")).toHaveCount(0);
});

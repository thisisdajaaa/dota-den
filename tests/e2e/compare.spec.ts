import { expect, test } from "@playwright/test";

test("how you compare: your heroes against players at your rank", async ({ page }) => {
  await page.goto("/api/v1/auth/steam/login");
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText("Showing 12 of your 12 matches").first()).toBeVisible({
    timeout: 20_000,
  });
  await page.goto("/heroes");
  // Every deeper look at your game is one card, each saying what it shows.
  const tools = page.getByRole("navigation", { name: "Dig into your game" });
  await expect(tools.getByRole("link")).toHaveCount(8);
  await expect(tools.getByRole("link", { name: /Your laning/ })).toContainText(
    "Last hits, denies and gold at 10:00",
  );
  await expect(tools.getByRole("link", { name: /Your splits/ })).toContainText("Plus");
  await tools.getByRole("link", { name: "How you compare" }).click();
  await expect(page).toHaveURL(/\/heroes\/compare$/);
  await expect(page.getByRole("heading", { level: 1, name: "How you compare" })).toBeVisible();

  // The fixture player is Immortal: compared with Divine–Immortal, at the same game length.
  const heroes = page.getByRole("region", { name: "Against Divine–Immortal players" });
  await expect(heroes.getByRole("link", { name: /Anti-Mage/ })).toBeVisible();
  await expect(heroes).toContainText("Deaths");
  await expect(heroes).toContainText(/[+-]\d+%/);
  await expect(
    page.getByRole("region", { name: "Your biggest gap and your biggest edge" }),
  ).toBeVisible();
  await expect(page.getByText(/against the averages of the latest full week/)).toBeVisible();

  // The top bracket has no rank above: no choice is offered, and ?vs=next shows the same.
  await expect(page.getByText(/You're in the top bracket/)).toBeVisible();
  await expect(page.getByRole("link", { name: "The rank above" })).toHaveCount(0);
  await page.goto("/heroes/compare?vs=next");
  await expect(page.getByRole("region", { name: "Against Divine–Immortal players" })).toBeVisible();
  await expect(page.getByRole("link", { name: "The rank above" })).toHaveCount(0);
});

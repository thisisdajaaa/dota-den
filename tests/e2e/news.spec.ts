import { expect, test } from "@playwright/test";

test("Dota news lists Valve's announcements with links to Steam", async ({ page }) => {
  await page.goto("/news");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dota news");
  const posts = page.getByRole("main").getByRole("listitem");
  await expect(posts).toHaveCount(2);
  const first = posts.first();
  await expect(first.getByRole("heading", { level: 2 })).toHaveText("Fixture Winter Update");
  await expect(first).toContainText(
    "The Winter Update is here & brings new heroes. New map New items",
  );
  await expect(
    first.getByRole("link", { name: "Read “Fixture Winter Update” on Steam" }),
  ).toHaveAttribute("href", "https://store.steampowered.com/news/app/570/view/5001");
  await expect(posts.nth(1)).toContainText("Gameplay Patch 7.99 is now live.");
  await expect(page.getByRole("link", { name: "News" }).first()).toBeVisible();
});

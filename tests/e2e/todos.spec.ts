import { expect, test } from "@playwright/test";

test("a user can create, complete, reopen, and delete a todo", async ({
  page,
}) => {
  const title = `Playwright todo ${Date.now()}`;

  await page.goto("/en");
  await page.getByRole("textbox", { name: "Todo title" }).fill(title);
  await page.getByRole("button", { name: "Add todo" }).click();

  const item = page.getByRole("listitem").filter({ hasText: title });
  await expect(item).toBeVisible();

  await item.getByRole("button", { name: `Mark ${title} complete` }).click();
  await expect(
    item.getByRole("button", { name: `Reopen ${title}` }),
  ).toBeVisible();

  await item.getByRole("button", { name: `Delete ${title}` }).click();
  await expect(item).toHaveCount(0);
});

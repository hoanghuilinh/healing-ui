import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Content label: số đo Figma, Switch có tên, nút gỡ", async ({ page }) => {
  await page.goto("/docs/components/content-label")
  await ready(page)
  const blocks = page.locator("section[aria-labelledby=size-container] [data-slot=content-label]")
  const h = async (i: number) => Math.round((await blocks.nth(i).boundingBox())!.height)
  expect([await h(0), await h(1), await h(2), await h(3)]).toEqual([40, 72, 48, 80])

  const sw = page.getByRole("switch", { name: "Trang công khai" })
  await expect(sw).not.toBeChecked()
  await sw.click()
  await expect(sw).toBeChecked()

  await page.getByRole("button", { name: "Remove Dropbox" }).click()
  await expect(page.getByRole("button", { name: "Remove Dropbox" })).toHaveCount(0)
  await expect(page.getByText("Google Drive", { exact: true })).toBeVisible()
})

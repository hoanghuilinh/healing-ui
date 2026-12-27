import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("FAB: số đo Figma, tên đọc", async ({ page }) => {
  await page.goto("/docs/components/fab")
  await ready(page)
  const brand = page.getByRole("group", { name: "Kind brand" })
  const box = async (name: string) => (await brand.getByRole("button", { name, exact: true }).boundingBox())!
  const sm = await box("Thêm (brand sm)")
  const md = await box("Thêm (brand md)")
  const lg = await box("Thêm (brand lg)")
  expect([sm.width, sm.height, md.width, md.height, lg.width, lg.height]).toEqual([40, 40, 56, 56, 96, 96])
  const ext = brand.getByRole("button", { name: "Label" })
  await expect(ext).toHaveCount(3)
  expect((await ext.nth(1).boundingBox())!.height).toBe(56)
  expect(await ext.nth(2).evaluate((el) => getComputedStyle(el).borderRadius)).toBe("28px")
  const icon = page.locator("section[aria-labelledby=variants] [data-slot=fab] svg").first()
  await expect(icon).toHaveAttribute("aria-hidden", "true")
  await expect(page.locator("section[aria-labelledby=disabled]").getByRole("button", { name: "Thêm" })).toBeDisabled()
})

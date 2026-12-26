import { expect, test } from "@playwright/test"

import { safariFocus } from "./safari-focus"

test("Search bar: số đo Figma, Cancel, mũi tên, nút xoá", async ({ page }) => {
  await page.goto("/docs/components/search-bar")
  await page.waitForLoadState("networkidle")
  const ios = page.getByRole("search", { name: "Tìm trái cây (ios)" })
  const field = ios.locator("[data-slot=search-bar-field]")
  expect((await field.boundingBox())!.height).toBe(36)
  expect(await field.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("10px")
  await expect(ios.getByRole("button", { name: "Voice input" })).toBeVisible()
  const box = ios.getByRole("searchbox", { name: "Search" })
  await box.fill("an")
  await expect(ios.getByRole("button", { name: "Cancel" })).toBeVisible()
  await expect(page.locator("section[aria-labelledby=ios] li")).toHaveText(["Banana", "Durian", "Mango", "Orange"])
  await ios.getByRole("button", { name: "Clear search" }).click()
  await expect(box).toHaveValue("")
  await expect(box).toBeFocused()
  await box.fill("x")
  await ios.getByRole("button", { name: "Cancel" }).click()
  await expect(box).toHaveValue("")
  await expect(ios.getByRole("button", { name: "Cancel" })).toHaveCount(0)

  const android = page.getByRole("search", { name: "Tìm trái cây (android)" })
  expect((await android.locator("[data-slot=search-bar-field]").boundingBox())!.height).toBe(56)
  await android.getByRole("searchbox").click()
  await android.getByRole("button", { name: "Back" }).click()
  await expect(android.getByRole("button", { name: "Back" })).toHaveCount(0)
})

test("Search bar: Cancel bằng bàn phím thì focus ở lại khung tìm kiếm, Tab vào lại ô", async ({ page }) => {
  await page.goto("/docs/components/search-bar")
  await page.waitForLoadState("networkidle")
  for (const [platform, name] of [
    ["ios", "Cancel"],
    ["android", "Back"],
  ] as const) {
    const bar = page.getByRole("search", { name: `Tìm trái cây (${platform})` })
    const box = bar.getByRole("searchbox", { name: "Search" })
    await box.fill("an")
    const close = bar.getByRole("button", { name, exact: true })
    await page.keyboard.press("Tab")
    await close.focus()
    await page.keyboard.press("Enter")
    await expect(close).toHaveCount(0)
    await expect(box).toHaveValue("")
    await expect(bar).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(box).toBeFocused()
  }
})

test("Search bar: trên Safari, chạm Cancel vẫn xoá chữ và đóng thanh", async ({ page }) => {
  await safariFocus(page)
  await page.goto("/docs/components/search-bar")
  await page.waitForLoadState("networkidle")
  for (const [platform, name] of [
    ["ios", "Cancel"],
    ["android", "Back"],
  ] as const) {
    const bar = page.getByRole("search", { name: `Tìm trái cây (${platform})` })
    const box = bar.getByRole("searchbox", { name: "Search" })
    await box.fill("an")
    await bar.getByRole("button", { name, exact: true }).click()
    await expect(bar.getByRole("button", { name, exact: true })).toHaveCount(0)
    await expect(box).toHaveValue("")
  }
})

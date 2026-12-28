import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Social button: số đo Figma, tên đọc, nhóm", async ({ page }) => {
  await page.goto("/docs/components/social-button")
  await ready(page)
  const sizes = page.locator("section[aria-labelledby=sizes]")
  const md = (await sizes.getByRole("button", { name: "Sign in with Google" }).first().boundingBox())!
  expect(md.height).toBe(40)
  const icon = (await sizes.getByRole("button", { name: "Sign in with Facebook" }).first().boundingBox())!
  expect([icon.width, icon.height]).toEqual([40, 40])
  await expect(sizes.getByRole("button", { name: "Sign in with Apple" })).toBeDisabled()

  const groups = page.locator("section[aria-labelledby=sign-in]")
  await expect(groups.getByRole("group", { name: "Sign in options" })).toBeVisible()
  const row = groups.getByRole("group", { name: "Đăng nhập bằng" })
  const a = (await row.getByRole("button").nth(0).boundingBox())!
  const b = (await row.getByRole("button").nth(1).boundingBox())!
  expect(Math.round(b.x - a.x - a.width)).toBe(12)
  expect(Math.round(a.width)).toBe(71)

  const fb = page.getByRole("group", { name: "Theme brand" }).getByRole("button", { name: "Sign in with Facebook" })
  expect(await fb.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(8, 102, 255)")
})

import { expect, test } from "@playwright/test"

// Tactile button, Tactile icon button: số đo theo Figma (trang so /review/tactile-button).
test("tactile Stable: icon mờ 60% như Figma, spinner khi loading không mờ", async ({ page }) => {
  await page.goto("/review/tactile-button")
  await page.waitForLoadState("networkidle")
  const op = (sel: string) =>
    page.evaluate((s) => [...document.querySelectorAll(s)].map((el) => getComputedStyle(el).opacity), sel)
  expect(new Set(await op("#default [data-slot=button-icon]"))).toEqual(new Set(["0.6"]))
  expect(new Set(await op("#loading [data-slot=button-icon]"))).toEqual(new Set(["1"]))
  await page.goto("/review/tactile-icon-button")
  await page.waitForLoadState("networkidle")
  expect(new Set(await op("#default [data-slot=button-icon]"))).toEqual(new Set(["0.6"]))
})

test("button render là thẻ có href: link thật, không gắn thuộc tính của thẻ button", async ({ page }) => {
  await page.goto("/docs/components/button")
  await page.waitForLoadState("networkidle")
  const section = page.locator('section[aria-labelledby="link"]')
  const link = section.getByRole("link", { name: "Xem các hierarchy" })
  await expect(link).toHaveAttribute("href", "#hierarchy")
  await expect(link).toHaveAttribute("data-slot", "button")
  for (const name of ["type", "role", "tabindex", "disabled"]) await expect(link).not.toHaveAttribute(name)
  // Cùng khung với Button: cao 40, chữ và icon trong slot có sẵn.
  expect(Math.round((await link.boundingBox())!.height)).toBe(40)
  await expect(link.locator("[data-slot=button-icon] svg")).toHaveCount(1)
  await link.focus()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#hierarchy$/)
})

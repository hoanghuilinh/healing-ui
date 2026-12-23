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

test("button hẹp hơn chữ: chữ có dấu ba chấm, icon và chữ không lòi ra ngoài nút", async ({ page }) => {
  await page.goto("/docs/components/button")
  await page.waitForLoadState("networkidle")
  const button = page.locator('section[aria-labelledby="hierarchy"]').getByRole("button", { name: "New project" }).first()
  const label = button.locator("> span:not([data-slot])")
  const measure = () =>
    label.evaluate((el) => {
      const frame = el.parentElement!.getBoundingClientRect()
      const icon = el.parentElement!.querySelector("[data-slot=button-icon]")!.getBoundingClientRect()
      return {
        cut: el.scrollWidth > el.clientWidth,
        dots: getComputedStyle(el).textOverflow,
        icon: icon.left >= frame.left && icon.width === 20,
        label: el.getBoundingClientRect().right <= frame.right,
      }
    })
  expect(await measure()).toEqual({ cut: false, dots: "ellipsis", icon: true, label: true })
  await button.evaluate((el) => (el.style.width = "96px"))
  expect(await measure()).toEqual({ cut: true, dots: "ellipsis", icon: true, label: true })
  await expect(button).toHaveAccessibleName("New project")
})

// Mode bo tròn (Figma 4.2 Radius, Ultra rounded): mọi loại nút cùng đổi, không riêng Button; ô trong nhóm liền giữ góc của khung.
for (const [slug, slot] of [
  ["button", "button"],
  ["icon-button", "icon-button"],
  ["close-button", "close-button"],
  ["social-button", "social-button"],
  ["toggle", "toggle"],
  ["pagination", "pagination-link"],
  ["time-slot", "time-slot"],
]) {
  test(`mode ultra-rounded: ${slug} thành viên thuốc`, async ({ page }) => {
    await page.goto(`/docs/components/${slug}`)
    await page.waitForLoadState("networkidle")
    const squares = () =>
      page.locator(`main [data-slot="${slot}"]`).evaluateAll((els) => {
        const own = els.filter((el) => !el.closest('[data-slot="button-group"], [data-variant="group"]'))
        const square = own.filter((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) < 999)
        return { total: own.length, square: square.length }
      })
    const before = await squares()
    expect(before.square).toBeGreaterThan(0)
    await page.evaluate(() => (document.documentElement.dataset.radius = "ultra-rounded"))
    expect(await squares()).toEqual({ total: before.total, square: 0 })
  })
}

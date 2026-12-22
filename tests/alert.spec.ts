import { expect, test } from "@playwright/test"

// Alert (docs/mapping/alert.md): role theo intent, bố cục floating theo Figma (padding 16, cách 12, bo 12, Featured icon 40),
// lighter icon 20; nút X ẩn Alert; dưới 768 px icon và nút X cùng hàng, chữ xuống dưới.

const PAGE = "/docs/components/alert"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("alert: role theo intent, đo floating stroke và lighter", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const alerts = section(page, "intent").locator("[data-slot=alert]")
  await expect(alerts).toHaveCount(5)
  expect(await alerts.evaluateAll((els) => els.map((e) => e.getAttribute("role")))).toEqual([
    "status",
    "status",
    "alert",
    "alert",
    "status",
  ])
  const m = await alerts.first().evaluate((e) => {
    const s = getComputedStyle(e)
    const icon = e.querySelector("[data-slot=featured-icon]") as HTMLElement
    const text = e.querySelector("[data-slot=alert-content]") as HTMLElement
    return {
      // Figma vẽ viền phía trong: mép tới nội dung (viền + đệm) là 16.
      pad: parseFloat(s.paddingTop) + parseFloat(s.borderTopWidth),
      radius: s.borderTopLeftRadius,
      icon: icon.offsetWidth,
      gap: Math.round(text.getBoundingClientRect().left - icon.getBoundingClientRect().right),
    }
  })
  expect(m).toEqual({ pad: 16, radius: "12px", icon: 40, gap: 12 })
  const lighterIcon = await section(page, "lighter").locator("[data-slot=alert] svg").first().boundingBox()
  expect(Math.round(lighterIcon!.width)).toBe(20)
})

test("alert: nút X đóng; dưới 768 px icon và nút X cùng hàng", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const alert = section(page, "actions").locator("[data-slot=alert]")
  const icon = await alert.locator("[data-slot=featured-icon]").boundingBox()
  const close = await alert.getByRole("button", { name: "Close alert" }).boundingBox()
  const title = await alert.locator("[data-slot=alert-title]").boundingBox()
  expect(Math.abs(icon!.y - close!.y)).toBeLessThan(4)
  expect(title!.y).toBeGreaterThan(icon!.y + icon!.height)
  await alert.getByRole("button", { name: "Close alert" }).click()
  await expect(alert).toHaveCount(0)
  await section(page, "actions").getByRole("button", { name: "Hiện lại" }).click()
  await expect(section(page, "actions").locator("[data-slot=alert]")).toBeVisible()
})

test("alert banner: cao 44, sm 32, nút X ẩn dải", async ({ page }) => {
  await page.goto("/docs/components/alert")
  await page.waitForLoadState("networkidle")
  const banners = page.locator("[data-layout=banner]")
  expect((await banners.first().boundingBox())!.height).toBe(44)
  expect((await page.locator("[data-layout=banner][data-size=sm]").boundingBox())!.height).toBe(32)
  const stroke = page.locator("[data-layout=banner][data-variant=stroke]")
  expect((await stroke.boundingBox())!.height).toBe(44)
  await page.getByRole("button", { name: "Đóng thông báo (filled)" }).click()
  await expect(page.locator("[data-layout=banner][data-variant=filled]")).toHaveCount(0)
})

test("system banner Stable: md cao 44, sm cao 32; neutral dùng icon sparkle khác icon information (Figma 13776:57442)", async ({ page }) => {
  await page.goto("/review/system-banner")
  await page.waitForLoadState("networkidle")
  const h = async (id: string) => (await page.locator(`#${id} [data-slot=alert]`).boundingBox())!.height
  expect(await h("md-filled")).toBe(44)
  expect(await h("sm-filled")).toBe(32)
  const svg = (id: string) => page.locator(`#${id} [data-slot=alert] > span[aria-hidden] svg`).innerHTML()
  expect(await svg("md-filled")).not.toBe(await svg("md-filled-information"))
})

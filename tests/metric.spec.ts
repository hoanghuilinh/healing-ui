import { expect, test } from "@playwright/test"

// Metric: cỡ chữ giá trị theo size, chữ ẩn của xu hướng, vị trí icon.
const PAGE = "/docs/components/metric"

test("metric: size, xu hướng đọc được, icon start", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const values = page.locator("[data-slot=metric][data-size] [data-slot=metric-value]")
  const fontSize = async (size: string) =>
    page.locator(`[data-slot=metric][data-size=${size}] [data-slot=metric-value]`).first().evaluate((el) => getComputedStyle(el).fontSize)
  expect(await fontSize("xs")).toBe("18px")
  expect(await fontSize("md")).toBe("24px")
  expect(await fontSize("xl")).toBe("36px")
  await expect(values.first()).toHaveText("105.700")
  await expect(page.locator("[data-slot=metric-trend][data-trend=negative]").first()).toContainText("Giảm")
  const start = page.locator("[data-slot=metric]").filter({ hasText: "Đơn hàng" }).first()
  const icon = await start.locator("[data-slot=featured-icon]").boundingBox()
  const label = await start.locator("[data-slot=metric-label]").boundingBox()
  expect(icon && label && icon.x + icon.width <= label.x).toBeTruthy()
  expect(icon?.width).toBe(48)
})

test("metric trend: số đo theo Figma (outline cao 24, viền trong, đệm 6 và 8)", async ({ page }) => {
  await page.goto("/review/metric-trend")
  await page.waitForLoadState("networkidle")
  const pill = page.locator("#outline [data-slot=metric-trend] > span").first()
  expect((await pill.boundingBox())!.height).toBe(24)
  const pad = await pill.evaluate((el) => [getComputedStyle(el).paddingLeft, getComputedStyle(el).paddingRight, getComputedStyle(el).borderTopWidth])
  expect(pad).toEqual(["6px", "8px", "0px"])
})

test("metric trend: giảm là tốt thì xanh nhưng vẫn mũi tên xuống, đọc Giảm", async ({ page }) => {
  await page.goto(PAGE)
  const trend = page.locator('section[aria-labelledby="direction"] [data-slot=metric-trend]')
  await expect(trend.nth(0)).toHaveAttribute("data-direction", "down")
  await expect(trend.nth(0)).toContainText("Giảm 2,1%")
  await expect(trend.nth(1)).toContainText("Tăng 18%")
  const colors = await trend.evaluateAll((all) => all.map((el) => getComputedStyle(el.firstElementChild!).color))
  const reference = page.locator('section[aria-labelledby="trend"] [data-slot=metric-trend]')
  const [good, bad] = await reference.evaluateAll((all) => all.slice(0, 2).map((el) => getComputedStyle(el.firstElementChild!).color))
  expect(colors).toEqual([good, bad])
})

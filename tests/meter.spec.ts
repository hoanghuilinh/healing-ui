import { expect, test } from "@playwright/test"

import { background, token } from "./colors"

// Hành vi Meter: role meter, aria-valuetext có tên vùng, khung theo size, nét theo size; thanh ngang (shape bar) đo theo
// set Progress của Figma. Số đo: docs/mapping/meter.md.
const PAGE = "/docs/components/meter"

test("meter: role, aria-valuetext có vùng, khung 202 / 266 / 332", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const zones = page.locator("section[aria-labelledby=zones]").getByRole("meter")
  await expect(zones).toHaveCount(3)
  await expect(zones.nth(0)).toHaveAttribute("aria-valuetext", /Poor$/)
  await expect(zones.nth(1)).toHaveAttribute("aria-valuetext", /Fair$/)
  await expect(zones.nth(2)).toHaveAttribute("aria-valuetext", "82%, Good")
  await expect(zones.nth(2)).toHaveAccessibleName("Health")
  const sizes = page.locator("section[aria-labelledby=size]").getByRole("meter")
  const w = await sizes.evaluateAll((els) => els.map((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height]))
  expect(w).toEqual([
    [202, 108],
    [266, 150],
    [332, 192],
  ])
  const sw = await sizes.evaluateAll((els) => els.map((e) => e.querySelector("path")?.getAttribute("stroke-width")))
  expect(sw).toEqual(["12", "16", "20"])
  const custom = page.locator("section[aria-labelledby=custom]").getByRole("meter").first()
  await expect(custom).toHaveAttribute("aria-valuetext", "720, Good")
  await expect(custom).toHaveAttribute("aria-valuemax", "850")
})

test("meter thanh ngang: rãnh 8 và 4, đoạn tô theo giá trị, vạch mục tiêu đúng chỗ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bars = page.locator("section[aria-labelledby=bar]").getByRole("meter")
  const measured = await bars.evaluateAll((els) =>
    els.map((el) => {
      const track = el.querySelector("[data-slot=meter-track]")!.getBoundingClientRect()
      const fill = el.querySelector("[data-slot=meter-indicator]")!.getBoundingClientRect()
      const target = el.querySelector("[data-slot=meter-target]")?.getBoundingClientRect()
      return {
        track: track.height,
        fill: Math.round(((fill.right - track.left) / track.width) * 100),
        target: target && [target.width, target.height, Math.round(((target.left + target.width / 2 - track.left) / track.width) * 100)],
      }
    })
  )
  expect(measured).toEqual([
    { track: 8, fill: 42, target: undefined },
    { track: 8, fill: 78, target: undefined },
    { track: 8, fill: 96, target: undefined },
    { track: 8, fill: 72, target: [2, 16, 85] },
    { track: 4, fill: 64, target: undefined },
  ])
})

test("meter thanh ngang: tên vùng bằng chữ, đọc kèm giá trị, màu theo vùng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const section = page.locator("section[aria-labelledby=bar]")
  for (const [name, text, zone, color] of [
    ["Photos and videos", "4.2 GB of 10 GB, Plenty left", "Plenty left", "--color-fg-success-primary"],
    ["Seats", "39 of 50, Running low", "Running low", "--color-fg-warning-primary"],
    ["API calls", "96%, Almost full", "Almost full", "--color-fg-error-primary"],
    ["Billable hours", "72%", undefined, "--color-chart-1"],
  ] as const) {
    const meter = section.getByRole("meter", { name, exact: true })
    await expect(meter).toHaveAttribute("aria-valuetext", text)
    await expect(meter.locator("[data-slot=meter-zone]")).toHaveText(zone ? [zone] : [])
    expect(await background(meter.locator("[data-slot=meter-indicator]"))).toBe(await token(page, color))
  }
  // labelPosition right: tên chỉ để đọc, số vẫn hiện.
  const cell = section.getByRole("meter", { name: "License use", exact: true })
  await expect(cell).toHaveAttribute("aria-valuetext", "64%")
  await expect(cell.locator("[data-slot=meter-value]")).toHaveText("64%")
  await expect(cell.locator("[data-slot=meter-value]")).toBeVisible()
  expect((await cell.locator("[data-slot=meter-label]").boundingBox())!.width).toBeLessThanOrEqual(1)
})

test("meter thanh ngang: chữ viết từ phải sang trái thì đầy từ bên phải, vạch mục tiêu lật theo", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = page.locator("section[aria-labelledby=bar]").getByRole("meter", { name: "Billable hours" })
  await bar.evaluate((el) => el.setAttribute("dir", "rtl"))
  const [track, fill, target] = await Promise.all(["track", "indicator", "target"].map((part) => bar.locator(`[data-slot=meter-${part}]`).boundingBox()))
  const right = track!.x + track!.width
  expect(Math.abs(fill!.x + fill!.width - right)).toBeLessThan(1)
  expect(Math.abs(right - (target!.x + target!.width / 2) - track!.width * 0.85)).toBeLessThan(1)
})

test("meter thanh ngang: tương phản cao vẫn thấy rãnh và màu vùng", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const meter = page.locator("section[aria-labelledby=bar]").getByRole("meter", { name: "API calls" })
  const track = meter.locator("[data-slot=meter-track]")
  await expect(track).toHaveCSS("outline-style", "solid")
  const fill = await background(meter.locator("[data-slot=meter-indicator]"))
  expect(fill).toBe(await token(page, "--color-chart-negative"))
  expect(fill).not.toBe(await background(track))
})

test("meter: vạch giá trị đủ cỡ, viền trắng phía ngoài (Figma)", async ({ page }) => {
  await page.goto("/review/meter")
  await page.waitForLoadState("networkidle")
  const marker = page.locator("#zones [data-size=md] svg rect").last()
  await expect(marker).toHaveAttribute("width", "4")
  await expect(marker).toHaveAttribute("height", "24")
  const paint = await marker.evaluate((el) => getComputedStyle(el).paintOrder)
  expect(paint).toContain("stroke")
})

test.describe("trước khi trang chạy JavaScript", () => {
  test.use({ javaScriptEnabled: false })

  test("meter: tên đọc có sẵn trong HTML từ máy chủ", async ({ page }) => {
    await page.goto(PAGE)
    const meters = await page.getByRole("meter").all()
    expect(meters.length).toBeGreaterThan(5)
    for (const meter of meters) await expect(meter).toHaveAccessibleName(/\S/)
  })
})

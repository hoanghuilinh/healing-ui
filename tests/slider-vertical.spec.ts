import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"

// Slider orientation="vertical" (docs/mapping/slider.md, mục "Thanh dọc"): giá trị tăng từ dưới lên.

const at = (page: Page, name: string) =>
  page.locator(`[data-case="${name}"] [data-slot=slider]`)

type Side = "left" | "right" | "top" | "bottom"
type Box = Record<Side | "width" | "height", number>
const box = (el: Locator) =>
  el.evaluate((e) => e.getBoundingClientRect().toJSON() as Box)
const middle = (b: Box) => ({
  x: (b.left + b.right) / 2,
  y: (b.top + b.bottom) / 2,
})
const part = (slider: Locator, name: string) =>
  slider.locator(`[data-slot=slider-${name}]`)
const value = (slider: Locator) =>
  slider.getByRole("slider").first().getAttribute("aria-valuenow").then(Number)

/** Chỗ núm đứng, tính từ đáy rãnh, theo phần trăm chiều cao. */
async function share(slider: Locator, index = 0) {
  const track = await box(part(slider, "track"))
  const thumb = middle(await box(part(slider, "thumb").nth(index)))
  expect(Math.abs(thumb.x - middle(track).x), "núm nằm giữa rãnh").toBeLessThan(
    0.6
  )
  return ((track.bottom - thumb.y) / track.height) * 100
}

test.beforeEach(async ({ page }) => {
  await page.goto("/review/slider-vertical")
  await hydrated(page)
})

test("rãnh đứng, cỡ như thanh ngang, núm ở đúng giá trị tính từ dưới lên", async ({
  page,
}) => {
  for (const [name, track, thumb, height, percent] of [
    ["sm", 4, 16, 160, 25],
    ["md", 8, 24, 160, 75],
    ["tall", 4, 16, 256, 50],
    ["disabled", 4, 16, 160, 40],
    ["field", 4, 16, 160, 60],
    ["sm rtl", 4, 16, 160, 25],
  ] as const) {
    const slider = at(page, name)
    const rail = await box(part(slider, "track"))
    expect([rail.width, rail.height], name).toEqual([track, height])
    // Cả thanh chỉ rộng bằng núm, kể cả trong Field rộng.
    expect((await box(slider)).width, name).toBe(thumb)
    expect((await box(part(slider, "thumb"))).width, name).toBe(thumb)
    expect(await share(slider), name).toBeCloseTo(percent, 0)
    const fill = await box(part(slider, "indicator"))
    expect(fill.width, name).toBe(track)
    expect(fill.bottom, name).toBeCloseTo(rail.bottom, 0)
    expect((fill.height / rail.height) * 100, name).toBeCloseTo(percent, 0)
  }
  const range = at(page, "range")
  expect(await share(range, 0)).toBeCloseTo(25, 0)
  expect(await share(range, 1)).toBeCloseTo(75, 0)
  const rail = await box(part(range, "track"))
  const fill = await box(part(range, "indicator"))
  expect((rail.bottom - fill.bottom) / rail.height).toBeCloseTo(0.25, 2)
  expect((rail.bottom - fill.top) / rail.height).toBeCloseTo(0.75, 2)
})

test("phím và tên: mũi tên lên là tăng, trình đọc biết là thanh dọc", async ({
  page,
}) => {
  const slider = at(page, "field").getByRole("slider", { name: "Brightness" })
  await expect(slider).toHaveAttribute("aria-orientation", "vertical")
  await expect(slider).toHaveAccessibleDescription("For this room only.")
  await slider.focus()
  for (const [key, now] of [
    ["ArrowUp", "61"],
    ["ArrowDown", "60"],
    ["PageUp", "70"],
    ["Home", "0"],
    ["End", "100"],
  ]) {
    await page.keyboard.press(key!)
    await expect(slider, key).toHaveAttribute("aria-valuenow", now!)
  }
})

test("bấm vào rãnh, kéo chuột: núm tới đúng chỗ con trỏ", async ({ page }) => {
  for (const name of ["sm", "bubble rtl"]) {
    const slider = at(page, name)
    await slider.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const rail = await box(part(slider, "track"))
    const x = middle(rail).x
    const y = (percent: number) => rail.bottom - (rail.height * percent) / 100
    await page.mouse.click(x, y(80))
    expect(await share(slider), name).toBeCloseTo(80, 0)
    await page.mouse.move(x, y(80))
    await page.mouse.down()
    await page.mouse.move(x, y(50), { steps: 4 })
    await page.mouse.move(x, y(30), { steps: 4 })
    await page.mouse.up()
    await expect.poll(() => share(slider), name).toBeCloseTo(30, 0)
  }
})

test("nhãn đứng cạnh núm, thanh chừa đủ chỗ cho số dài nhất", async ({
  page,
}) => {
  for (const [name, side, gap] of [
    ["text", "right", 8],
    ["text rtl", "left", 8],
    // Đầu nhỏ dài hơn đầu lớn (-1000 đến 0).
    ["text min", "right", 8],
    ["bubble", "left", 10],
    ["bubble rtl", "right", 10],
  ] as const) {
    const slider = at(page, name)
    const thumb = await box(part(slider, "thumb"))
    const label = await box(part(slider, "value"))
    expect(middle(label).y, name).toBeCloseTo(middle(thumb).y, 0)
    expect(
      side === "right" ? label.left - thumb.right : thumb.left - label.right,
      name
    ).toBeCloseTo(gap, 0)
    // Khung của thanh vừa khít núm và nhãn: phần tử đứng cạnh không bị đè, cũng không bị đẩy ra xa.
    const frame = await box(slider)
    expect(frame.left, name).toBeCloseTo(Math.min(thumb.left, label.left), 0)
    expect(frame.right, name).toBeCloseTo(Math.max(thumb.right, label.right), 0)
    expect(frame.height, name).toBe(160)
  }
})

test("vạch chia dàn đều theo chiều cao", async ({ page }) => {
  const slider = at(page, "ticks")
  const rail = await box(part(slider, "track"))
  const places = await part(slider, "tick").evaluateAll((els) =>
    els.map((e) => {
      const b = e.getBoundingClientRect()
      return [(b.left + b.right) / 2, (b.top + b.bottom) / 2]
    })
  )
  expect(places).toHaveLength(5)
  const step = (rail.height - 4 - 4) / 4
  places.forEach(([x, y], i) => {
    expect(x).toBeCloseTo(middle(rail).x, 0)
    expect(y).toBeCloseTo(rail.top + 4 + step * i, 0)
  })
})

test("khoá, và không có khoảng để chọn", async ({ page }) => {
  await expect(at(page, "disabled").getByRole("slider")).toBeDisabled()
  await expect(part(at(page, "disabled"), "indicator")).toHaveCSS(
    "opacity",
    "0.5"
  )
  await expect(at(page, "empty").getByRole("slider")).toBeDisabled()
  expect(await share(at(page, "empty"))).toBeCloseTo(0, 0)
})

test.describe("màn cảm ứng", { tag: "@chromium" }, () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 500 } })

  test("vuốt dọc trên thanh là kéo núm, trang đứng yên", async ({ page }) => {
    const slider = at(page, "tall")
    await slider.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const rail = await box(part(slider, "track"))
    const x = middle(rail).x
    const y = (percent: number) => rail.bottom - (rail.height * percent) / 100
    const scroll = await page.evaluate(() => window.scrollY)
    const touch = await page.context().newCDPSession(page)
    const send = (type: string, percent?: number) =>
      touch.send("Input.dispatchTouchEvent", {
        type: type as "touchStart",
        touchPoints: percent === undefined ? [] : [{ x, y: y(percent) }],
      })
    await send("touchStart", 50)
    for (const percent of [55, 62, 70, 80, 90]) await send("touchMove", percent)
    await send("touchEnd")
    await expect.poll(() => value(slider)).toBeGreaterThan(87)
    expect(await value(slider)).toBeLessThan(93)
    expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
  })
})

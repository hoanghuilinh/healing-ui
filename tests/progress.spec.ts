import { expect, test } from "@playwright/test"

// Progress (docs/mapping/progress.md): role progressbar và giá trị; đo theo Figma (rãnh 4, 8; đoạn tô theo
// giá trị; phần trăm rộng 40; vòng 20, 64, 160; bong bóng giữa đầu đoạn tô).

const PAGE = "/docs/components/progress"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("progress: aria và đo thanh", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = page.getByRole("progressbar", { name: "Đang tải lên, cỡ md" })
  await expect(bar).toHaveAttribute("aria-valuenow", "60")
  await expect(bar).toHaveAttribute("aria-valuetext", "60%")
  const m = await section(page, "size")
    .getByRole("progressbar")
    .evaluateAll((els) =>
      els.map((e) => {
        const track = e.querySelector("[data-slot=progress-track]") as HTMLElement
        const ind = e.querySelector("[data-slot=progress-indicator]") as HTMLElement
        const pct = e.querySelector("[data-slot=progress-value]")!.parentElement as HTMLElement
        return { h: track.offsetHeight, ratio: Math.round((ind.offsetWidth / track.offsetWidth) * 100), pctW: pct.offsetWidth }
      })
    )
  expect(m).toEqual([
    { h: 4, ratio: 60, pctW: 40 },
    { h: 8, ratio: 60, pctW: 40 },
  ])
  const bubble = section(page, "label").locator("[data-slot=progress-bubble]").first()
  const track = bubble.locator("xpath=..")
  const [b, t] = await Promise.all([bubble.boundingBox(), track.boundingBox()])
  expect(Math.abs(b!.x + b!.width / 2 - (t!.x + t!.width * 0.6))).toBeLessThanOrEqual(1)
  expect(Math.round(t!.y - (b!.y + b!.height))).toBe(10)
})

test("progress: vòng theo size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sizes = await section(page, "circle")
    .locator("[data-slot=progress-ring]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(sizes).toEqual([20, 64, 160, 200])
  await expect(page.getByRole("progressbar", { name: "Dung lượng đã dùng" })).toHaveAttribute("aria-valuetext", "40%")
})

test.describe("trước khi trang chạy JavaScript", () => {
  test.use({ javaScriptEnabled: false })

  test("progress: tên đọc có sẵn trong HTML từ máy chủ, kể cả khi nhãn không hiện", async ({ page }) => {
    await page.goto(PAGE)
    await expect(page.getByRole("progressbar", { name: "Đang tải lên, cỡ md" })).toHaveCount(1) // labelPosition right: nhãn chỉ để đọc
    await expect(page.getByRole("progressbar", { name: "Dung lượng đã dùng" })).toHaveCount(1) // vòng
    const bars = await page.getByRole("progressbar").all()
    expect(bars.length).toBeGreaterThan(10)
    for (const bar of bars) await expect(bar).toHaveAccessibleName(/\S/)
  })
})

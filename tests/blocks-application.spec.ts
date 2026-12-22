import { expect, test, type Page } from "@playwright/test"

// Block ứng dụng dựng từ set Figma: Metric card (19005:4107). Trang nhóm, khung xem và link nằm ở blocks.spec.ts.

const cardHeights = (page: Page) =>
  page
    .locator("[data-slot=card]")
    .evaluateAll((cards) =>
      cards.map((card) => Math.round(card.getBoundingClientRect().height))
    )

// Chiều cao từng thẻ theo Figma ở desktop.
const METRIC_CARDS = {
  "metric-card-01": [200, 200, 200, 200],
  "metric-card-02": [224, 224, 224, 224],
  "metric-card-03": [208, 208, 208, 208],
  "metric-card-04": [188, 188, 188],
  "metric-card-05": [168],
  "metric-card-06": [308, 308, 308],
  "metric-card-07": [300, 140, 140, 140, 140],
  "metric-card-08": [158, 158, 158, 158],
}

test("block metric-card: thẻ cao như Figma, khung xương lúc tải cao đúng bằng thẻ có số liệu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  for (const [name, heights] of Object.entries(METRIC_CARDS)) {
    await page.goto(`/view/${name}`)
    await expect.poll(() => cardHeights(page), name).toEqual(heights)
  }
  await page.goto("/view/metric-card-09")
  await expect
    .poll(() => cardHeights(page))
    .toEqual(Object.values(METRIC_CARDS).flat())
  await expect(page.locator("[data-slot=card][aria-busy=true]")).toHaveCount(
    Object.values(METRIC_CARDS).flat().length
  )
  await expect(page.getByText("Loading Revenue").first()).toBeAttached()
})

test("block metric-card: menu ba chấm có tên theo số liệu, Esc trả focus về nút", async ({
  page,
}) => {
  await page.goto("/view/metric-card-01")
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Orders options" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem")).toHaveText([
    "View report",
    "Download CSV",
    "Remove card",
  ])
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test("block metric-card: màu theo tốt xấu, mũi tên theo chiều số đổi", async ({
  page,
}) => {
  await page.goto("/view/metric-card-03")
  const trend = (name: string) =>
    page
      .getByRole("listitem")
      .filter({ hasText: name })
      .locator("[data-slot=metric-trend]")
  // Hoàn tiền giảm là tốt: xanh mà mũi tên xuống; phiếu hỗ trợ tăng là xấu: đỏ mà mũi tên lên.
  await expect(trend("Refunds")).toHaveAttribute("data-trend", "positive")
  await expect(trend("Refunds")).toHaveAttribute("data-direction", "down")
  await expect(trend("Support tickets")).toHaveAttribute(
    "data-trend",
    "negative"
  )
  await expect(trend("Support tickets")).toHaveAttribute("data-direction", "up")
})

test("block metric-card-08: cả ô là một liên kết, tên đọc đủ số và xu hướng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/metric-card-08")
  const link = page.getByRole("link", {
    name: "Conversion, 3.2%, down 0.4% vs last month",
  })
  await expect(link).toBeVisible()
  // Bấm vào icon ở đáy ô vẫn trúng liên kết.
  const card = page.locator("[data-slot=card]").last()
  const box = (await card.boundingBox())!
  await page.mouse.click(box.x + 30, box.y + box.height - 30)
  await expect(page).toHaveURL(/#conversion$/)
})

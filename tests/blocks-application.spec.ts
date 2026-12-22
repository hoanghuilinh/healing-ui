import { expect, test, type Page } from "@playwright/test"

// Block ứng dụng dựng từ set Figma: Metric card (19005:4107), Activity feed (1254:128631). Trang nhóm, khung xem và link nằm ở
// blocks.spec.ts.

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

test("block activity-feed: nhịp 72 px như Figma ở cả ba kiểu, chấm nối dừng ở mục cuối nhóm", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  // Mục không có nội dung kèm: ảnh 40 (cỡ sm: 32), chữ 40, cách mục sau 32.
  for (const [name, avatar] of [
    ["activity-feed-01", 40],
    ["activity-feed-02", 40],
    ["activity-feed-03", 32],
  ] as const) {
    await page.goto(`/view/${name}`)
    const items = page.getByRole("list").first().locator(":scope > li")
    const tops = await items.evaluateAll((rows) =>
      rows
        .filter(
          (row) =>
            !row.querySelector(
              "[data-slot=attachment], [data-slot=bubble], [data-slot=badge]"
            )
        )
        .map((row) => {
          const next = row.nextElementSibling
          const top = (li: Element) =>
            li.querySelector("[data-slot=avatar]")!.getBoundingClientRect().top
          return next ? Math.round(top(next) - top(row)) : 72
        })
    )
    expect(new Set(tops), name).toEqual(new Set([72]))
    const box = (await items
      .first()
      .locator("[data-slot=avatar]")
      .boundingBox())!
    expect(Math.round(box.height), name).toBe(avatar)
  }
  await page.goto("/view/activity-feed-02")
  const days = page
    .getByRole("list")
    .filter({ has: page.locator(":scope > li") })
  await expect(page.getByRole("heading", { level: 3 })).toHaveText([
    "Today",
    "Yesterday",
    "Fri, Jan 2",
  ])
  // Mỗi nhóm là một ol mang tên ngày; mục cuối không có chấm nối.
  for (const day of ["Today", "Yesterday", "Fri, Jan 2"]) {
    const list = page.getByRole("list", { name: day, exact: true })
    await expect(
      list.locator(":scope > li").last().locator("span.w-0\\.5")
    ).toBeHidden()
  }
  expect(await days.count()).toBeGreaterThanOrEqual(3)
})

test("block activity-feed-01: chưa xem có chữ, giờ có máy đọc, tệp là liên kết", async ({
  page,
}) => {
  await page.goto("/view/activity-feed-01")
  const feed = page.getByRole("list", { name: "Team activity" })
  await expect(feed.getByText("Unread")).toHaveCount(4)
  await expect(feed.locator("time").first()).toHaveAttribute(
    "datetime",
    /^2026-01-06T/
  )
  await expect(
    feed.getByRole("link", { name: "Meeting notes.txt" })
  ).toBeVisible()
})

import { expect, test, type Locator, type Page } from "@playwright/test"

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

// Filter bar (12232:376165), Filter dropdown menu (12232:366410), Filter drawer (12232:375462).

const count = (page: Page) => page.getByRole("status").filter({ visible: true })
const rows = (page: Page) => page.getByRole("row")
const ruleRows = (scope: Page | Locator) =>
  scope.getByRole("group", { name: /^Filter \d+$/ })
const filters = (page: Page) =>
  page.getByRole("button", { name: /^Filters/ }).filter({ visible: true })

const openView = async (page: Page, name: string, width = 1280) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(`/view/${name}`)
  await page.waitForLoadState("networkidle")
}

test("block filter-bar-01: ⌘K vào ô tìm, gõ là lọc, đếm lại; bỏ lọc trả focus về số kết quả", async ({
  page,
}) => {
  await openView(page, "filter-bar-01")
  await expect(count(page)).toHaveText("10 orders")
  await page.keyboard.press("ControlOrMeta+k")
  const search = page.getByRole("searchbox", { name: "Search orders" })
  await expect(search).toBeFocused()
  await page.keyboard.type("lana")
  await expect(count(page)).toHaveText("1 order")
  await expect(rows(page)).toHaveCount(2)
  await search.fill("nobody")
  await expect(
    page.getByRole("heading", { name: "No orders match" })
  ).toBeVisible()
  await page.getByRole("button", { name: "Clear filters" }).last().click()
  await expect(rows(page)).toHaveCount(11)
  await expect(search).toHaveValue("")
  await expect(count(page)).toBeFocused()
})

test("block filter-bar-01: menu Filters bằng bàn phím, bản nháp chỉ áp dụng khi Apply", async ({
  page,
}) => {
  await openView(page, "filter-bar-01")
  await filters(page).focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("button", { name: "Add filter" })).toBeFocused()
  await page.keyboard.press("Enter")
  const menu = page.getByRole("dialog", { name: "Filters" })
  await expect(menu.getByRole("combobox", { name: "Field" })).toBeFocused()

  // Chọn trường Total rồi gõ số; Enter trong ô số là Apply.
  await page.keyboard.press("Enter")
  await page.getByRole("option", { name: "Total" }).click()
  await menu.getByRole("textbox", { name: "Value" }).fill("1,000")
  await expect(count(page)).toHaveText("10 orders")
  await page.keyboard.press("Enter")
  await expect(menu).toHaveCount(0)
  await expect(filters(page)).toHaveAccessibleName("Filters, 1 active")
  await expect(filters(page)).toBeFocused()
  await expect(count(page)).toHaveText("3 orders")

  // Esc bỏ thay đổi: thêm một dòng rồi thoát, bộ lọc vẫn như cũ.
  await page.keyboard.press("Enter")
  await menu.getByRole("button", { name: "Add filter" }).click()
  await expect(ruleRows(menu)).toHaveCount(2)
  await page.keyboard.press("Escape")
  await expect(menu).toHaveCount(0)
  await expect(count(page)).toHaveText("3 orders")

  // Gỡ điều kiện cuối là bỏ lọc ngay.
  await page.keyboard.press("Enter")
  await expect(ruleRows(menu)).toHaveCount(1)
  await menu.getByRole("button", { name: "Remove filter 1" }).click()
  await expect(page.getByText("No filters yet")).toBeVisible()
  await expect(count(page)).toHaveText("10 orders")
})

test("block filter-bar-01: ô chọn nhiều trong menu không làm menu đóng, Apply hai lớp", async ({
  page,
}) => {
  await openView(page, "filter-bar-01")
  await filters(page).click()
  await page.getByRole("button", { name: "Add filter" }).click()
  const menu = page.getByRole("dialog", { name: "Filters" })
  await menu.getByRole("combobox", { name: "Field" }).click()
  await page.getByRole("option", { name: "Country" }).click()
  await menu.getByRole("combobox", { name: "Value" }).click()
  await page.getByRole("option", { name: "Canada" }).click()
  await page.getByRole("option", { name: "Germany" }).click()
  await expect(menu).toBeVisible()
  await page
    .getByRole("dialog", { name: "Value" })
    .getByRole("button", { name: "Apply" })
    .click()
  await expect(menu).toBeVisible()
  await expect(menu.getByRole("combobox", { name: "Value" })).toContainText(
    "Canada+1"
  )
  await menu.getByRole("combobox", { name: "Condition" }).click()
  await page.getByRole("option", { name: "is none of" }).click()
  await menu.getByRole("button", { name: "Apply" }).click()
  await expect(count(page)).toHaveText("6 orders")
})

test("block filter-bar-02: ô chọn nhiều chỉ lọc khi Apply, Clear bỏ hết mà giữ focus", async ({
  page,
}) => {
  await openView(page, "filter-bar-02")
  const clear = page.getByRole("button", { name: "Clear", exact: true })
  await expect(clear).toHaveAttribute("aria-disabled", "true")
  await page.getByRole("combobox", { name: "Status" }).click()
  await page.getByRole("option", { name: "Paid" }).click()
  await expect(count(page)).toHaveText("10 orders")
  await page.getByRole("button", { name: "Cancel" }).click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(count(page)).toHaveText("10 orders")
  await page.getByRole("combobox", { name: "Status" }).click()
  await page.getByRole("option", { name: "Paid" }).click()
  await page.getByRole("button", { name: "Apply" }).click()
  await expect(count(page)).toHaveText("6 orders")
  await clear.click()
  await expect(count(page)).toHaveText("10 orders")
  await expect(clear).toBeFocused()
})

test("block filter-bar-03, 04: điều kiện trên thanh áp dụng ngay; màn hẹp gom vào ngăn lọc có số", async ({
  page,
}) => {
  await openView(page, "filter-bar-03")
  const first = page.getByRole("group", { name: "Filter 1" })
  await first.getByRole("combobox", { name: "Field" }).click()
  await page.getByRole("option", { name: "Customer" }).click()
  await first.getByRole("textbox", { name: "Value" }).fill("an")
  await expect(count(page)).toHaveText("5 orders")
  await page.getByRole("button", { name: "Add filter" }).click()
  await expect(
    page
      .getByRole("group", { name: "Filter 2" })
      .getByRole("combobox", { name: "Field" })
  ).toBeFocused()
  await first.getByRole("button", { name: "Remove filter 1" }).click()
  await expect(page.getByRole("button", { name: "Add filter" })).toBeFocused()
  await expect(count(page)).toHaveText("10 orders")

  await openView(page, "filter-bar-04", 393)
  await expect(count(page)).toHaveText("4 orders")
  await expect(filters(page)).toHaveAccessibleName("Filters, 3 active")
  await filters(page).click()
  const drawer = page.getByRole("dialog", { name: "Filters" })
  await expect(ruleRows(drawer)).toHaveCount(3)
  await drawer.getByRole("button", { name: "Remove filter 3" }).click()
  await expect(drawer.getByRole("button", { name: "Add filter" })).toBeFocused()
  await expect(count(page)).toHaveCount(0)
  await drawer.getByRole("button", { name: "Apply" }).click()
  await expect(drawer).toHaveCount(0)
  await expect(filters(page)).toHaveAccessibleName("Filters, 2 active")
  await expect(count(page)).toHaveText("6 orders")
})

test("block filter-bar-05: ô chọn trên thanh và ngăn lọc chung một bộ điều kiện; kính lúp mở ô tìm", async ({
  page,
}) => {
  await openView(page, "filter-bar-05")
  await expect(page.getByRole("button", { name: "Last 30 days" })).toBeVisible()
  await page.getByRole("combobox", { name: "Channel" }).click()
  await page.getByRole("option", { name: "Retail" }).click()
  await expect(count(page)).toHaveText("3 orders")
  // Trên thanh đã thấy kênh nên nút Filters chưa đếm; màn hẹp ẩn ô kênh thì nút đếm nó.
  await expect(filters(page)).toHaveAccessibleName("Filters")
  await page.setViewportSize({ width: 393, height: 900 })
  await expect(filters(page)).toHaveAccessibleName("Filters, 1 active")

  await page.setViewportSize({ width: 1280, height: 900 })
  const open = page.getByRole("button", { name: "Search orders" })
  await expect(open).toHaveAttribute("aria-expanded", "false")
  await open.click()
  const search = page.getByRole("searchbox", { name: "Search orders" })
  await expect(search).toBeFocused()
  await page.keyboard.type("lana")
  await expect(count(page)).toHaveText("1 order")
  await page.keyboard.press("Escape")
  await expect(search).toHaveCount(0)
  await expect(open).toBeFocused()
  await expect(count(page)).toHaveText("3 orders")
})

test("block filter-bar-06, 08: Today, số ngày và khoảng ngày cùng một giá trị; điện thoại vẫn chọn được ngày", async ({
  page,
}) => {
  await openView(page, "filter-bar-06")
  const period = page.getByRole("combobox", { name: "Period" })
  await expect(period).toContainText("30 days")
  await page.getByRole("button", { name: "Today" }).click()
  await expect(period).toContainText("Custom")
  await expect(count(page)).toHaveText("2 orders")
  await expect(
    page.getByRole("button", { name: "Jan 6, 2026 – Jan 6, 2026" })
  ).toBeVisible()
  await period.click()
  await page.getByRole("option", { name: "7 days" }).click()
  await expect(count(page)).toHaveText("7 orders")

  await openView(page, "filter-bar-08", 393)
  await page.getByRole("button", { name: "Select dates" }).click()
  await page.getByRole("combobox", { name: "Date ranges" }).click()
  await page.getByRole("option", { name: "Last year" }).click()
  await page
    .getByRole("dialog", { name: "Choose dates" })
    .getByRole("button", { name: "Apply" })
    .click()
  await expect(count(page)).toHaveText("4 orders")
})

test("block filter-bar-07: đổi tab giữ chữ đang tìm và bộ lọc", async ({
  page,
}) => {
  await openView(page, "filter-bar-07")
  const search = page.getByRole("searchbox", { name: "Search orders" })
  await search.fill("a")
  await expect(count(page)).toHaveText("9 orders")
  await page.getByRole("tab", { name: "Pending" }).click()
  await expect(count(page)).toHaveText("2 orders")
  await expect(search).toHaveValue("a")
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Pending")
})

test("block filter-bar: gõ tìm, mở ô tìm, hiện link bỏ lọc không đẩy bảng xuống từ 768 px", async ({
  page,
}) => {
  const top = () =>
    page
      .getByRole("table")
      .evaluate((table) => Math.round(table.getBoundingClientRect().top))
  for (const width of [768, 1024, 1280])
    for (const name of ["01", "05", "06", "07"]) {
      await openView(page, `filter-bar-${name}`, width)
      const before = await top()
      if (name === "05")
        await page.getByRole("button", { name: "Search orders" }).click()
      await page.getByRole("searchbox", { name: "Search orders" }).fill("a")
      await expect(count(page)).toHaveText("9 orders")
      expect(await top(), `${name} ở ${width}`).toBe(before)
    }
})

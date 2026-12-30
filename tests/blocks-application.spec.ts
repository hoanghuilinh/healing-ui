import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { takeNext } from "./taken-key"
import { clickItem, settled } from "./settled"

// Block ứng dụng dựng từ set Figma: Metric card (19005:4107), Activity feed (1254:128631), Filter bar (12232:376165), Section
// label (5013:376534), Section footer (3275:372571), App shell (19136:1355), Dashboard page (17152:5002). Trang nhóm, khung xem và
// link nằm ở blocks.spec.ts.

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
  await ready(page)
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
  await ready(page)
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
  await ready(page)
}

test("block filter-bar-01: ⌘K vào ô tìm, gõ là lọc, đếm lại; bỏ lọc trả focus về số kết quả", async ({
  page,
}) => {
  await openView(page, "filter-bar-01")
  await expect(count(page)).toHaveText("10 orders")
  const search = page.getByRole("searchbox", { name: "Search orders" })
  const focused = () =>
    page.evaluate(() => document.activeElement?.tagName ?? "")
  // Chỗ khác trong trang đã dùng lần bấm này thì ô tìm không giành focus.
  await takeNext(page, "k")
  await page.keyboard.press("ControlOrMeta+k")
  expect(await focused()).toBe("BODY")
  await page.keyboard.press("ControlOrMeta+k")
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
  await clickItem(page.getByRole("option", { name: "Total" }))
  await menu.getByRole("textbox", { name: "Value" }).fill("1,000")
  await expect(count(page)).toHaveText("10 orders")
  await page.keyboard.press("Enter")
  await expect(menu).toHaveCount(0)
  await expect(filters(page)).toHaveAccessibleName("Filters, 1 active")
  await expect(filters(page)).toBeFocused()
  await expect(count(page)).toHaveText("3 orders")

  // Esc bỏ thay đổi: thêm một dòng rồi thoát, bộ lọc vẫn như cũ.
  await page.keyboard.press("Enter")
  await settled(menu)
  await menu.getByRole("button", { name: "Add filter" }).click()
  await expect(ruleRows(menu)).toHaveCount(2)
  await page.keyboard.press("Escape")
  await expect(menu).toHaveCount(0)
  await expect(count(page)).toHaveText("3 orders")

  // Gỡ điều kiện cuối là bỏ lọc ngay.
  await page.keyboard.press("Enter")
  await expect(ruleRows(menu)).toHaveCount(1)
  await settled(menu)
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
  await settled(menu)
  await menu.getByRole("combobox", { name: "Field" }).click()
  await clickItem(page.getByRole("option", { name: "Country" }))
  await menu.getByRole("combobox", { name: "Value" }).click()
  await clickItem(page.getByRole("option", { name: "Canada" }))
  await clickItem(page.getByRole("option", { name: "Germany" }))
  await expect(menu).toBeVisible()
  const values = page.getByRole("dialog", { name: "Value" })
  await settled(values)
  await values.getByRole("button", { name: "Apply" }).click()
  await expect(menu).toBeVisible()
  await expect(menu.getByRole("combobox", { name: "Value" })).toContainText(
    "Canada+1"
  )
  await menu.getByRole("combobox", { name: "Condition" }).click()
  await clickItem(page.getByRole("option", { name: "is none of" }))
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
  await clickItem(page.getByRole("option", { name: "Paid" }))
  await expect(count(page)).toHaveText("10 orders")
  await page.getByRole("button", { name: "Cancel" }).click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(count(page)).toHaveText("10 orders")
  await page.getByRole("combobox", { name: "Status" }).click()
  await clickItem(page.getByRole("option", { name: "Paid" }))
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
  await clickItem(page.getByRole("option", { name: "Customer" }))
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
  await settled(drawer)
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
  await clickItem(page.getByRole("option", { name: "Retail" }))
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
  await clickItem(page.getByRole("option", { name: "7 days" }))
  await expect(count(page)).toHaveText("7 orders")

  await openView(page, "filter-bar-08", 393)
  // Trên điện thoại Date picker mở thành sheet, khoảng định sẵn là hàng chip.
  await page.getByRole("button", { name: "Select dates" }).click()
  const sheet = page.getByRole("dialog", { name: "Select dates" })
  await expect(sheet).toHaveAttribute("data-type", "sheet")
  await settled(sheet)
  await sheet
    .getByRole("group", { name: "Date ranges" })
    .getByRole("button", { name: "Last year" })
    .click()
  await sheet.getByRole("button", { name: "Apply" }).click()
  await expect(count(page)).toHaveText("4 orders")
})

// Lịch thả xuống cạnh nút không vừa màn hình điện thoại: ở đó nó là ngăn kéo từ dưới lên.
for (const name of [
  "dashboard-02",
  "data-table-01",
  "data-table-02",
  "data-table-03",
  "filter-bar-01",
  "filter-bar-05",
  "filter-bar-06",
  "filter-bar-08",
])
  test(`block ${name}: lịch là ngăn kéo trên điện thoại, là khung cạnh nút trên máy tính`, async ({
    page,
  }) => {
    const content = page.locator("[data-slot=date-picker-content]")
    for (const [width, type] of [
      [390, "sheet"],
      [1280, null],
    ] as const) {
      await openView(page, name, width)
      await page.locator("[data-slot=date-picker-trigger]").click()
      await expect(content).toBeVisible()
      expect(await content.getAttribute("data-type"), `${width} px`).toBe(type)
    }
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

// App shell (19136:1355) và ba kiểu của Dashboard page (17152:5002).

const cardSizes = (page: Page) =>
  page.locator("main [data-slot=card]").evaluateAll((cards) =>
    cards.map((card) => {
      const { width, height } = card.getBoundingClientRect()
      return `${Math.round(width)}x${Math.round(height)}`
    })
  )
const metric = (page: Page, name: string) =>
  page
    .getByRole("list", { name: "Key metrics" })
    .getByRole("listitem")
    .filter({ hasText: name })
const tabBar = (page: Page) =>
  page.getByRole("navigation", { name: "Main sections" })
/** Dòng đếm khách của trang Analytics. */
const found = (page: Page) =>
  page.getByRole("search", { name: "Traffic" }).getByRole("status")

const slotBox = (page: Page, slot: string) =>
  page
    .locator(`[data-slot=${slot}]`)
    .first()
    .evaluate((element) => {
      const { width, height } = element.getBoundingClientRect()
      return [Math.round(width), Math.round(height)]
    })

test("block form-section: nhãn nhóm và hàng nút cuối đúng cỡ Figma ở máy tính và điện thoại", async ({
  page,
}) => {
  await openView(page, "form-section-01", 1440)
  expect(await slotBox(page, "section-label")).toEqual([280, 40])
  expect(await slotBox(page, "section-footer")).toEqual([1216, 57])
  await openView(page, "form-section-02", 1440)
  expect((await slotBox(page, "section-label"))[1]).toBe(48)
  expect(await slotBox(page, "section-footer")).toEqual([726, 69])

  // Điện thoại: nút chính trên cùng, rộng đầy, rồi nút phụ, nhóm nút, link. Thẻ này không có nhóm nút (36 và khoảng cách 12).
  await openView(page, "form-section-01", 393)
  expect(await slotBox(page, "section-footer")).toEqual([361, 177])
  await openView(page, "form-section-02", 393)
  expect(await slotBox(page, "section-footer")).toEqual([359, 185 - 48])
})

test("block form-section-01: phím Tab ở hàng nút cuối đi theo thứ tự nhìn thấy", async ({
  page,
}) => {
  const order = async (from: string) => {
    await page.getByRole("button", { name: from }).focus()
    const names: string[] = []
    for (let i = 0; i < 6; i++) {
      names.push(
        await page.evaluate(() => document.activeElement!.textContent!)
      )
      await page.keyboard.press("Tab")
    }
    return names
  }
  const across = [
    "Preview",
    "Duplicate",
    "Archive",
    "Learn more about events",
    "Cancel",
    "Save changes",
  ]
  await openView(page, "form-section-01", 1440)
  expect(await order("Preview")).toEqual(across)
  await openView(page, "form-section-01", 393)
  // Safari, Firefox chưa có reading-flow: vẫn đi hết các nút, theo thứ tự trong mã.
  if (!(await page.evaluate(() => CSS.supports("reading-flow", "flex-visual"))))
    return expect(await order("Preview")).toEqual(across)
  expect(await order("Save changes")).toEqual([
    "Save changes",
    "Cancel",
    "Preview",
    "Duplicate",
    "Archive",
    "Learn more about events",
  ])
})

test("block form-section-01: Help icon đọc được bằng bàn phím và rê chuột; nhóm trường lấy tên từ nhãn nhóm", async ({
  page,
}) => {
  await openView(page, "form-section-01", 1440)
  const details = page.getByRole("group", { name: "Event details" })
  await expect(details.getByRole("textbox")).toHaveCount(2)
  await expect(
    page.getByRole("radiogroup", { name: "Visibility" })
  ).toHaveAttribute("aria-required", "true")

  const help = details.getByRole("button", { name: "Help: Event details" })
  const popover = page.getByRole("dialog", { name: "Event details" })
  await help.focus()
  await page.keyboard.press("Enter")
  await expect(popover).toHaveAccessibleDescription(
    "The name is also used in the email subject and in calendar invites."
  )
  await page.keyboard.press("Escape")
  await expect(popover).toHaveCount(0)
  await expect(help).toBeFocused()
  await help.hover()
  await expect(popover).toBeVisible()
})

test("block form-section-01: lưu báo kết quả, sửa tiếp thì lời báo mất, Cancel trả mọi trường về giá trị đã lưu", async ({
  page,
}) => {
  await openView(page, "form-section-01", 1440)
  const name = page.getByRole("textbox", { name: "Event name" })
  const starts = page.getByRole("combobox", { name: "Starts" })
  const status = page.getByRole("status")
  await name.fill("")
  await page.getByRole("button", { name: "Save changes" }).click()
  await expect(name).toBeFocused()
  await expect(status).toBeEmpty()
  await name.fill("Design systems night")
  await page.getByRole("button", { name: "Save changes" }).click()
  await expect(status).toHaveText("Changes saved.")

  await page.getByRole("radio", { name: "Private" }).click()
  await expect(status).toBeEmpty()
  await page.getByRole("button", { name: "Save changes" }).click()
  await expect(status).toHaveText("Changes saved.")
  await starts.click()
  await clickItem(page.getByRole("option", { name: "07", exact: true }))
  await expect(status).toBeEmpty()
  await page.keyboard.press("Escape")
  await expect(starts).toHaveValue("07:30 PM")

  // Gõ không ra giờ: có câu lỗi, bấm Save không lưu và focus về ô sai.
  await starts.fill("evening")
  await page.getByRole("button", { name: "Save changes" }).click()
  await expect(page.getByText("Enter a time like 09:30 AM")).toBeVisible()
  await expect(starts).toBeFocused()
  await expect(status).toBeEmpty()

  await page.getByRole("button", { name: "Cancel" }).click()
  await expect(name).toHaveValue("Healing UI meetup")
  await expect(starts).toHaveValue("06:30 PM")
  await expect(page.getByRole("radio", { name: "Public" })).toBeChecked()
  await expect(status).toHaveText("Changes discarded.")
})

test("block form-section-02: thêm, bớt dòng giữ chữ và chuyển focus đúng chỗ; gửi xong báo số lời mời", async ({
  page,
}) => {
  await openView(page, "form-section-02", 1440)
  const emails = page.getByRole("textbox", { name: /^Email/ })
  const add = page.getByRole("button", { name: "Add another" })
  const send = page.getByRole("button", { name: "Send invites" })
  await expect(emails).toHaveCount(2)
  await expect(emails.first()).not.toBeFocused()

  await emails.nth(0).fill("ana@example.com")
  await emails.nth(1).fill("ben@example.com")
  await add.click()
  await expect(emails.nth(2)).toBeFocused()
  await page.keyboard.type("chi@example.com")
  await page.getByRole("button", { name: "Remove email 1" }).click()
  await expect(add).toBeFocused()
  await expect(emails.nth(0)).toHaveValue("ben@example.com")
  await expect(emails.nth(1)).toHaveValue("chi@example.com")

  await page.getByRole("combobox", { name: "Role 2" }).click()
  await clickItem(page.getByRole("option", { name: "Viewer" }))
  await send.click()
  await expect(page.getByRole("status")).toHaveText("2 invites sent.")
  await expect(send).toBeFocused()
  await expect(emails.nth(0)).toHaveValue("")
  await expect(page.getByRole("combobox", { name: "Role 2" })).toContainText(
    "Editor"
  )

  // Gửi bằng Enter trong ô: các dòng được thay mới mà focus không rơi về đầu trang.
  await emails.nth(1).fill("ben@example.com")
  await emails.nth(0).fill("ana@example.com")
  await emails.nth(0).press("Enter")
  await expect(page.getByRole("status")).toHaveText("2 invites sent.")
  await expect(emails.nth(0)).toHaveValue("")
  await expect(send).toBeFocused()

  await page.getByRole("button", { name: "Remove email 2" }).click()
  await expect(
    page.getByRole("button", { name: "Remove email 1" })
  ).toBeDisabled()
})

test("block app-shell-01: thanh bên 280 từ 1024, hẹp hơn là ngăn kéo mở từ App header", async ({
  page,
}) => {
  await openView(page, "app-shell-01", 1440)
  const nav = page.getByRole("navigation", { name: "Main", exact: true })
  await expect(nav).toHaveCSS("width", "280px")
  await expect(
    nav.getByRole("link", { name: "Healing UI", exact: true }).last()
  ).toHaveAttribute("aria-current", "page")
  const header = page.getByRole("banner")
  await expect(header).toHaveCSS("height", "64px")
  await expect(header.getByRole("button", { name: "Search" })).toHaveCSS(
    "width",
    "280px"
  )
  await expect(tabBar(page)).toBeHidden()
  const card = nav.getByRole("group", { name: "Storage almost full" })
  await expect(card).toBeVisible()
  // Dung lượng đã dùng là một lượng đo được (meter), không phải tiến độ của một việc đang chạy.
  await expect(
    nav.getByRole("meter", { name: "Storage used" })
  ).toHaveAttribute("aria-valuetext", "8 GB of 10 GB")
  await card.getByRole("button", { name: "Dismiss" }).first().press("Enter")
  await expect(card).toHaveCount(0)
  await expect(nav.getByRole("button", { name: "Account menu" })).toBeFocused()

  await page.setViewportSize({ width: 1000, height: 900 })
  await expect(nav).toBeHidden()
  const open = header.getByRole("button", { name: "Open menu" })
  await expect(open).toHaveAttribute("aria-expanded", "false")
  await open.click()
  await expect(nav).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(nav).toBeHidden()
  await expect(open).toBeFocused()
})

test("block app-shell-01: phím tắt vẽ ở ô tìm chạy thật, đổi tài khoản ở thanh đầu thì thẻ ở thanh bên đổi theo", async ({
  page,
}) => {
  await openView(page, "app-shell-01", 1440)
  const header = page.getByRole("banner")
  const nav = page.getByRole("navigation", { name: "Main", exact: true })
  const dialog = page.getByRole("dialog", { name: "Search" })
  await page.keyboard.press("ControlOrMeta+k")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("combobox")).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  for (const place of [header, nav]) {
    await place.getByRole("button", { name: "Search" }).click()
    await expect(dialog).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  }

  await header.getByRole("button", { name: "Account menu" }).click()
  await clickItem(page.getByRole("menuitemradio", { name: /Sienna Hewitt/ }))
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(nav).toContainText("Sienna Hewitt")
  await expect(nav).not.toContainText("Olivia Rhye")
  await expect(
    header
      .getByRole("button", { name: "Account menu" })
      .locator("[data-slot=avatar-fallback]")
  ).toHaveText("SH")
  await expect(
    header.getByRole("link", { name: "Notifications, 10 unread" })
  ).toHaveAttribute("href", "#/dashboard/notifications")
})

test("khung ứng dụng: mục trong thanh bên và Tab bar sáng đúng trang đang mở", async ({
  page,
}) => {
  for (const [name, side, tab] of [
    ["app-shell-01", "Healing UI", "Home"],
    ["dashboard-01", "Overview", "Dashboard"],
    ["dashboard-02", "Analytics", "Dashboard"],
    ["dashboard-03", "Overview", "Dashboard"],
    ["settings-01", "Settings", "Settings"],
  ] as const) {
    await openView(page, name, 1440)
    await expect(
      page
        .getByRole("navigation", { name: "Main", exact: true })
        .locator("[aria-current=page]"),
      name
    ).toHaveText(side)
    await page.setViewportSize({ width: 393, height: 852 })
    await expect(tabBar(page).locator("[aria-current=page]"), name).toHaveText(
      tab
    )
  }
})

test("block app-shell-01: điện thoại có App bar, Tab bar; hành động của trang gom vào menu", async ({
  page,
}) => {
  await openView(page, "app-shell-01", 393)
  await expect(
    page.getByRole("heading", { level: 1, name: "Settings" })
  ).toBeVisible()
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  await expect(
    tabBar(page).getByRole("link", { name: "Home" })
  ).toHaveAttribute("aria-current", "page")
  await page
    .getByRole("button", { name: "More options, new notifications" })
    .click()
  await expect(page.getByRole("menuitem")).toHaveText([
    "Add member",
    "Export",
    "Invite",
    /Notifications/,
    "Help",
  ])
  await expect(
    page.getByRole("menuitem", { name: /Notifications/ })
  ).toHaveAttribute("href", "#/dashboard/notifications")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toHaveCount(0)
  await page.getByRole("button", { name: "Search", exact: true }).click()
  const search = page.getByRole("dialog", { name: "Search" })
  await expect(search).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(search).toHaveCount(0)
  await page.getByRole("button", { name: "Open menu" }).click()
  await expect(
    page.getByRole("navigation", { name: "Main", exact: true })
  ).toBeVisible()
})

test("khung ứng dụng trên điện thoại: Tab bar dính đáy không che phần tử đang focus, màn thấp thì không dính", async ({
  page,
  browserName,
}) => {
  await openView(page, "dashboard-02", 393)
  await page.setViewportSize({ width: 393, height: 600 })
  await expect(tabBar(page)).toHaveCSS("position", "sticky")
  await page.keyboard.press("Tab")
  await expect(
    page.getByRole("link", { name: "Skip to content" })
  ).toBeFocused()
  const last = tabBar(page).getByRole("link").last()
  // Safari, Firefox chỉ cuộn khi phần tử khuất hẳn, còn thấy một phần thì để yên (WCAG 2.4.11 cho phép).
  const hidden = () =>
    tabBar(page).evaluate((bar, whole) => {
      const el = document.activeElement!
      if (bar.contains(el)) return ""
      const { top, bottom } = el.getBoundingClientRect()
      const under = (whole ? bottom : top + 1) - bar.getBoundingClientRect().top
      return under > 0.5 ? el.outerHTML.slice(0, 120) : ""
    }, browserName === "chromium")
  let stops = 0
  while (!(await last.evaluate((el) => el === document.activeElement))) {
    await page.keyboard.press("Tab")
    // Safari cuộn tới phần tử ở một lượt sau, không phải ngay trong lúc nhận phím.
    await expect.poll(hidden).toBe("")
    expect(++stops).toBeLessThan(60)
  }
  expect(stops).toBeGreaterThan(20)
  await page.setViewportSize({ width: 393, height: 400 })
  await expect(tabBar(page)).toHaveCSS("position", "static")
})

test("block dashboard-01: thẻ đúng cỡ Figma ở máy tính và điện thoại", async ({
  page,
}) => {
  await openView(page, "dashboard-01", 1440)
  await expect
    .poll(() => cardSizes(page))
    .toEqual([...Array(4).fill("265x140"), "696x460", "400x460"])
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Welcome back, Olivia"
  )
  await page.setViewportSize({ width: 393, height: 900 })
  // Thẻ biểu đồ của Figma cao 428: số to trên điện thoại là 20/30 theo token, khung Figma vẽ 24/32.
  await expect
    .poll(async () => (await cardSizes(page)).slice(0, 5))
    .toEqual([...Array(4).fill("176x112"), "361x426"])
})

test("block dashboard-01: đổi kỳ của biểu đồ thì đọc lại tổng, mới mở trang thì im lặng", async ({
  page,
}) => {
  await openView(page, "dashboard-01", 1440)
  const revenue = page.getByRole("region", { name: "Revenue", exact: true })
  const said = page.getByRole("status").filter({ hasText: "Revenue" })
  await expect(revenue).toContainText("$455,607")
  await expect(said).toHaveCount(0)
  await revenue.getByRole("radio", { name: "30 days" }).click()
  await expect(revenue).toContainText("$48,210")
  await expect(said).toHaveText("Revenue, 30 days: $48,210")
})

test("block dashboard-01: hoá đơn sắp xếp, lật trang, chọn cả trang; máy tính bảng không phải cuộn ngang", async ({
  page,
}) => {
  await openView(page, "dashboard-01", 1440)
  const table = page.getByRole("table", { name: "Recent invoices" })
  const first = table.getByRole("row").nth(1)
  await expect(table.getByRole("row")).toHaveCount(11)
  await expect(first).toContainText("#3066")
  await table.getByRole("checkbox", { name: "Select invoice #3065" }).check()
  const all = table.getByRole("checkbox", { name: /^Select all/ })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await all.click()
  await expect(
    table.getByRole("checkbox", { name: "Select invoice #3057" })
  ).toBeChecked()

  const pages = page.getByRole("navigation", { name: "Invoices pages" })
  await pages.getByRole("button", { name: "Page 2", exact: true }).click()
  await expect(first).toContainText("#3056")
  await expect(all).toHaveAttribute("aria-checked", "false")
  await table.getByRole("button", { name: "Invoice" }).click()
  await expect(table.getByRole("columnheader").nth(1)).toHaveAttribute(
    "aria-sort",
    "ascending"
  )
  // Sắp xếp lại thì về trang đầu.
  await expect(first).toContainText("#2967")

  // Trang này có ngày hai chữ số nên cột Date rộng nhất.
  const scroll = page.locator("[data-slot=table-scroll]").filter({ has: table })
  for (const width of [768, 1023, 1024, 1100]) {
    await page.setViewportSize({ width, height: 900 })
    await expect
      .poll(
        () => scroll.evaluate((el) => el.scrollWidth - el.clientWidth),
        `rộng ${width}`
      )
      .toBe(0)
  }
})

test("block dashboard-02: một bộ lọc cho cả trang, thẻ, phễu và danh sách luôn cùng một số", async ({
  page,
}) => {
  await openView(page, "dashboard-02", 1440)
  await expect(metric(page, "Visitors")).toContainText("24,830")
  const top = page.getByRole("region", { name: "Top pages" })
  const traffic = page.getByRole("region", { name: "Traffic by channel" })
  const funnel = page.getByRole("region", { name: "Conversion funnel" })
  await traffic.getByRole("radio", { name: "30 days" }).click()

  await page.getByRole("combobox", { name: "Channel" }).click()
  await clickItem(page.getByRole("option", { name: "Direct" }))
  await expect(metric(page, "Visitors")).toContainText("7,220")
  await expect(traffic).toContainText("7,220")
  await expect(funnel).toContainText("7,220")
  await expect(found(page)).toHaveText("7,220 visitors")

  // Bấm một trang trong danh sách: số của trang đó thành số của cả bảng.
  const row = top.getByRole("button", { name: /^\/features/ })
  const value = (await row.textContent())!.replace("/features", "")
  await row.click()
  await expect(metric(page, "Visitors")).toContainText(value)
  await expect(traffic).toContainText(value)
  await expect(top.getByRole("button", { name: /^\// })).toHaveCount(1)

  const clear = page.getByRole("button", { name: "Clear", exact: true })
  await clear.click()
  await expect(metric(page, "Visitors")).toContainText("24,830")
  await expect(clear).toBeFocused()
  await expect(clear).toHaveAttribute("aria-disabled", "true")
})

test("block dashboard-02: tìm không ra trang nào, Clear filters trong thẻ giữ focus ở thẻ", async ({
  page,
}) => {
  await openView(page, "dashboard-02", 1440)
  await page.getByRole("button", { name: "Search pages" }).click()
  await page.keyboard.type("nothing here")
  await expect(metric(page, "Visitors")).toContainText("No data")
  const top = page.getByRole("region", { name: "Top pages" })
  await top.getByRole("button", { name: "Clear filters" }).click()
  await expect(top.getByRole("button", { name: /^\// })).toHaveCount(5)
  await expect(top.locator("[data-slot=chart-card-content]")).toBeFocused()
})

test("block dashboard-02: điều kiện hai giá trị từ ngăn lọc hiện ở ô chọn; điện thoại bỏ lọc bằng một chạm", async ({
  page,
}) => {
  await openView(page, "dashboard-02", 393)
  await filters(page).click()
  const drawer = page.getByRole("dialog", { name: "Filters" })
  await settled(drawer)
  await drawer.getByRole("button", { name: "Add filter" }).click()
  const rule = ruleRows(drawer).first()
  await rule.getByRole("combobox").first().click()
  await clickItem(page.getByRole("option", { name: "Channel" }))
  await rule.getByRole("combobox").last().click()
  await clickItem(page.getByRole("option", { name: "Direct" }))
  await clickItem(page.getByRole("option", { name: "Paid ads" }))
  // Apply của ô chọn, rồi Apply của ngăn lọc.
  await page.getByRole("button", { name: "Apply" }).last().click()
  await expect(page.getByRole("option")).toHaveCount(0)
  await drawer.getByRole("button", { name: "Apply" }).click()
  await expect(drawer).toHaveCount(0)
  await expect(found(page)).toHaveText("10,720 visitors")
  await expect(filters(page)).toHaveAccessibleName("Filters, 1 active")

  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(page.getByRole("combobox", { name: "Channel" })).toContainText(
    "Direct+1"
  )
  await page.setViewportSize({ width: 393, height: 900 })
  await page.getByRole("button", { name: "Clear filters" }).click()
  await expect(metric(page, "Visitors")).toContainText("24,830")
  await expect(found(page)).toBeFocused()
})

test("block dashboard-03: lần đầu dùng chỉ có một trạng thái trống và hai việc để bắt đầu", async ({
  page,
}) => {
  await openView(page, "dashboard-03", 1440)
  await expect(
    page.getByRole("heading", { level: 2, name: "No data yet" })
  ).toBeVisible()
  await expect(page.locator("main").getByRole("button")).toHaveText([
    "Import CSV",
    "Connect data source",
  ])
})

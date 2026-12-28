import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// Biểu đồ vẽ bằng HTML, SVG: một điểm dừng Tab rồi phím mũi tên qua từng hình, tooltip theo chuột, chạm, đọc cho trình
// đọc màn hình; rồi số đo và số liệu riêng của từng loại.

const open = async (page: Page, slug: string, width = 1280) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(`/docs/components/${slug}`)
  await ready(page)
}
const chart = (page: Page, slot: string, n = 0) =>
  page.locator(`[data-slot="${slot}"]`).nth(n)
const stage = (root: Locator) => root.getByRole("application")
const spoken = (root: Locator) => root.locator("[aria-live=polite]")
const mark = (root: Locator, id: string) =>
  root.locator(`[data-mark="${id}"]`).first()
const tooltip = (page: Page) => page.locator('[data-slot="chart-tooltip"]')

/** Tab vào khung: focus bằng bàn phím thì hiện hình đầu tiên. */
const tabInto = async (page: Page, root: Locator) => {
  await stage(root).scrollIntoViewIfNeeded()
  await stage(root).evaluate((element) => {
    // Đặt focus ngay trước khung rồi bấm Tab thật, để trình duyệt coi là focus bằng bàn phím.
    const before = document.createElement("button")
    before.dataset.before = ""
    element.before(before)
    before.focus()
  })
  await page.keyboard.press("Tab")
  await stage(root).evaluate(() =>
    document.querySelector("[data-before]")?.remove()
  )
  await expect(stage(root)).toBeFocused()
}

test("heatmap: phím mũi tên theo hàng và cột, Esc đóng", async ({ page }) => {
  await open(page, "heatmap")
  const map = chart(page, "heatmap")
  await tabInto(page, map)
  await expect(spoken(map)).toHaveText("Mon, 00, Visits 8")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(map)).toHaveText("Mon, 01, Visits 11")
  await page.keyboard.press("ArrowDown")
  await expect(spoken(map)).toHaveText("Tue, 01, Visits 16")
  await expect(mark(map, "1-1")).toHaveAttribute("data-active", "key")
  await expect(tooltip(page)).toContainText("Tue, 01")
  // Hết hàng thì dừng, không nhảy sang hàng sau.
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.press("ArrowLeft")
  await expect(spoken(map)).toHaveText("Tue, 00, Visits 13")
  await page.keyboard.press("End")
  await expect(spoken(map)).toHaveText("Sun, 23, Visits 11")
  await page.keyboard.press("Home")
  await expect(spoken(map)).toHaveText("Mon, 00, Visits 8")
  await page.keyboard.press("Escape")
  await expect(tooltip(page)).toHaveCount(0)
  await expect(spoken(map)).toBeEmpty()
  await expect(stage(map)).toBeFocused()
})

test("heatmap: rê chuột, ô không có số liệu, chênh lệch hai màu", async ({
  page,
}) => {
  await open(page, "heatmap")
  const map = chart(page, "heatmap")
  await mark(map, "6-3").hover()
  await expect(tooltip(page)).toHaveText("Sun, 03VisitsNo data")
  // Chuột không làm trình đọc màn hình đọc lại.
  await expect(spoken(map)).toBeEmpty()
  await page.mouse.move(0, 0)
  await expect(tooltip(page)).toHaveCount(0)
  // Chỉ rê chuột, focus ở ngoài: Esc vẫn đóng.
  await mark(map, "6-3").hover()
  await expect(tooltip(page)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tooltip(page)).toHaveCount(0)

  const change = chart(page, "heatmap", 1)
  const color = (id: string) =>
    mark(change, id).evaluate((element) => element.style.background)
  expect(await color("3-2")).toBe("var(--color-chart-div-neg-3)")
  expect(await color("2-5")).toBe("var(--color-chart-div-pos-3)")
  expect(await color("3-5")).toBe("var(--color-chart-div-mid)")
})

test("heatmap: lịch theo tuần, khung hẹp giữ tuần mới nhất", async ({
  page,
}) => {
  await open(page, "heatmap", 375)
  const calendar = chart(page, "calendar-heatmap")
  // Ngày đầu đã bị cắt khỏi khung: bàn phím chỉ đi qua các tuần đang thấy.
  await tabInto(page, calendar)
  await expect(spoken(calendar)).not.toContainText("Jan")
  await page.keyboard.press("End")
  await expect(spoken(calendar)).toHaveText("Jul 1, 2026, Commits 4")
  // Sang phải một tuần, xuống một ngày.
  await page.keyboard.press("ArrowLeft")
  await expect(spoken(calendar)).toContainText("Jun 24, 2026")
  await page.keyboard.press("ArrowUp")
  await expect(spoken(calendar)).toContainText("Jun 23, 2026")

  // Tiếng Việt, tuần bắt đầu từ thứ Hai: 01/01/2026 là thứ Năm, ô thứ tư của tuần đầu.
  const vi = chart(page, "calendar-heatmap", 1)
  await expect(vi).toContainText("Thứ 2")
  // Tên tháng viết gọn như trong một ngày: "Tháng 10" dài gần bằng bốn tuần, chữ giãn ra là dính vào tháng sau.
  await expect(vi.getByText("thg 6", { exact: true })).toBeVisible()
  await expect(
    vi.getByRole("row", { name: "1 thg 7, 2026 4", exact: true })
  ).toBeAttached()
})

test("chạm: hiện tooltip ở hình vừa chạm, chạm chỗ khác thì đóng", async ({
  browser,
}) => {
  const context = await browser.newContext({ hasTouch: true })
  const page = await context.newPage()
  await open(page, "treemap", 768)
  const map = chart(page, "treemap")
  await mark(map, "1").tap()
  await expect(tooltip(page)).toHaveText("MarketingValue21%Share21%")
  await mark(map, "0").tap()
  await expect(tooltip(page)).toContainText("Engineering")
  await page.getByRole("heading", { name: "Mỗi mục một màu" }).tap()
  await expect(tooltip(page)).toHaveCount(0)
  await context.close()
})

test("scatter chart: phím mũi tên theo trục X, cỡ bong bóng", async ({
  page,
}) => {
  await open(page, "scatter-chart")
  const plot = chart(page, "scatter-chart")
  await expect(plot.locator("[data-mark]")).toHaveCount(45)
  await tabInto(page, plot)
  await expect(spoken(plot)).toHaveText(
    "Product 1, Group Basic, Price $8, Units sold 428"
  )
  await page.keyboard.press("End")
  const price = async () =>
    Number((await spoken(plot).textContent())?.match(/\$(\d+)/)?.[1])
  const last = await price()
  await page.keyboard.press("ArrowLeft")
  expect(await price()).toBeLessThanOrEqual(last)

  const bubbles = chart(page, "scatter-chart", 1).locator("[data-mark]")
  const sizes = await bubbles.evaluateAll((all) =>
    all.map((element) => element.getBoundingClientRect().width)
  )
  // Vẽ từ lớn đến nhỏ; lớn nhất 36.
  expect(sizes).toEqual([...sizes].sort((a, b) => b - a))
  expect(Math.round(sizes[0] ?? 0)).toBe(36)
  // highlight: nhóm khác mờ còn 30%.
  const faded = chart(page, "scatter-chart", 2)
  await expect(mark(faded, "0")).toHaveCSS("opacity", "0.3")
  await expect(mark(faded, "2")).toHaveCSS("opacity", "1")
})

test("radar chart: trỏ một trục thì hiện mọi chuỗi", async ({ page }) => {
  await open(page, "radar-chart")
  const radar = chart(page, "radar-chart")
  await expect(radar.locator("svg")).toHaveCSS("width", "320px")
  await tabInto(page, radar)
  await expect(spoken(radar)).toHaveText(
    "Quality, Our app 88, Market average 72"
  )
  await page.keyboard.press("ArrowRight")
  await expect(spoken(radar)).toHaveText("Speed, Our app 74, Market average 86")
  await expect(radar.locator('[data-with="1"][data-active="key"]')).toHaveCount(
    3
  )
})

test("activity gauge: bốn cỡ, cung đúng tỉ lệ", async ({ page }) => {
  await open(page, "activity-gauge")
  for (const [n, size] of [160, 200, 240, 280].entries())
    await expect(stage(chart(page, "activity-gauge", n))).toHaveCSS(
      "width",
      `${size}px`
    )
  const gauge = chart(page, "activity-gauge")
  await mark(gauge, "rings").hover()
  await expect(tooltip(page)).toHaveText("TodayMove84%Exercise70%Stand58%")
  // Cung thứ ba: 7 trên 12.
  const part = await gauge
    .locator("circle[stroke-dasharray]")
    .nth(2)
    .evaluate((circle: SVGCircleElement) => {
      const [arc = 0, length = 1] = (
        circle.getAttribute("stroke-dasharray") ?? ""
      )
        .split(" ")
        .map(Number)
      return arc / length
    })
  expect(part).toBeCloseTo(7 / 12, 3)
})

test("treemap: diện tích ô theo giá trị, phủ kín khung", async ({ page }) => {
  await open(page, "treemap")
  const map = chart(page, "treemap")
  const areas = await map.locator("[data-mark]").evaluateAll((all) =>
    all.map((element) => {
      const box = element.getBoundingClientRect()
      return box.width * box.height
    })
  )
  const frame = (await stage(map).boundingBox())!
  const total = frame.width * frame.height
  for (const [i, share] of [32, 21, 15, 11, 8, 6, 4, 3].entries())
    expect((areas[i] ?? 0) / total).toBeCloseTo(share / 100, 2)
})

test("funnel chart: tỉ lệ giữ lại, khung hẹp thành thanh ngang", async ({
  page,
}) => {
  await open(page, "funnel-chart")
  const funnel = chart(page, "funnel-chart")
  await expect(
    funnel.getByRole("row", { name: "Signed up 5,010 39% 39%" })
  ).toBeAttached()
  await expect(
    funnel.getByRole("row", { name: "Retained 630 65% 5%" })
  ).toBeAttached()
  const place = async (id: string) => (await mark(funnel, id).boundingBox())!
  // Cột đứng cạnh nhau.
  expect((await place("1")).x).toBeGreaterThan((await place("0")).x)
  expect((await place("1")).y).toBe((await place("0")).y)
  await page.setViewportSize({ width: 375, height: 900 })
  expect((await place("1")).x).toBe((await place("0")).x)
  expect((await place("1")).y).toBeGreaterThan((await place("0")).y)
})

test("sankey chart: trỏ vào nút thì làm nổi dải của nút", async ({ page }) => {
  await open(page, "sankey-chart")
  const flow = chart(page, "sankey-chart")
  const ribbons = flow.locator("path[data-mark]")
  await expect(ribbons).toHaveCount(14)
  await expect(ribbons.first()).toHaveCSS("opacity", "0.28")
  // node-0 là Organic search: ba dải đi ra, các dải khác mờ đi.
  await mark(flow, "node-0").hover()
  await expect(tooltip(page)).toHaveText("Organic searchTotal480Share48%")
  await expect(flow.locator("path[data-active]")).toHaveCount(3)
  await expect(flow.locator("path[data-active]").first()).toHaveCSS(
    "opacity",
    "0.5"
  )
  await expect(flow.locator("path:not([data-active])").first()).toHaveCSS(
    "opacity",
    "0.12"
  )
  await page.mouse.move(0, 0)
  await tabInto(page, flow)
  await expect(spoken(flow)).toContainText("Organic search")
})

test("map chart: tên nước theo ngôn ngữ, điểm nhỏ, Việt Nam đủ hai quần đảo", async ({
  page,
}) => {
  await open(page, "map-chart")
  const world = chart(page, "world-map-chart")
  await tabInto(page, world)
  // Phím mũi tên đi từ nước có số lớn nhất.
  await expect(spoken(world)).toHaveText("United States, Sessions 4,200")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(world)).toHaveText("Vietnam, Sessions 3,800")
  // Singapore quá nhỏ để vẽ hình: là một điểm vẫn trỏ được.
  await mark(world, "SG").hover()
  await expect(tooltip(page)).toHaveText("SingaporeSessions1,900")
  await expect(
    chart(page, "world-map-chart", 1).getByRole("row", {
      name: "Nhật Bản +18%",
    })
  ).toBeAttached()

  const vietnam = chart(page, "vietnam-map-chart")
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(vietnam.getByText("Quần đảo Hoàng Sa")).toBeVisible()
    await expect(vietnam.getByText("Quần đảo Trường Sa")).toBeVisible()
  }
  await expect(
    vietnam.getByRole("row", { name: "TP. Hồ Chí Minh 4.300" })
  ).toBeAttached()
})

test("bar list: xếp hạng, link, bấm để lọc", async ({ page }) => {
  await open(page, "bar-list")
  const pages = page.getByRole("list", { name: "Views by page" })
  await expect(pages.getByRole("listitem")).toHaveText([
    "/pricing4,520",
    "/docs/getting-started2,712",
    "/blog/design-tokens1,356",
    "/changelog452",
    "/contact226",
  ])
  await expect(
    page
      .getByRole("list", { name: "Visits by source" })
      .getByRole("link", { name: "Newsletter" })
  ).toHaveAttribute("href", "#newsletter")
  // Cả hàng bấm được, kể cả con số (vùng bấm của nút phủ lên nên bấm theo toạ độ).
  const japan = page
    .getByRole("list", { name: "Sessions by country" })
    .getByRole("listitem")
    .filter({ hasText: "Japan" })
  await japan.scrollIntoViewIfNeeded()
  const number = (await japan.getByText("2,460").boundingBox())!
  await page.mouse.click(number.x + number.width / 2, number.y + 8)
  await expect(page.getByText("Showing details for Japan")).toBeVisible()
  await expect(japan.getByRole("button", { name: "Japan" })).toBeFocused()
})

test("category bar, bullet chart, delta bar: tỉ lệ và tên đọc", async ({
  page,
}) => {
  await open(page, "category-bar")
  const storage = chart(page, "category-bar")
  await mark(storage, "photos").hover()
  await expect(tooltip(page)).toHaveText("Photos · 42 GB")
  const score = chart(page, "category-bar", 1)
  const [bar, needle] = [
    (await stage(score).boundingBox())!,
    (await mark(score, "marker").boundingBox())!,
  ]
  expect((needle.x + needle.width / 2 - bar.x) / bar.width).toBeCloseTo(0.62, 2)

  await open(page, "bullet-chart")
  const revenue = page.getByRole("meter", { name: "Revenue" }).first()
  await expect(revenue).toHaveAttribute("aria-valuenow", "68")
  await expect(revenue).toHaveAttribute("aria-valuetext", "68 of target 85")

  await open(page, "delta-bar")
  const social = page.getByRole("listitem").filter({ hasText: "Social−" })
  await expect(social).toContainText("−27%")
  // Giảm: thanh nằm bên trái mốc 0, dài 27/50 của nửa thanh.
  const track = (await social.locator('[data-slot="delta-bar"]').boundingBox())!
  const fill = (await social
    .locator('[data-slot="delta-bar"] > span')
    .first()
    .boundingBox())!
  expect(fill.width / (track.width / 2)).toBeCloseTo(27 / 50, 2)
  expect(fill.x + fill.width).toBeCloseTo(track.x + track.width / 2, 0)
})

test("tracker: số ô theo bề rộng, chữ trạng thái", async ({ page }) => {
  await open(page, "tracker")
  const uptime = chart(page, "tracker")
  const blocks = uptime.locator("[data-mark]:visible")
  await expect(blocks).toHaveCount(90)
  await mark(uptime, "33").hover()
  await expect(tooltip(page)).toHaveText("Oct 27 · Outage, 42 minutes")
  await expect(
    chart(page, "tracker", 1).getByRole("row", { name: "Deploy 416 Failed" })
  ).toBeAttached()
  // Khung đổi cỡ: ô đang trỏ đã bị ẩn nên tooltip đóng theo.
  await page.setViewportSize({ width: 375, height: 900 })
  await expect(blocks).toHaveCount(30)
  await expect(tooltip(page)).toHaveCount(0)
  // Bàn phím bắt đầu từ ô đầu tiên đang thấy, không phải ô đã ẩn.
  await tabInto(page, uptime)
  await expect(spoken(uptime)).toHaveText("Nov 23 · Operational")
})

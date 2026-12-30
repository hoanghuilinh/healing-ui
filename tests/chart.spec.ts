import { expect, test, type Locator, type Page } from "@playwright/test"

import { seconds } from "./hard-mode"
import { ready } from "./hydrated"

// Biểu đồ có trục (Recharts) và Chart card: số đo Figma, tooltip chuột và bàn phím, chú thích bật tắt, mốc trục tròn,
// khung hẹp, làm nổi một chuỗi, nhãn theo valueFormatter, chữ theo ngôn ngữ. Biểu đồ HTML, SVG ở chart-marks.spec.ts.

const open = async (page: Page, slug: string, width = 1440) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(`/docs/components/${slug}`)
  await ready(page)
}
const chart = (page: Page, slot: string, n = 0) =>
  page.locator(`[data-slot="${slot}"]`).nth(n)
const ticks = (root: Locator, axis: "x" | "y") =>
  root.locator(`.recharts-${axis}Axis-tick-labels text`)
const frame = (root: Locator) => root.locator('[data-slot="chart-container"]')

/** Rê chuột tới một điểm trong khung biểu đồ, tính theo phần của khung, rồi trả về tooltip. */
const hover = async (page: Page, root: Locator, x: number, y = 0.4) => {
  await root.scrollIntoViewIfNeeded()
  const box = (await frame(root).boundingBox())!
  await page.mouse.move(box.x + box.width * x, box.y + box.height * y)
  const tip = root.locator('[data-slot="chart-tooltip"]')
  await expect(tip).toBeVisible()
  return tip
}

test("area chart: khung, trục và bảng số liệu", async ({ page }) => {
  await open(page, "area-chart")
  const area = chart(page, "area-chart")
  await expect(frame(area)).toHaveCSS("height", "262px")
  await expect(ticks(area, "y")).toHaveText([
    "0",
    "1,000",
    "2,000",
    "3,000",
    "4,000",
  ])
  await expect(ticks(area, "x")).toHaveCount(12)
  const curve = area.locator(".recharts-area-curve").first()
  await expect(curve).toHaveAttribute("stroke", "var(--color-chart-1)")
  await expect(curve).toHaveAttribute("stroke-width", "2")
  await expect(area.getByRole("row")).toHaveCount(13)
  await expect(
    area.getByRole("row", { name: "Aug 2,903 2,012 1,700" })
  ).toBeAttached()
  // 100%: trục là phần trăm, bảng vẫn giữ số thật.
  const percent = chart(page, "area-chart", 2)
  await expect(ticks(percent, "y")).toHaveText([
    "0%",
    "25%",
    "50%",
    "75%",
    "100%",
  ])
  await expect(
    percent.getByRole("row", { name: "Aug 2,903 2,012 1,700" })
  ).toBeAttached()
})

test("line chart: tooltip bằng chuột và bàn phím", async ({ page }) => {
  await open(page, "line-chart")
  const marks = page.locator('[data-slot="line-chart"]', {
    hasText: "Forecast",
  })
  const tip = await hover(page, marks, 0.4)
  // Kỳ so sánh ghi tên hiển thị, không lộ khoá dữ liệu.
  await expect(tip).toContainText("Last year")
  await expect(tip).not.toContainText("previous")
  await page.mouse.move(0, 0)

  const line = chart(page, "line-chart")
  await line.getByRole("application", { name: /Website visits/ }).focus()
  await expect(async () => {
    await page.keyboard.press("ArrowRight")
    await expect(line.locator('[data-slot="chart-tooltip"]')).toBeVisible({
      timeout: 500,
    })
  }).toPass()
  await expect(line.locator('[data-slot="chart-tooltip"]')).toContainText(
    "Organic"
  )
})

test("biểu đồ có trục: Esc đóng tooltip, sang điểm khác thì hiện lại", async ({
  page,
}) => {
  await open(page, "line-chart")
  // Đếm Esc lọt ra ngoài biểu đồ (Dialog nghe ở document).
  await page.evaluate(() => {
    document.body.dataset.esc = "0"
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape")
        document.body.dataset.esc = String(
          Number(document.body.dataset.esc) + 1
        )
    })
  })
  const escapes = (count: number) =>
    expect(page.locator("body")).toHaveAttribute("data-esc", String(count))
  const line = chart(page, "line-chart")
  // Focus không nằm trong biểu đồ, chỉ rê chuột.
  const tip = await hover(page, line, 0.4)
  const heading = await tip.locator("div").first().textContent()
  await page.keyboard.press("Escape")
  await expect(tip).toHaveCount(0)
  await escapes(0)
  // Chuột rung trong cùng một điểm thì vẫn đóng.
  const box = (await frame(line).boundingBox())!
  const y = box.y + box.height * 0.4
  await page.mouse.move(box.x + box.width * 0.4 + 2, y)
  await expect(tip).toHaveCount(0)
  await page.keyboard.press("Escape")
  await escapes(1)
  await page.mouse.move(box.x + box.width * 0.6, y)
  await expect(tip).toBeVisible()
  await expect(tip.locator("div").first()).not.toHaveText(heading!)
  await page.mouse.move(0, 0)
  await expect(tip).toHaveCount(0)
  // Quay lại điểm đã đóng: hiện bình thường.
  await expect(await hover(page, line, 0.4)).toContainText(heading!)
})

test("line chart: chú thích bật tắt chuỗi, giữ màu và giữ lại một chuỗi", async ({
  page,
}) => {
  await open(page, "line-chart")
  const line = chart(page, "line-chart")
  const curves = line.locator(".recharts-line-curve")
  await expect(curves).toHaveCount(3)
  const organic = line.getByRole("button", { name: "Organic" })
  const paid = line.getByRole("button", { name: "Paid" })
  const referral = line.getByRole("button", { name: "Referral" })
  await organic.click()
  await expect(organic).toHaveAttribute("aria-pressed", "false")
  await expect(curves).toHaveCount(2)
  await expect(curves.first()).toHaveAttribute("stroke", "var(--color-chart-2)")
  await paid.click()
  await expect(curves).toHaveCount(1)
  await referral.click()
  await expect(referral).toHaveAttribute("aria-pressed", "true")
  await expect(curves).toHaveCount(1)
  await organic.click()
  await expect(curves).toHaveCount(2)
})

test("bar chart: nằm ngang, nhãn tổng, làm nổi một chuỗi", async ({ page }) => {
  await open(page, "bar-chart")
  // Trục đủ tròn mà không thừa.
  const countries = page.locator('[data-slot="bar-chart"]', {
    hasText: "Vietnam",
  })
  await expect(ticks(countries, "x")).toHaveText([
    "0",
    "500",
    "1,000",
    "1,500",
    "2,000",
    "2,500",
  ])
  // Cột chồng: nhãn trên đầu cột là tổng, 2,890 + 2,338 + 1,200 = 6,428.
  await expect(
    chart(page, "bar-chart", 1).getByText("6.4K", { exact: true })
  ).toBeVisible()
  // highlight: chuỗi khác mờ còn 30%.
  const bars = chart(page, "bar-chart", 3).locator(".recharts-bar-rectangles")
  await expect(bars).toHaveCount(3)
  await expect(bars.nth(0).locator("g[opacity]").first()).toHaveAttribute(
    "opacity",
    "1"
  )
  await expect(bars.nth(1).locator("g[opacity]").first()).toHaveAttribute(
    "opacity",
    "0.3"
  )
})

test("combo chart: hai trục cùng số mốc nên trùng đường lưới", async ({
  page,
}) => {
  await open(page, "combo-chart")
  const combo = page.locator('[data-slot="combo-chart"]', {
    hasText: "Conversion rate",
  })
  await expect(ticks(combo, "y")).toHaveText([
    "0",
    "1,000",
    "2,000",
    "3,000",
    "4,000",
    "0%",
    "6%",
    "12%",
    "18%",
    "24%",
  ])
})

test("donut chart, spark chart: cỡ, số lát, tên đọc", async ({ page }) => {
  await open(page, "donut-chart")
  const donut = chart(page, "donut-chart")
  await expect(frame(donut)).toHaveCSS("height", "200px")
  await expect(donut.locator(".recharts-pie-sector")).toHaveCount(5)
  await expect(
    donut.getByRole("row", { name: "Mobile web 310 31%" })
  ).toBeAttached()

  await open(page, "spark-chart")
  const spark = page.getByRole("img", { name: "Up over 7 days" }).first()
  await expect(spark).toHaveCSS("width", "80px")
  await expect(spark).toHaveCSS("height", "32px")
})

test("waterfall chart: tổng tự cộng, tooltip, nhãn theo valueFormatter", async ({
  page,
}) => {
  await open(page, "waterfall-chart")
  const cash = chart(page, "waterfall-chart")
  await expect(frame(cash)).toHaveCSS("height", "262px")
  await expect(cash.getByRole("row", { name: /^Start/ })).toHaveText(
    "StartTotal4,200"
  )
  await expect(cash.getByRole("row", { name: /^Refunds/ })).toHaveText(
    "Refunds−4006,500"
  )
  await expect(cash.getByRole("row", { name: /^End/ })).toHaveText(
    "EndTotal3,400"
  )
  const tip = await hover(page, cash, 0.5)
  await expect(tip).toContainText("Running total")

  // Chi phí: tăng là xấu nên cột tăng màu đỏ, cột giảm màu xanh; nhãn có đơn vị và dấu.
  const cost = chart(page, "waterfall-chart", 2)
  const swatch = (name: string) =>
    cost
      .locator('[data-slot="chart-legend"] li', { hasText: name })
      .locator("[aria-hidden]")
  await expect(swatch("Increase")).toHaveAttribute(
    "style",
    /--color-chart-negative/
  )
  await expect(swatch("Decrease")).toHaveAttribute(
    "style",
    /--color-chart-positive/
  )
  for (const text of ["$82k", "+$18k", "−$21k", "$76k"])
    await expect(cost.locator("svg").getByText(text)).toBeVisible()
})

test("histogram: khoảng tròn, trung bình, tỉ lệ cộng đủ", async ({ page }) => {
  await open(page, "histogram")
  const raw = chart(page, "histogram")
  await expect(raw.locator("svg").getByText("Mean 197 ms")).toBeVisible()
  const counts = await raw
    .locator("tbody tr td:first-of-type")
    .allTextContents()
  // 240 số đo, mỗi số nằm trong đúng một khoảng.
  expect(counts.map(Number).reduce((a, b) => a + b, 0)).toBe(240)
  await expect(
    raw.getByRole("row", { name: "100 ms – 125 ms 19 7.9%" })
  ).toBeAttached()
  const tip = await hover(page, raw, 0.15, 0.8)
  await expect(tip).toContainText("Requests")
  await expect(tip).toContainText("Share")
})

test("box plot: năm số thống kê, ngoại lai, nhóm ít mẫu hiện từng điểm", async ({
  page,
}) => {
  await open(page, "box-plot")
  const delivery = chart(page, "box-plot")
  await expect(delivery.getByRole("row", { name: /^North/ })).toHaveText(
    "North1.52.43.145.8None480"
  )
  await expect(delivery.getByRole("row", { name: /^South/ })).toHaveText(
    "South0.81.52.234.45.6, 6.1640"
  )
  const tip = await hover(page, delivery, 0.15)
  await expect(tip).toContainText("Median")
  await expect(tip).toContainText("480")

  const scores = chart(page, "box-plot", 1)
  // Tứ phân vị nội suy như QUARTILE.INC của Excel.
  await expect(
    scores.getByRole("row", { name: "Sales Web 40 46.75 54.5 62.25 70 94 40" })
  ).toBeAttached()
  // Số thô: 5 hộp, còn nhóm Pilot trên App (4 mẫu) là 4 điểm; thêm 3 ngoại lai của Web.
  await expect(scores.locator("svg circle")).toHaveCount(7)
})

test("candlestick chart: nến tăng rỗng, nến giảm đặc, đổi màu theo thị trường", async ({
  page,
}) => {
  await open(page, "candlestick-chart")
  const price = chart(page, "candlestick-chart")
  await expect(price.getByRole("row")).toHaveCount(21)
  await expect(price.getByRole("row", { name: /^Nov 10/ })).toHaveText(
    "Nov 10167.5173.8164.6171.9Up +2.63%"
  )
  // Trục giá không bắt đầu từ 0.
  await expect(ticks(price, "y").first()).toHaveText("160")
  const legend = (n: number, name: string) =>
    chart(page, "candlestick-chart", n)
      .locator('[data-slot="chart-legend"] li', { hasText: name })
      .locator("[aria-hidden]")
  await expect(legend(0, "Up")).toHaveAttribute("style", /chart-positive/)
  await expect(legend(3, "Up")).toHaveAttribute("style", /chart-negative/)
  const tip = await hover(page, price, 0.5)
  for (const text of ["Open", "High", "Low", "Close"])
    await expect(tip).toContainText(text)
})

/** Khung của từng hình trong hàng khối lượng, tính từ mép trên của vùng vẽ. */
const volumeBars = (root: Locator) =>
  root
    .locator('path.recharts-rectangle[fill="var(--color-chart-neutral)"]')
    .evaluateAll((bars) =>
      bars.map((bar) => {
        const { x, width, top, bottom, height } = bar.getBoundingClientRect()
        return { middle: x + width / 2, top, bottom, height }
      })
    )

test("candlestick chart: hàng khối lượng riêng, cùng trục X và tooltip với nến", async ({
  page,
}) => {
  await open(page, "candlestick-chart")
  const price = page
    .locator("section[aria-labelledby=volume]")
    .locator('[data-slot="candlestick-chart"]')
  await price.scrollIntoViewIfNeeded()
  // Vùng giá vẫn cao như biểu đồ không có khối lượng, hàng khối lượng là phần thêm 72.
  await expect(frame(price)).toHaveCSS("height", "334px")
  await expect(frame(chart(page, "candlestick-chart"))).toHaveCSS(
    "height",
    "262px"
  )
  await expect(ticks(price, "y")).toHaveText([
    "160",
    "170",
    "180",
    "190",
    "200",
  ])
  for (const text of ["Volume", "75M"])
    await expect(price.locator("svg").getByText(text)).toBeVisible()

  const bars = await volumeBars(price)
  expect(bars).toHaveLength(20)
  const wicks = await price
    .locator('svg g[stroke^="var(--color-chart-"] > line')
    .evaluateAll((lines) =>
      lines.map((line) => {
        const { x, width, bottom } = line.getBoundingClientRect()
        return { middle: x + width / 2, bottom }
      })
    )
  expect(wicks).toHaveLength(20)
  const lowest = Math.max(...wicks.map((wick) => wick.bottom))
  bars.forEach((bar, index) => {
    // Mỗi cột thẳng dưới cây nến của nó và không chạm vùng giá.
    expect(Math.abs(bar.middle - wicks[index]!.middle)).toBeLessThan(1)
    expect(bar.top).toBeGreaterThan(lowest + 20)
    expect(Math.abs(bar.bottom - bars[0]!.bottom)).toBeLessThan(0.1)
  })
  // 72,4 trên thang 75 cao 44 px; 24,8 là phiên ít nhất.
  const heights = bars.map((bar) => bar.height)
  expect(Math.max(...heights)).toBeCloseTo((72.4 / 75) * 44, 1)
  expect(heights.indexOf(Math.max(...heights))).toBe(13)
  expect(Math.min(...heights)).toBeCloseTo((24.8 / 75) * 44, 1)

  await expect(price.getByRole("row", { name: /^Nov 10/ })).toHaveText(
    "Nov 10167.5173.8164.6171.9Up +2.63%68.3M"
  )
  await expect(
    price.getByRole("columnheader", { name: "Volume" })
  ).toBeAttached()
  // Trỏ vào hàng khối lượng cũng ra tooltip của phiên đó.
  const tip = await hover(page, price, 0.99, 0.85)
  await expect(tip).toContainText("Nov 27")
  await expect(tip).toContainText("Volume49.8M")
})

test("candlestick chart: khối lượng thiếu, trống, tắt trục, cách viết riêng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.goto("/review/candlestick-chart")
  await ready(page)
  const at = (name: string) =>
    page.getByRole("region", { name, exact: true }).getByRole("figure")

  // Phiên không có số liệu: không vẽ cột, tooltip và bảng nói rõ; phiên bằng 0 vẫn ghi 0.
  const partial = at("thiếu một phiên")
  await expect(frame(partial)).toHaveCSS("height", "334px")
  await expect(partial.getByRole("row", { name: /^Tue/ })).toHaveText(/%0$/)
  await expect(partial.getByRole("row", { name: /^Wed/ })).toHaveText(
    /%No data$/
  )
  await expect.poll(() => volumeBars(partial)).toHaveLength(2)
  const tip = await hover(page, partial, 0.65)
  await expect(tip).toContainText("Wed")
  await expect(tip).toContainText("VolumeNo data")

  for (const name of ["không có số liệu", "không bật"]) {
    const plain = at(name)
    await expect(frame(plain)).toHaveCSS("height", "262px")
    await expect(plain.getByRole("columnheader")).toHaveCount(6)
    await expect(plain.locator("svg").getByText("Volume")).toHaveCount(0)
    expect(await volumeBars(plain)).toHaveLength(0)
  }

  const bare = at("bỏ trục và lưới")
  await expect(bare.locator("svg").getByText("Volume")).toBeVisible()
  await expect(bare.locator("svg").getByText("3M")).toHaveCount(0)
  await expect(bare.locator(".recharts-cartesian-grid")).toHaveCount(0)
  await expect(
    bare.locator('svg line[stroke="var(--color-border-secondary)"]')
  ).toHaveCount(0)

  // Chiều cao tự đặt thắng chiều cao có sẵn; vùng giá co lại, hàng khối lượng giữ nguyên.
  const own = at("cách viết riêng")
  await expect(frame(own)).toHaveCSS("height", "320px")
  await expect(own.locator("svg").getByText("3000k lots")).toBeVisible()
  await expect(own.getByRole("row", { name: /^Mon/ })).toHaveText(/1200k lots$/)
  expect((await volumeBars(own)).at(-1)!.height).toBeCloseTo((2.9 / 3) * 44, 1)

  const viet = at("tiếng Việt")
  await expect(viet.locator("svg").getByText("Khối lượng")).toBeVisible()
  await expect(viet.locator("svg").getByText("3 Tr")).toBeVisible()
  await expect(viet.getByRole("row", { name: /^Mon/ })).toHaveText(/1,2\sTr$/)

  // Khung hẹp: chiều cao có sẵn thấp hơn, chiều cao tự đặt giữ nguyên ở mọi bề rộng, cả ở biểu đồ không dùng Recharts.
  const scatter = at("điểm rời").locator('[class*="--chart-height"]')
  await expect(scatter).toHaveCSS("height", "320px")
  await page.setViewportSize({ width: 375, height: 900 })
  await expect(frame(partial)).toHaveCSS("height", "294px")
  await expect(frame(at("không bật"))).toHaveCSS("height", "222px")
  await expect(frame(own)).toHaveCSS("height", "320px")
  await expect(scatter).toHaveCSS("height", "320px")
})

test("chart: tự ghép với Recharts, chữ và số theo ngôn ngữ", async ({
  page,
}) => {
  await open(page, "chart")
  const money = page.getByRole("application", { name: /Money in and out/ })
  await expect(money.locator(".recharts-bar-rectangle")).toHaveCount(12)
  await expect(money).toContainText("−$30k")

  const line = chart(page, "line-chart")
  await expect(ticks(line, "y").last()).toHaveText("4.000")
  await expect(line.locator("svg").getByText("Mục tiêu")).toBeVisible()
  await expect(
    line.getByRole("columnheader", { name: "Danh mục" })
  ).toBeAttached()
  await expect(
    chart(page, "donut-chart").getByRole("columnheader", { name: "Tỉ lệ" })
  ).toBeAttached()
})

test("chart card: đổi kỳ, tải lại, giữ chiều cao, đọc trạng thái", async ({
  page,
}) => {
  await open(page, "chart-card")
  const visits = page.getByRole("region", { name: "Website visits" })
  await expect(visits).toContainText("84,502")
  await visits.getByRole("radio", { name: "3 months" }).click()
  await expect(visits.getByRole("row")).toHaveCount(4)
  // Bảng số liệu nằm ngoài vùng status, không bị đọc cả bảng khi biểu đồ hiện ra.
  await expect(visits.getByRole("status")).toBeEmpty()

  const orders = page.getByRole("region", { name: "Orders" })
  const status = orders.getByRole("status")
  await expect(status).toContainText("Couldn’t load data")
  const before = (await orders.boundingBox())!.height
  await orders.getByRole("button", { name: "Try again" }).click()
  await expect(orders).toHaveAttribute("aria-busy", "true")
  // Nút vừa bấm đã mất: focus ở lại trong thẻ.
  await expect(orders.locator('[data-slot="chart-card-content"]')).toBeFocused()
  await expect(status).toContainText("Loading chart")
  expect((await orders.boundingBox())!.height).toBe(before)
  await expect(orders.locator('[data-slot="bar-chart"]')).toBeVisible()
  await expect(status).toBeEmpty()
  expect(
    Math.abs((await orders.boundingBox())!.height - before)
  ).toBeLessThanOrEqual(1)
})

test("biểu đồ có trục: khung hẹp", async ({ page }) => {
  await open(page, "area-chart", 375)
  const area = chart(page, "area-chart")
  await expect(frame(area)).toHaveCSS("height", "222px")
  // 12 tháng không đủ chỗ: chỉ ghi đầu và cuối.
  await expect(ticks(area, "x")).toHaveText(["Jan", "Dec"])
  // 4 vùng thì đủ chỗ: ghi hết.
  await open(page, "box-plot", 375)
  await expect(ticks(chart(page, "box-plot"), "x")).toHaveText([
    "North",
    "Central",
    "South",
    "Islands",
  ])
})

// Nhãn của cột đang trỏ là viên thuốc đè lên hàng nhãn trục X: phải đọc trọn, nằm trong biểu đồ, nhãn bị nó đè thì ẩn.
for (const width of [1440, 375])
  test(`biểu đồ có trục: nhãn của cột đang trỏ đọc trọn, không chồng lên nhãn khác (${width} px)`, async ({
    page,
  }) => {
    test.setTimeout(seconds(60))
    for (const slug of [
      "line-chart",
      "area-chart",
      "bar-chart",
      "candlestick-chart",
    ]) {
      await open(page, slug, width)
      const root = chart(page, slug)
      const seen = new Set<string>()
      for (const x of [0.2, 0.35, 0.5, 0.7, 0.9, 0.985]) {
        await hover(page, root, x)
        await expect
          .poll(
            () =>
              root.evaluate((el) => {
                const pill = el.querySelector(
                  "[data-slot=chart-active-label] span"
                )!
                const p = pill.getBoundingClientRect()
                const f = el
                  .querySelector("[data-slot=chart-container]")!
                  .getBoundingClientRect()
                return {
                  cut: pill.scrollWidth > pill.clientWidth,
                  out: p.left < f.left - 0.5 || p.right > f.right + 0.5,
                  under: [
                    ...el.querySelectorAll(".recharts-xAxis-tick-labels text"),
                  ]
                    .filter((t) => {
                      const q = t.getBoundingClientRect()
                      return q.right > p.left + 1 && q.left < p.right - 1
                    })
                    .map((t) => t.textContent),
                }
              }),
            `${slug}, trỏ ở ${x}`
          )
          .toEqual({ cut: false, out: false, under: [] })
        seen.add(
          await root.locator("[data-slot=chart-active-label] span").innerText()
        )
      }
      expect(seen.size, slug).toBeGreaterThan(3)
    }
  })

// Thiếu chỗ thì bỏ bớt nhãn: tháng, ngày không bị cắt còn "J…", hai nhãn không chen nhau.
test("biểu đồ có trục: nhãn trục X đọc trọn và cách nhau ở mọi bề rộng", async ({
  page,
}) => {
  test.setTimeout(seconds(90))
  for (const slug of [
    "line-chart",
    "bar-chart",
    "combo-chart",
    "candlestick-chart",
    "waterfall-chart",
  ]) {
    await open(page, slug, 390)
    for (const width of [390, 600, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      await expect
        .poll(
          () =>
            page
              .locator(
                "section[aria-labelledby=examples] [data-slot=chart-container]"
              )
              .evaluateAll((charts) =>
                charts.map((el) => {
                  const labels = [
                    ...el.querySelectorAll(".recharts-xAxis-tick-labels text"),
                  ]
                    .map((t) => ({
                      text: t.textContent ?? "",
                      box: t.getBoundingClientRect(),
                    }))
                    .filter((t) => t.box.width > 0)
                    .sort((a, b) => a.box.left - b.box.left)
                  const svg = el.querySelector(".recharts-surface")
                  return {
                    // Đổi cỡ màn thì biểu đồ vẽ lại sau một nhịp: chờ hình rộng bằng khung rồi mới đo nhãn.
                    drawn:
                      Math.abs(
                        (svg?.getBoundingClientRect().width ?? 0) -
                          el.clientWidth
                      ) < 2 && labels.length > 1,
                    cut: labels.filter((t) => t.text.includes("…")).length,
                    tight: labels.filter(
                      (t, i) =>
                        i > 0 && t.box.left - labels[i - 1].box.right < 8
                    ).length,
                  }
                })
              )
              .then((all) => [
                all.length > 0,
                ...all.filter((c) => !c.drawn || c.cut || c.tight),
              ]),
          `${slug} ở ${width} px`
        )
        .toEqual([true])
    }
  }
})

test("biểu đồ có trục: chú thích ở điểm cuối lật sang trái đường kẻ, vẫn đọc được", async ({
  page,
}) => {
  await page.goto("/review/long-text/wide")
  await ready(page)
  for (const kind of ["sentence", "word"]) {
    const root = page.locator(`[data-case="${kind}/area-chart"]`)
    const chip = root.locator("[data-slot=chart-annotation] span")
    // Trang thử có hàng trăm component, biểu đồ vẽ sau cùng: máy bận thì tới muộn.
    await expect(chip).toBeVisible({ timeout: 15_000 })
    const at = await chip.evaluate((el) => {
      const c = el.getBoundingClientRect()
      const plot = el
        .closest("svg")!
        .querySelector(".recharts-cartesian-grid")!
        .getBoundingClientRect()
      return {
        inside: c.left >= plot.left - 1 && c.right <= plot.right + 1,
        width: c.width,
      }
    })
    expect(at.inside).toBe(true)
    expect(at.width).toBeGreaterThan(200)
  }
})

// Recharts ghi màu xám mặc định (#666, #808080) thẳng vào style của chữ nên class không đè được, và axe không đo
// chữ trong svg: đo màu thật của mọi chữ với nền trang.
for (const theme of ["light", "dark"] as const)
  test(`chữ trong biểu đồ đủ tương phản (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    for (const slug of ["chart", "area-chart", "line-chart", "bar-chart"]) {
      await open(page, slug)
      const marks = page.locator("main svg text")
      // Biểu đồ vẽ sau khi đo khung: máy bận thì chữ tới muộn hơn trang.
      await expect
        .poll(() => marks.count(), { message: slug })
        .toBeGreaterThan(10)
      const texts = await marks.evaluateAll((nodes) => {
        const canvas = new OffscreenCanvas(1, 1).getContext("2d", {
          willReadFrequently: true,
        })!
        const luminance = (color: string) => {
          canvas.fillStyle = color
          canvas.fillRect(0, 0, 1, 1)
          const [r, g, b] = [...canvas.getImageData(0, 0, 1, 1).data].map(
            (v) => {
              const c = v / 255
              return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
            }
          )
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const surface = luminance(
          getComputedStyle(document.body).backgroundColor
        )
        return nodes
          .filter((node) => node.textContent && node.getClientRects().length)
          .map((node) => {
            const text = luminance(getComputedStyle(node).fill)
            const [low, high] = [text, surface].sort((a, b) => a - b)
            return {
              text: node.textContent,
              ratio: (high + 0.05) / (low + 0.05),
            }
          })
      })
      expect(texts.length, slug).toBeGreaterThan(10)
      expect(
        texts.filter(({ ratio }) => ratio < 4.5),
        slug
      ).toEqual([])
    }
  })

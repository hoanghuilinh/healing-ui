import { expect, test, type Locator, type Page } from "@playwright/test"

import { background, token } from "./colors"
import { seconds } from "./hard-mode"
import { ready } from "./hydrated"

// Trang /review/empty-data vẽ mọi component nhận danh sách lúc chưa có gì, có một phần tử, toàn số 0, ô trống: đang tải, tài khoản
// mới, lọc không ra kết quả. Không component nào được hỏng, và hình vẽ ra vẫn phải đúng nghĩa.

/** Giá trị hỏng lọt ra chữ hay thuộc tính. */
const BAD = /\bNaN\b|-?Infinity|\bundefined\b|\bnull\b|Invalid Date|\[object/
  .source

/** Một ca: tên component, rồi tên bộ dữ liệu. */
const at = (page: Page, component: string, data: string) =>
  page.locator(`[data-case="${component} · ${data}"]`)

/**
 * Mở trang và đợi mọi biểu đồ vẽ xong. Recharts chỉ vẽ sau khi đo khung, máy chậm mất vài giây; không đợi thì chỗ tìm hình sẽ hụt,
 * còn chỗ đòi "không có hình nào" lại đạt khi chưa có gì để xem.
 */
async function open(page: Page, width = 1280) {
  const slow = { timeout: 20_000 }
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/review/empty-data")
  await ready(page)
  await expect(
    page.locator(".recharts-responsive-container:has(.recharts-surface)")
  ).not.toHaveCount(0, slow)
  await expect(
    page.locator(".recharts-responsive-container:not(:has(.recharts-surface))")
  ).toHaveCount(0, slow)
  await expect(
    at(page, "donut-chart", "one").locator(".recharts-sector")
  ).toBeVisible(slow)
}

/** Các ca hỏng và giá trị hỏng đang thấy trên trang, cả trong khung nổi. */
const broken = (page: Page) =>
  page.evaluate((source) => {
    const bad = new RegExp(source)
    const found: string[] = []
    const roots = document.querySelectorAll<HTMLElement>(
      "[data-case], [data-base-ui-portal]"
    )
    for (const root of roots) {
      const name = root.dataset.case ?? "khung nổi"
      const crash = root.querySelector("[data-crashed]")
      if (crash) found.push(`${name}: ${crash.textContent?.slice(0, 200)}`)
      for (const el of root.querySelectorAll("*")) {
        for (const { name: attribute, value } of el.attributes)
          if (attribute !== "class" && bad.test(value))
            found.push(`${name}: ${attribute}="${value.slice(0, 80)}"`)
        for (const node of el.childNodes)
          if (node.nodeType === 3 && bad.test(node.nodeValue ?? ""))
            found.push(`${name}: ${node.nodeValue?.slice(0, 80)}`)
      }
    }
    return found
  }, BAD)

/** Lỗi của trang, trừ tệp âm thanh không có thật của ca audio-player. */
function errors(page: Page) {
  const found: string[] = []
  page.on("pageerror", (error) => found.push(error.message))
  page.on("console", (message) => {
    if (message.type() === "error" && !message.location().url.endsWith(".mp3"))
      found.push(message.text())
  })
  return found
}

const box = async (el: Locator) => (await el.boundingBox())!
const middle = async (el: Locator) => {
  const { x, y, width, height } = await box(el)
  return { x: x + width / 2, y: y + height / 2 }
}

test("không component nào hỏng khi chưa có dữ liệu", async ({ page }) => {
  const found = errors(page)
  await open(page)
  expect(await page.locator("[data-case]").count()).toBeGreaterThan(230)
  expect(await broken(page)).toEqual([])
  expect(found).toEqual([])
})

// Mỗi phím là một lượt qua lại với trình duyệt nên gộp cả thì quá giờ trên Safari: chia đều các ca, chạy song song.
const PARTS = 4

for (let part = 0; part < PARTS; part++) {
  test(`bấm phím ở mọi điểm dừng cũng không hỏng (${part + 1}/${PARTS})`, async ({
    page,
  }) => {
    test.setTimeout(seconds(150))
    const found = errors(page)
    await open(page)
    const names = await page
      .locator("[data-case]")
      .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.case!))
    let stops = 0
    for (const name of names.filter((_, index) => index % PARTS === part)) {
      const all = page.locator(`[data-case="${name}"]`)
      const count = await all.evaluate((el) => {
        const inside = [
          ...el.querySelectorAll<HTMLElement>(
            "a[href],button,input,select,[tabindex]"
          ),
        ].filter(
          (x) =>
            x.tabIndex >= 0 &&
            !x.matches(":disabled") &&
            x.getClientRects().length > 0
        )
        inside.forEach((x, i) => (x.dataset.stop = String(i)))
        return inside.length
      })
      for (let i = 0; i < count; i++) {
        // Phím trước có thể đã làm nút này biến mất. Tìm và focus trong cùng một lượt: tách làm hai thì nút mất ở giữa, test đợi tới hết giờ.
        const reached = await all.evaluate((el, i) => {
          const stop = el.querySelector<HTMLElement>(`[data-stop="${i}"]`)
          stop?.focus()
          return stop !== null
        }, i)
        if (!reached) continue
        stops++
        for (const key of ["ArrowDown", "ArrowLeft", "Home", "End", "Enter"])
          await page.keyboard.press(key)
        expect(await broken(page), name).toEqual([])
        await page.keyboard.press("Escape")
        await page.keyboard.press("Escape")
      }
    }
    expect(stops).toBeGreaterThan(200 / PARTS)
    expect(found).toEqual([])
  })
}

test.describe("biểu đồ có trục", () => {
  const ticks = (el: Locator) => el.locator(".recharts-yAxis-tick-labels text")
  const dots = (el: Locator) => el.locator('[data-slot="chart-lone-dot"]')

  test("mốc trục: toàn số 0 thì từ 0 đến 1, số nguyên thì mốc nguyên", async ({
    page,
  }) => {
    await open(page)
    for (const chart of [
      "area-chart",
      "line-chart",
      "bar-chart",
      "combo-chart",
    ])
      await expect(ticks(at(page, chart, "zero")), chart).toHaveText(["0", "1"])
    // Lớn nhất là 12: không dùng khoảng 2.5 vì không có 7.5 đơn hàng.
    await expect(ticks(at(page, "bar-chart", "one"))).toHaveText([
      "0",
      "5",
      "10",
      "15",
    ])
  })

  test("trục không có 0: giá trị duy nhất nằm giữa, không dính mép", async ({
    page,
  }) => {
    await open(page)
    await expect(ticks(at(page, "box-plot", "one"))).toHaveText([
      "1",
      "2",
      "3",
      "4",
      "5",
    ])
    await expect(ticks(at(page, "candlestick-chart", "flat"))).toHaveText([
      "2",
      "4",
      "6",
      "8",
    ])
    const scatter = at(page, "scatter-chart", "one")
    const area = await box(scatter.locator('[data-slot="chart-marks"]'))
    const point = await middle(scatter.locator("[data-mark]"))
    for (const share of [
      (point.x - area.x) / area.width,
      (point.y - area.y) / area.height,
    ]) {
      expect(share).toBeGreaterThan(0.3)
      expect(share).toBeLessThan(0.7)
    }
  })

  test("điểm hai bên đều trống hiện bằng chấm đúng màu, đúng chỗ", async ({
    page,
  }) => {
    await open(page)
    for (const chart of ["area-chart", "line-chart"]) {
      const lone = at(page, chart, "lone")
      await expect(dots(lone), chart).toHaveCount(2)
      for (const [i, month] of ["Apr", "Jun"].entries()) {
        const dot = dots(lone).nth(i)
        await expect(dot).toHaveCSS(
          "fill",
          await token(page, "--color-chart-1")
        )
        const label = await middle(
          lone.locator(".recharts-xAxis-tick-labels text", { hasText: month })
        )
        const place = await middle(dot)
        expect(Math.abs(place.x - label.x), month).toBeLessThan(2)
      }
      // Cả chuỗi có một điểm: mỗi chuỗi một chấm. Điểm có nét nối tới thì không có chấm.
      await expect(dots(at(page, chart, "one"))).toHaveCount(2)
      // Chỗ trống nằm cạnh chỗ trống cũng không có chấm (chấm lạc sẽ dính ở mép trên).
      await expect(dots(at(page, chart, "gaps"))).toHaveCount(2)
      for (const data of ["zero", "none", "blank"])
        await expect(dots(at(page, chart, data)), data).toHaveCount(0)
      const before = dots(at(page, `${chart} comparison`, "lone"))
      await expect(before).toHaveCount(2)
      await expect(before.first()).toHaveCSS(
        "fill",
        await token(page, "--color-chart-neutral")
      )
    }
    // Combo: chấm của đường có quầng nền, để không chìm vào cột.
    const combo = dots(at(page, "combo-chart", "one"))
    await expect(combo).toHaveCount(2)
    await expect(combo.first()).toHaveCSS(
      "fill",
      await token(page, "--color-bg-primary")
    )
    await expect(combo.last()).toHaveCSS(
      "fill",
      await token(page, "--color-chart-2")
    )
    expect((await box(combo.first())).width).toBeGreaterThan(
      (await box(combo.last())).width
    )
  })
})

test.describe("biểu đồ HTML và SVG", () => {
  test("Radar: thiếu số thì hình hở, không kéo về tâm; điểm lẻ là một chấm", async ({
    page,
  }) => {
    await open(page)
    const dots = (data: string) =>
      at(page, "radar-chart", data).locator("span.rounded-full[data-with]")
    /** Số chấm đang hiện khi chưa trỏ vào đâu. */
    const shown = (data: string) =>
      dots(data).evaluateAll(
        (all) => all.filter((el) => getComputedStyle(el).opacity === "1").length
      )
    // Một tiêu chí: mỗi chuỗi một chấm, đúng thứ tự cao thấp (Beta 7, Alpha 12).
    expect(await shown("one")).toBe(2)
    const [beta, alpha] = [
      await middle(dots("one").first()),
      await middle(dots("one").last()),
    ]
    expect(beta.y - alpha.y).toBeGreaterThan(10)
    await expect(dots("blank")).toHaveCount(0)
    expect(await shown("gaps")).toBe(2)
    // Hai tiêu chí chỉ thành một nét thẳng: chấm luôn hiện để thấy hai đầu.
    expect(await shown("zero")).toBe(4)

    // Alpha có Jan, Feb, Apr, Jun; Beta từ Jan tới May. Chỉ Apr của Alpha đứng một mình.
    await expect(dots("lone")).toHaveCount(9)
    expect(await shown("lone")).toBe(1)
    const strokes = at(page, "radar-chart", "lone").locator("svg polyline")
    const lines = (await strokes.evaluateAll((all) =>
      all.map((el) => el.getAttribute("points")!.split(" ").length)
    )) as number[]
    // Beta một nét năm điểm; Alpha một nét Jun, Jan, Feb và một điểm lẻ.
    expect(lines.sort()).toEqual([1, 3, 5])
    // Hai tiêu chí liền nhau cùng thiếu: không để lại nét rỗng.
    for (const [data, count] of [
      ["gaps", 2],
      ["blank", 0],
    ] as const)
      await expect(
        at(page, "radar-chart", data).locator("svg polyline"),
        data
      ).toHaveCount(count)
    for (const points of await strokes.evaluateAll((all) =>
      all.map((el) => el.getAttribute("points")!.split(" "))
    ))
      expect(points).not.toContain("0,0")
    // Đủ số thì vẫn là một hình kín như cũ.
    await expect(
      at(page, "radar-chart", "zero").locator("svg polyline")
    ).toHaveCount(0)
  })

  test("Donut: một phần chiếm trọn thì vòng liền, tổng 0 thì vòng trống", async ({
    page,
  }) => {
    await open(page)
    const sectors = (component: string, data: string) =>
      at(page, component, data).locator(".recharts-sector")
    for (const component of ["donut-chart", "donut-chart pie"]) {
      const empty = (data: string) =>
        at(page, component, data).locator('[data-slot="donut-chart-empty"]')
      for (const data of ["one", "rest"]) {
        await expect(sectors(component, data).first()).toBeVisible()
        for (const sector of await sectors(component, data).all())
          await expect(sector, data).toHaveCSS("stroke-width", "0px")
        await expect(empty(data)).toHaveCount(0)
      }
      for (const data of ["none", "zero"]) {
        await expect(empty(data)).toBeVisible()
        await expect(sectors(component, data)).toHaveCount(0)
      }
    }
    // Có hai phần trở lên thì vẫn tách bằng khe 2 px.
    await page.goto("/docs/components/donut-chart")
    await expect(page.locator(".recharts-sector").first()).toHaveCSS(
      "stroke-width",
      "2px"
    )
  })

  test("Category bar, Bullet chart: tổng 0 vẫn còn rãnh, đoạn 0 không chiếm chỗ", async ({
    page,
  }) => {
    await open(page)
    const track = await token(page, "--color-bg-tertiary")
    const bar = (data: string) =>
      at(page, "category-bar", data).locator(".h-2").first()
    for (const data of ["none", "zero"]) {
      expect(await background(bar(data)), data).toBe(track)
      expect((await box(bar(data))).width).toBeGreaterThan(100)
    }
    const parts = bar("rest").locator("> *")
    await expect(parts).toHaveCount(1)
    expect((await box(parts)).width).toBe((await box(bar("rest"))).width)
    for (const data of ["none", "ranges", "plain", "zero"])
      expect(
        await background(
          at(page, "bullet-chart", data).locator(".forced-track")
        ),
        data
      ).toBe(track)
  })

  test("Spark chart một giá trị là một chấm ở giữa, không phải hình tam giác", async ({
    page,
  }) => {
    await open(page)
    const chart = at(page, "spark-chart", "one").locator("svg")
    await expect(chart.locator("polygon")).toHaveCount(0)
    await expect(chart.locator("polyline")).toHaveAttribute(
      "points",
      /^40\.00,16\.00 40\.00,16\.00$/
    )
    await expect(chart.locator("polyline")).toHaveCSS("stroke-linecap", "round")
    // Chấm 6 px: nét 2 px như đường thường thì gần như không thấy.
    await expect(chart.locator("polyline")).toHaveCSS("stroke-width", "6px")
    await expect(
      at(page, "spark-chart", "flat").locator("polygon")
    ).toHaveCount(1)
  })

  test("Meter: vùng mặc định theo thang min, max; phần chưa có vùng là rãnh", async ({
    page,
  }) => {
    await open(page)
    const arcs = (data: string) =>
      at(page, "meter", data)
        .locator("svg path")
        .evaluateAll((all) =>
          (all as SVGPathElement[]).map((el) => ({
            color: getComputedStyle(el).stroke,
            length: Math.round(el.getTotalLength()),
          }))
        )
    const color = (name: string) => token(page, `--color-${name}`)
    const ten = await arcs("ten")
    expect(ten.map((arc) => arc.color)).toEqual([
      await color("fg-error-primary"),
      await color("fg-warning-primary"),
      await color("fg-success-primary"),
    ])
    // 40%, 30%, 30% của thang: vùng đầu dài hơn hai vùng sau, hai vùng sau gần bằng nhau.
    expect(ten[0]!.length).toBeGreaterThan(ten[1]!.length + 10)
    expect(Math.abs(ten[1]!.length - ten[2]!.length)).toBeLessThan(5)
    const names = at(page, "meter", "ten").locator("svg text")
    await expect(names).toHaveText(["Poor", "Fair", "Good"])
    // Không vùng nào, hoặc max bằng min: cả cung là rãnh trống, không tên nào đè lên nhau.
    const track = await color("bg-tertiary")
    for (const data of ["none", "zero"]) {
      expect((await arcs(data)).map((arc) => arc.color)).toEqual([track])
      await expect(at(page, "meter", data).locator("svg text")).toHaveCount(0)
    }
    const part = await arcs("part")
    expect(part.map((arc) => arc.color)).toEqual([
      await color("fg-error-primary"),
      track,
    ])
    expect(Math.abs(part[0]!.length - part[1]!.length)).toBeLessThan(5)
  })

  test("Calendar heatmap một tuần vẫn đọc được tên tháng", async ({ page }) => {
    await open(page)
    const month = at(page, "calendar-heatmap", "one").getByText("Jan", {
      exact: true,
    })
    const spare = await month.evaluate((el) => {
      let clip = el.parentElement!
      while (getComputedStyle(clip).overflowX !== "clip")
        clip = clip.parentElement!
      return (
        clip.getBoundingClientRect().right - el.getBoundingClientRect().right
      )
    })
    expect(spare).toBeGreaterThanOrEqual(0)
  })
})

test("Slider không có khoảng để chọn thì khoá, núm ở đầu rãnh; mảng rỗng là cả dải", async ({
  page,
}) => {
  await open(page)
  const part = (data: string, slot: string) =>
    at(page, "slider", data).locator(`[data-slot="slider-${slot}"]`)
  for (const data of ["zero", "same", "swapped"]) {
    const track = await box(part(data, "track"))
    expect((await box(part(data, "indicator"))).width).toBe(0)
    const thumb = part(data, "thumb").first()
    await expect(thumb).toBeVisible()
    expect(Math.abs((await middle(thumb)).x - track.x)).toBeLessThan(1)
    await expect(
      at(page, "slider", data).getByRole("slider").first()
    ).toBeDisabled()
  }
  for (const [data, from, to] of [
    ["none", "0", "100"],
    ["no value", "20", "80"],
  ] as const) {
    const inputs = at(page, "slider", data).getByRole("slider")
    await expect(inputs).toHaveCount(2)
    await expect(inputs.first()).toHaveValue(from)
    await expect(inputs.last()).toHaveValue(to)
    await expect(inputs.first()).toBeEnabled()
  }
  // Slider field: thanh tô ở 0, không tô kín cả ô.
  for (const data of ["zero", "same"]) {
    const field = at(page, "slider-field", data)
    await expect(field.getByRole("slider")).toBeDisabled()
    const fill = field.locator('[data-slot="slider-field-indicator"]')
    expect((await box(fill)).width).toBeLessThan(2)
  }
})

test("Select không có lựa chọn thì mở ra một câu, không phải khung trống", async ({
  page,
}) => {
  await open(page)
  const popup = page.locator('[data-slot="select-content"]:visible')
  const empty = popup.getByText("No options", { exact: true })
  await at(page, "select", "none").getByRole("combobox").click()
  await expect(empty).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(popup).toHaveCount(0)
  await at(page, "select", "one").getByRole("combobox").click()
  await expect(popup.getByRole("option")).toHaveText(["one"])
  await expect(empty).toBeHidden()
})

test("Date picker: không có khoảng dựng sẵn thì không có cột trống; hết giờ thì có câu báo", async ({
  page,
}) => {
  await open(page)
  const popup = page.locator("[data-slot=date-picker-content]")
  const calendars = popup.locator("[data-slot=calendar]")
  await at(page, "date-picker", "no presets").getByRole("button").click()
  await expect(calendars).toBeVisible()
  await expect(popup.getByRole("radiogroup")).toHaveCount(0)
  expect(
    (await box(popup)).width - (await box(calendars)).width
  ).toBeLessThanOrEqual(2)
  await page.keyboard.press("Escape")
  await expect(popup).toHaveCount(0)

  const report = popup.getByText("No times available", { exact: true })
  await at(page, "date-picker", "no times").getByRole("button").click()
  await expect(report).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(popup).toHaveCount(0)
  // Màn hẹp: câu báo đứng chỗ của ô chọn giờ.
  await page.setViewportSize({ width: 390, height: 900 })
  await at(page, "date-picker", "no times").getByRole("button").click()
  await expect(report).toBeVisible()
  await expect(popup.getByRole("combobox", { name: "Time" })).toHaveCount(0)
})

test("Event calendar một view: mở đúng view đó, không có nút chuyển", async ({
  page,
}) => {
  await open(page)
  const switcher = (data: string) =>
    at(page, "event-calendar", data).getByRole("radiogroup", { name: "View" })
  await expect(switcher("month")).toHaveCount(1)
  await expect(switcher("one view")).toHaveCount(0)
  await expect(switcher("no views")).toHaveCount(0)
  await expect(
    at(page, "event-calendar", "one view").getByText("9 AM")
  ).toBeVisible()
  await expect(
    at(page, "event-calendar", "no views").getByRole("table")
  ).toBeVisible()
})

test("Carousel: chưa có slide, một slide hay đã thấy hết thì không có nút chuyển", async ({
  page,
}) => {
  await open(page)
  for (const data of ["none", "one", "fits"])
    await expect(at(page, "carousel", data).getByRole("button")).toHaveCount(0)
  await expect(at(page, "carousel", "fits").getByRole("group")).toHaveCount(2)
})

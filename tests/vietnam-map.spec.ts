import { expect, test, type Locator, type Page } from "@playwright/test"

import {
  VIETNAM_PROVINCE_SHAPES,
  VIETNAM_PROVINCES,
} from "../registry/healing/ui/vietnam-province-data"
import { token } from "./colors"
import { ready } from "./hydrated"

// Hai bản đồ Việt Nam: hình đúng tỉnh, đúng đảo; mã viết nhiều kiểu; màu; Hoàng Sa, Trường Sa đi cùng Đà Nẵng, Khánh Hòa.

const review = (page: Page, name: string) =>
  page.getByRole("region", { name, exact: true })
const stage = (root: Locator) => root.getByRole("application")
const spoken = (root: Locator) => root.locator("[aria-live=polite]")
const marks = (root: Locator, code: string) =>
  root.locator(`[data-mark="${code}"]`)
const outline = (root: Locator, code: string) =>
  root.locator(`[data-with="${code}"]`)
const tooltip = (page: Page) => page.locator('[data-slot="chart-tooltip"]')
const fill = (el: Locator) => el.evaluate((node) => getComputedStyle(node).fill)

const open = async (page: Page, width = 1280, height = 900) => {
  await page.setViewportSize({ width, height })
  await page.goto("/review/map-chart")
  await ready(page)
}
const docs = async (page: Page, width = 1280) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/docs/components/map-chart")
  await ready(page)
  return page.locator('[data-slot="vietnam-province-map-chart"]')
}

/** Tab vào khung bằng bàn phím. */
const tabInto = async (page: Page, root: Locator) => {
  await stage(root).evaluate((el) => {
    el.scrollIntoView({ block: "center", behavior: "instant" })
    const before = document.createElement("button")
    before.dataset.before = ""
    el.before(before)
    before.focus()
  })
  await page.keyboard.press("Tab")
  await stage(root).evaluate(() =>
    document.querySelector("[data-before]")?.remove()
  )
  await expect(stage(root)).toBeFocused()
}

// Mỗi tỉnh, thành cũ một điểm nằm sâu trong đất liền: kinh độ, vĩ độ, rồi mã tỉnh, thành mới.
const PLACES: Record<string, readonly [number, number, string]> = {
  "Hà Nội": [105.8, 21.0, "01"],
  "Cao Bằng": [106.2576, 22.6657, "04"],
  "Tuyên Quang": [105.218, 21.8236, "08"],
  "Hà Giang": [104.9784, 22.8233, "08"],
  "Điện Biên": [103.023, 21.386, "11"],
  "Lai Châu": [103.4586, 22.3964, "12"],
  "Sơn La": [103.9188, 21.3256, "14"],
  "Lào Cai": [103.8438, 22.3364, "15"],
  "Yên Bái": [104.8752, 21.7051, "15"],
  "Thái Nguyên": [105.848, 21.5942, "19"],
  "Bắc Kạn": [105.8348, 22.147, "19"],
  "Lạng Sơn": [106.761, 21.8537, "20"],
  "Quảng Ninh": [107.28, 21.27, "22"],
  "Bắc Ninh": [106.0763, 21.1861, "24"],
  "Bắc Giang": [106.1946, 21.2731, "24"],
  "Phú Thọ": [105.18, 21.2, "25"],
  "Vĩnh Phúc": [105.6049, 21.3089, "25"],
  "Hòa Bình": [105.3383, 20.8172, "25"],
  "Hải Phòng": [106.63, 20.81, "31"],
  "Hải Dương": [106.3146, 20.9373, "31"],
  "Hưng Yên": [106.09, 20.82, "33"],
  "Thái Bình": [106.3366, 20.4463, "33"],
  "Ninh Bình": [105.75, 20.32, "37"],
  "Nam Định": [106.1, 20.37, "37"],
  "Hà Nam": [105.9229, 20.5411, "37"],
  "Thanh Hóa": [105.7764, 19.8067, "38"],
  "Nghệ An": [104.88, 19.05, "40"],
  "Hà Tĩnh": [105.7, 18.18, "42"],
  "Quảng Trị": [107.1003, 16.8163, "44"],
  "Quảng Bình": [106.785, 17.22, "44"],
  Huế: [107.5847, 16.4637, "46"],
  "Đà Nẵng": [108.1, 16.0, "48"],
  "Quảng Nam": [108.474, 15.5736, "48"],
  "Quảng Ngãi": [108.7922, 15.1214, "51"],
  "Kon Tum": [108.0005, 14.3498, "51"],
  "Gia Lai": [108.0, 13.9833, "52"],
  "Bình Định": [109.11, 13.88, "52"],
  "Khánh Hòa": [108.9, 12.28, "56"],
  "Ninh Thuận": [108.9886, 11.5645, "56"],
  "Đắk Lắk": [108.0378, 12.6667, "66"],
  "Phú Yên": [108.98, 13.05, "66"],
  "Lâm Đồng": [108.4419, 11.9404, "68"],
  "Bình Thuận": [108.1, 11.12, "68"],
  "Đắk Nông": [107.6888, 12.0045, "68"],
  "Đồng Nai": [107.24, 10.93, "75"],
  "Bình Phước": [106.9, 11.535, "75"],
  "TP. Hồ Chí Minh": [106.6297, 10.8231, "79"],
  "Bình Dương": [106.59, 11.15, "79"],
  "Bà Rịa - Vũng Tàu": [107.17, 10.5, "79"],
  "Tây Ninh": [106.0983, 11.31, "80"],
  "Long An": [106.18, 10.66, "80"],
  "Đồng Tháp": [105.6325, 10.46, "82"],
  "Tiền Giang": [106.11, 10.41, "82"],
  "Vĩnh Long": [105.99, 10.05, "86"],
  "Bến Tre": [106.33, 10.13, "86"],
  "Trà Vinh": [106.45, 9.8, "86"],
  "An Giang": [105.26, 10.27, "91"],
  "Kiên Giang": [105.31, 9.91, "91"],
  "Cần Thơ": [105.67, 9.99, "92"],
  "Hậu Giang": [105.72, 9.82, "92"],
  "Sóc Trăng": [105.98, 9.6025, "92"],
  "Cà Mau": [105.1524, 9.1769, "96"],
  "Bạc Liêu": [105.63, 9.28, "96"],
  // Đảo và quần đảo.
  "Cô Tô": [107.76, 20.98, "22"],
  "Đảo Trần": [107.96, 21.24, "22"],
  "Cát Bà": [107.0, 20.79, "31"],
  "Bạch Long Vĩ": [107.73, 20.13, "31"],
  "Cồn Cỏ": [107.34, 17.16, "44"],
  "Cù Lao Chàm": [108.51, 15.95, "48"],
  "Lý Sơn": [109.12, 15.38, "51"],
  "Phú Quý": [108.94, 10.53, "68"],
  "Côn Đảo": [106.61, 8.695, "79"],
  "Phú Quốc": [103.99, 10.22, "91"],
  "Thổ Chu": [103.47, 9.3, "91"],
  "Nam Du": [104.35, 9.68, "91"],
  "Hòn Khoai": [104.83, 8.44, "96"],
  "Quần đảo Hoàng Sa": [112.0, 16.5, "48"],
  "Quần đảo Trường Sa": [114.0, 10.0, "56"],
}

test("dữ liệu: đủ 34 mã theo thứ tự, mỗi mã một hình nằm trong khung", () => {
  const codes = VIETNAM_PROVINCES.map(({ code }) => code)
  expect(codes).toHaveLength(34)
  expect(new Set(VIETNAM_PROVINCES.map(({ name }) => name)).size).toBe(34)
  expect(codes).toEqual([...new Set(codes)].sort())
  expect(Object.keys(VIETNAM_PROVINCE_SHAPES).sort()).toEqual(codes)
  for (const { code } of VIETNAM_PROVINCES)
    for (const [, x, y] of VIETNAM_PROVINCE_SHAPES[code].matchAll(
      /M(-?\d+) (-?\d+)/g
    )) {
      expect(Number(x)).toBeGreaterThan(0)
      expect(Number(x)).toBeLessThan(3600)
      expect(Number(y)).toBeGreaterThan(0)
      expect(Number(y)).toBeLessThan(4800)
    }
})

test("63 tỉnh, thành cũ và các đảo rơi đúng tỉnh, thành mới", async ({
  page,
}) => {
  await open(page, 1280, 1600)
  // Cuộn tới khung bọc ngoài: Safari không canh giữa được một thẻ svg.
  const frame = stage(review(page, "phóng to"))
  await frame.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  const map = frame.locator("svg")
  const mercator = (lat: number) =>
    Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI)
  const points = Object.values(PLACES).map(([lng, lat]) => ({
    x: (99.2 + 24.4 * (lng - 105.8542)) / 360,
    y: (112 - 24.4 * (mercator(lat) - mercator(21.0278))) / 480,
  }))
  const hits = await map.evaluate((el, list) => {
    const box = el.getBoundingClientRect()
    return list.map(({ x, y }) =>
      document
        .elementFromPoint(box.x + x * box.width, box.y + y * box.height)
        ?.closest("[data-mark]")
        ?.getAttribute("data-mark")
    )
  }, points)
  const names = Object.keys(PLACES)
  expect(names).toHaveLength(78)
  expect(Object.fromEntries(names.map((name, i) => [name, hits[i]]))).toEqual(
    Object.fromEntries(names.map((name) => [name, PLACES[name][2]]))
  )
})

test("phím mũi tên từ số lớn nhất, tỉnh không có số liệu đứng cuối, quần đảo sáng cùng tỉnh", async ({
  page,
}) => {
  const map = await docs(page)
  await tabInto(page, map)
  await expect(spoken(map)).toHaveText("TP. Hồ Chí Minh, Đơn trên 1.000 dân 46")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(map)).toHaveText("Hà Nội, Đơn trên 1.000 dân 43")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(map)).toHaveText("Đà Nẵng, Đơn trên 1.000 dân 38")
  // Đất liền và quần đảo Hoàng Sa cùng sáng; viền của tỉnh khác vẫn ẩn.
  await expect(marks(map, "48")).toHaveCount(2)
  for (const part of await marks(map, "48").all())
    await expect(part).toHaveAttribute("data-active", "key")
  await expect(outline(map, "48")).toHaveCSS("visibility", "visible")
  await expect(outline(map, "48").locator("use")).toHaveCount(2)
  await expect(outline(map, "56")).toHaveCSS("visibility", "hidden")
  // Tooltip bám đất liền, không bám quần đảo.
  const [land, note] = [
    (await marks(map, "48").first().boundingBox())!,
    (await tooltip(page).boundingBox())!,
  ]
  expect(note.x + note.width / 2).toBeCloseTo(land.x + land.width / 2, -1)
  await page.keyboard.press("End")
  await expect(spoken(map)).toHaveText(
    "Lai Châu, Đơn trên 1.000 dân Không có số liệu"
  )
  await page.keyboard.press("ArrowLeft")
  await expect(spoken(map)).toContainText("Điện Biên")
  await page.keyboard.press("ArrowLeft")
  await expect(spoken(map)).toHaveText("Cao Bằng, Đơn trên 1.000 dân 4")
  // Bảng cho trình đọc màn hình đủ 34 dòng, cùng thứ tự.
  const rows = map.getByRole("row")
  await expect(rows).toHaveCount(35)
  await expect(rows.nth(1)).toHaveText("TP. Hồ Chí Minh46")
  await expect(rows.last()).toHaveText("Lai ChâuKhông có số liệu")
})

test("trỏ gần quần đảo, trên tên quần đảo: hiện số liệu của tỉnh", async ({
  page,
}) => {
  const map = await docs(page)
  await stage(map).evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  // Cạnh đảo, không phải đúng trên đảo.
  const islands = (await marks(map, "56").nth(1).boundingBox())!
  await page.mouse.move(islands.x + 3, islands.y + islands.height / 2)
  await expect(tooltip(page)).toHaveText("Khánh HòaĐơn trên 1.000 dân28")
  await expect(outline(map, "56")).toHaveCSS("visibility", "visible")
  await expect(marks(map, "56").first()).toHaveAttribute(
    "data-active",
    "pointer"
  )
  // Mép dưới của tên nằm trong vùng trỏ của quần đảo.
  const name = (await map.getByText("Quần đảo Hoàng Sa").boundingBox())!
  await page.mouse.move(name.x + name.width / 2, name.y + name.height - 3)
  await expect(tooltip(page)).toHaveText("Đà NẵngĐơn trên 1.000 dân38")
  await page.mouse.move(islands.x - 60, islands.y)
  await expect(tooltip(page)).toHaveCount(0)
  await expect(outline(map, "56")).toHaveCSS("visibility", "hidden")
})

test("trỏ ngay trên viền đang sáng thì tooltip không chớp tắt", async ({
  page,
}) => {
  const map = await docs(page)
  await stage(map).evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  await marks(map, "40").hover()
  await expect(outline(map, "40")).toHaveCSS("visibility", "visible")
  const under = await marks(map, "40")
    .locator("path")
    .evaluate((path: SVGPathElement) => {
      const matrix = path.getScreenCTM()!
      const length = path.getTotalLength()
      return Array.from({ length: 60 }, (_, i) => {
        const { x, y } = path
          .getPointAtLength((length * i) / 60)
          .matrixTransform(matrix)
        return !!document.elementFromPoint(x, y)?.closest("[data-mark]")
      })
    })
  expect(under).toEqual(Array(60).fill(true))
})

for (const theme of ["light", "dark"] as const)
  test(`màu theo thang và theo chú thích (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    const map = await docs(page)
    const swatches = await map
      .locator('[data-slot="chart-scale-legend"] span[style]')
      .evaluateAll((all) => all.map((el) => getComputedStyle(el).background))
    expect(swatches).toHaveLength(8)
    const colors = await Promise.all(
      [
        "--color-bg-quaternary",
        "--color-chart-seq-1",
        "--color-chart-seq-7",
      ].map((name) => token(page, name))
    )
    expect(new Set(colors).size).toBe(3)
    const [none, low, high] = colors
    expect(await fill(marks(map, "12").first())).toBe(none)
    expect(await fill(marks(map, "04").first())).toBe(low)
    expect(await fill(marks(map, "79").first())).toBe(high)
    // Đảo cùng màu với tỉnh.
    for (const code of ["48", "56"])
      expect(await fill(marks(map, code).nth(1))).toBe(
        await fill(marks(map, code).first())
      )
    expect(swatches[0]).toContain(none)
    expect(swatches[7]).toContain(high)
  })

test("mã dạng số, tên riêng, mã không còn trong danh mục", async ({ page }) => {
  await open(page)
  const map = review(page, "mã")
  // 1 là "01"; mã 30 cũ không có hình nhưng còn trong bảng; số 0 khác với không có số liệu.
  await expect(map.getByRole("row", { name: "Hà Nội 1,200" })).toBeAttached()
  await expect(map.getByRole("row", { name: "Saigon 900" })).toBeAttached()
  await expect(
    map.getByRole("row", { name: "Hải Dương (old) 500" })
  ).toBeAttached()
  await expect(
    map.getByRole("row", { name: "Đà Nẵng 0", exact: true })
  ).toBeAttached()
  await expect(map.getByRole("row", { name: "No data" })).toHaveCount(31)
  await expect(marks(map, "30")).toHaveCount(0)
  await expect(marks(map, "01")).toHaveCount(1)
  expect(await fill(marks(map, "48").first())).toBe(
    await token(page, "--color-chart-seq-1")
  )
  // Thứ tự theo số, không theo thứ tự truyền vào; phím mũi tên bỏ qua mã không có hình.
  await tabInto(page, map)
  await expect(spoken(map)).toHaveText("Hà Nội, Orders 1,200")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(map)).toHaveText("Saigon, Orders 900")
  await page.keyboard.press("ArrowRight")
  await expect(spoken(map)).toHaveText("Đà Nẵng, Orders 0")
})

test("thang hai màu theo domain; tỉnh không có số liệu màu riêng", async ({
  page,
}) => {
  await open(page)
  const map = review(page, "chênh lệch")
  const colors = await Promise.all(
    ["79", "48", "01", "11"].map((code) => fill(marks(map, code).first()))
  )
  // Khoảng từ -40 đến 40 nên -20 và 20 là bậc kề hai đầu.
  expect(colors).toEqual(
    await Promise.all(
      [
        "--color-chart-div-neg-2",
        "--color-chart-div-mid",
        "--color-chart-div-pos-2",
        "--color-bg-tertiary",
      ].map((name) => token(page, name))
    )
  )
  expect(new Set(colors).size).toBe(4)
})

test("chartClassName phóng to cả bản đồ và chú thích; mặc định rộng 360", async ({
  page,
}) => {
  await open(page)
  for (const [name, width, slot] of [
    ["mã", 360, "chart-scale-legend"],
    ["phóng to", 1080, "chart-scale-legend"],
    ["bong bóng", 480, "chart-size-legend"],
  ] as const) {
    const root = review(page, name)
    const frame = (await stage(root).boundingBox())!
    expect(frame.width).toBeCloseTo(width, 0)
    expect(frame.height).toBeCloseTo((width / 360) * 480, 0)
    const legend = root.locator(`[data-slot="${slot}"]`)
    const end = await legend.evaluate(
      (el) => el.lastElementChild!.getBoundingClientRect().right
    )
    const text = await legend.evaluate((el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      return range.getBoundingClientRect().right
    })
    expect(Math.max(end, text)).toBeCloseTo(frame.x + frame.width, 0)
  }
})

test("bong bóng tròn đều, nhỏ nhất 8", async ({ page }) => {
  await open(page)
  const sizes = await review(page, "bong bóng")
    .locator("span[data-mark]")
    .evaluateAll((all) =>
      all.map((el) => [getComputedStyle(el).width, getComputedStyle(el).height])
    )
  expect(sizes).toEqual([
    ["36px", "36px"],
    ["12px", "12px"],
    ["8px", "8px"],
  ])
})

test("tắt tooltip: chỉ còn hình, tên hai quần đảo vẫn hiện", async ({
  page,
}) => {
  await open(page)
  const map = review(page, "tĩnh")
  await expect(stage(map)).toHaveCount(0)
  await expect(map.locator("[tabindex]")).toHaveCount(0)
  await expect(map.locator('[data-slot="chart-scale-legend"]')).toHaveCount(0)
  await expect(map.locator("[data-mark]")).toHaveCount(36)
  await expect(map.getByText("Quần đảo Hoàng Sa")).toBeVisible()
  await expect(map.getByText("Quần đảo Trường Sa")).toBeVisible()
})

test("khung hẹp: tên quần đảo trong màn, thang màu không tách khỏi hai chữ", async ({
  page,
}) => {
  for (const width of [320, 375]) {
    const map = await docs(page, width)
    for (const name of ["Quần đảo Hoàng Sa", "Quần đảo Trường Sa"]) {
      const box = (await map.getByText(name).boundingBox())!
      expect(box.x + box.width).toBeLessThanOrEqual(width - 8)
    }
    const legend = map.locator('[data-slot="chart-scale-legend"]')
    const [less, more] = [
      (await legend.getByText("Ít", { exact: true }).boundingBox())!,
      (await legend.getByText("Nhiều", { exact: true }).boundingBox())!,
    ]
    expect(more.y).toBe(less.y)
  }
})

test.describe("không có JavaScript", () => {
  test.use({ javaScriptEnabled: false })
  test("bản đồ vẽ đủ ngay trong HTML của máy chủ", async ({ page }) => {
    await page.goto("/docs/components/map-chart")
    const map = page.locator('[data-slot="vietnam-province-map-chart"]')
    await expect(map.locator("[data-mark] > path")).toHaveCount(34)
    await expect(map.getByText("Quần đảo Hoàng Sa")).toBeVisible()
    await expect(map.getByRole("row")).toHaveCount(35)
  })
})

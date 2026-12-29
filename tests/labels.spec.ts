import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

// Chữ có sẵn trong component (registry/healing/lib/labels.tsx): mặc định tiếng Anh, đổi cả trang bằng LabelsProvider; prop
// thắng LabelsProvider, chữ thiếu bản dịch lấy ở LabelsProvider bên ngoài rồi tới tiếng Anh. Trang thử: /docs/language.

const PAGE = "/docs/language"

async function open(page: Page, language: "English" | "Tiếng Việt" | "日本語") {
  await page.goto(PAGE)
  await ready(page)
  await page.getByRole("radio", { name: language }).click()
  return page.locator("[data-slot=language-demo]")
}

const weekdays = (page: Page) =>
  page
    .locator("[data-slot=language-demo] [data-slot=calendar] th")
    .allInnerTexts()

test("labels: tiếng Anh khi không có bộ chữ", async ({ page }) => {
  const demo = await open(page, "English")
  await expect(
    demo.getByRole("button", { name: /^Click to upload or drag and drop/ })
  ).toBeVisible()
  await expect(
    demo.getByRole("img", { name: "Rated 4.5 out of 5, 12,480 reviews" })
  ).toBeVisible()
  await expect(demo.getByLabel("Price")).toHaveValue("1,234,567.5")
  await expect(demo.getByLabel("Price")).toHaveAttribute(
    "aria-roledescription",
    "Number field"
  )
  await expect(demo.getByRole("button", { name: "Increase" })).toBeVisible()
  await expect(demo.getByLabel("Delivery date")).toHaveValue("12/23/2026")
  await expect(
    demo.getByRole("navigation", { name: "Pagination" }).getByRole("button")
  ).toHaveText(["Previous", "1", "2", "3", "Next"])
  expect(await weekdays(page)).toEqual([
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
    "Su",
  ])
})

test("labels: tiếng Việt đổi chữ, tên đọc, số, ngày, thứ", async ({ page }) => {
  const demo = await open(page, "Tiếng Việt")
  await expect(
    demo.getByRole("button", { name: /^Bấm để tải lên hoặc kéo thả vào đây/ })
  ).toBeVisible()
  await expect(
    demo.getByRole("img", { name: "Đánh giá 4,5 trên 5, 12.480 lượt đánh giá" })
  ).toBeVisible()
  await expect(demo.getByRole("textbox", { name: "Giá" })).toHaveValue(
    "1.234.567,5"
  )
  await expect(demo.getByLabel("Ngày giao")).toHaveValue("23/12/2026")
  await expect(
    demo.getByText("Độ mạnh mật khẩu:", { exact: true })
  ).toBeVisible()
  await expect(
    demo.getByRole("navigation", { name: "Phân trang" }).getByRole("button")
  ).toHaveText(["Trước", "1", "2", "3", "Sau"])
  // Hai chữ cái đầu của thứ trùng nhau ("Th") nên dùng dạng ngắn nhất.
  expect(await weekdays(page)).toEqual([
    "T2",
    "T3",
    "T4",
    "T5",
    "T6",
    "T7",
    "CN",
  ])
  // Không còn chữ tiếng Anh nào của component trong khung.
  await expect(
    demo.getByRole("button", { name: /Previous|Next|Increase|Decrease/ })
  ).toHaveCount(0)
})

test("labels: tiếng Nhật đặt năm trước tháng", async ({ page }) => {
  const demo = await open(page, "日本語")
  await expect(demo.getByLabel("配達日")).toHaveValue("2026/12/23")
  const periods = demo.locator("[data-slot=calendar-period]")
  await expect(periods).toHaveText(["2026年", "12月"])
  expect(await weekdays(page)).toEqual([
    "月",
    "火",
    "水",
    "木",
    "金",
    "土",
    "日",
  ])
})

test("date input: gõ thiếu số 0 thì tự điền khi rời ô hoặc nhấn Enter", async ({
  page,
}) => {
  let demo = await open(page, "Tiếng Việt")
  const vi = demo.getByLabel("Ngày giao")
  await vi.fill("5/3/2026")
  await vi.blur()
  await expect(vi).toHaveValue("05/03/2026")
  await expect(vi).not.toHaveAttribute("aria-invalid", "true")
  // Lịch bên cạnh dùng chung giá trị: sang tháng 3, chọn ngày 5.
  await expect(
    demo.getByRole("button", { name: /, 5 tháng 3,? 2026/ })
  ).toHaveAttribute("data-selected", "true")

  demo = await open(page, "日本語")
  const ja = demo.getByLabel("配達日")
  await ja.fill("2026/3/5")
  await ja.press("Enter")
  await expect(ja).toHaveValue("2026/03/05")
})

test("calendar: tên tháng dài nhất vẫn một dòng trong lịch nhỏ", async ({
  page,
}) => {
  for (const [language, field, value, heading] of [
    ["English", "Delivery date", "09/30/2026", ["September", "2026"]],
    ["Tiếng Việt", "Ngày giao", "31/12/2026", ["Tháng 12", "2026"]],
    ["日本語", "配達日", "2026/12/31", ["2026年", "12月"]],
  ] as const) {
    const demo = await open(page, language)
    await demo.getByLabel(field).fill(value)
    await demo.getByLabel(field).blur()
    const periods = demo.locator("[data-slot=calendar-period]")
    await expect(periods).toHaveText([...heading])
    const month = demo.locator("[data-slot=calendar-month]")
    const header = await month.evaluate((el) => {
      const row = el.firstElementChild!
      const texts = [...row.querySelectorAll("[data-slot=calendar-period]")]
      return {
        over: row.scrollWidth - row.clientWidth,
        // Cao một dòng chữ; hai dòng là 40 trở lên.
        height: Math.max(...texts.map((t) => t.getBoundingClientRect().height)),
        cut: texts.some((t) =>
          [t, ...t.children].some((x) => x.scrollWidth > x.clientWidth + 1)
        ),
      }
    })
    expect(header.over, language).toBeLessThanOrEqual(0)
    expect(header.height, language).toBeLessThanOrEqual(32)
    expect(header.cut, language).toBe(false)
  }
})

test("labels: prop thắng LabelsProvider, ngoài LabelsProvider là tiếng Anh", async ({
  page,
}) => {
  await page.goto(PAGE)
  const section = page.locator("section[aria-labelledby=priority]")
  const zones = section.locator("[data-slot=file-upload-dropzone]")
  await expect(zones).toHaveText([
    /^Chọn ảnh hoặc kéo thả vào đây/,
    /^Bấm để tải lên hoặc kéo thả vào đây/,
    /^Click to upload or drag and drop/,
  ])
})

test("labels: component dựng ở server có sẵn chữ dịch trong HTML", async ({
  request,
}) => {
  const html = await (await request.get(PAGE)).text()
  for (const text of ["Cần làm", "Đang làm", "Đang duyệt", "Bị chặn"])
    expect(html).toContain(text)
})

test("labels: bảng chữ đổi theo component đang chọn", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const section = page.locator("section[aria-labelledby=strings]")
  await expect(section.getByRole("table")).toHaveAccessibleName(
    "Chữ có sẵn của date-picker"
  )
  const input = section.getByRole("combobox", { name: "Component" })
  await input.fill("pagin")
  await clickItem(page.getByRole("option", { name: "pagination" }))
  const table = section.getByRole("table")
  await expect(table).toHaveAccessibleName("Chữ có sẵn của pagination")
  await expect(table.getByRole("row", { name: /^nextPage/ })).toContainText(
    "Trang sau"
  )
})

test("labels: trang component có bảng chữ của chính nó", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const api = page.locator("section[aria-labelledby=api-reference]")
  for (const name of [
    "color-picker",
    "color-picker-popover",
    "color-picker-modal",
  ])
    await expect(
      api.getByRole("table", { name: `Chữ có sẵn của ${name}`, exact: true })
    ).toBeVisible()
  // Trang không có chữ sẵn thì không có mục này.
  await page.goto("/docs/components/separator")
  await expect(
    page.locator("section[aria-labelledby=api-reference]")
  ).toBeVisible()
  await expect(
    page.getByRole("heading", { name: "Chữ có sẵn", exact: true })
  ).toHaveCount(0)
})

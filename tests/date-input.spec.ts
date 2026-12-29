import { expect, test, type Page } from "@playwright/test"

import { copyText } from "./clipboard"
import { ready } from "./hydrated"

// Date input: cỡ như Input (Figma xs 32 · sm 36 · md 40 · lg 44), tự chèn "/", câu lỗi, khoảng ngày, ngày kèm giờ, gửi form.

const URL = "/docs/components/date-input"
const LAB = "/review/date-time"

const lab = async (page: Page, name: string) => {
  await page.goto(LAB)
  await ready(page)
  return page.getByRole("region", { name, exact: true })
}

test("date input: cỡ theo Figma", async ({ page }) => {
  await page.goto(URL)
  for (const [size, h] of [
    ["xs", 32],
    ["sm", 36],
    ["md", 40],
    ["lg", 44],
  ] as const) {
    const box = page.locator("[data-date-input]", {
      has: page.getByRole("textbox", { name: `Date, size ${size}` }),
    })
    await expect(box).toHaveCSS("height", `${h}px`)
  }
})

test("date input: gõ số tự chèn /, báo giá trị, lỗi định dạng", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const input = page.getByRole("textbox", { name: "Date of birth" })
  await expect(input).toHaveAttribute("placeholder", "MM/DD/YYYY")
  await input.pressSequentially("10082026")
  await expect(input).toHaveValue("10/08/2026")
  await expect(input).not.toHaveAttribute("aria-invalid", "true")

  await input.fill("")
  await input.pressSequentially("1301")
  await input.blur()
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(
    page
      .locator("section[aria-labelledby=field]")
      .getByText("Enter a date as MM/DD/YYYY")
  ).toBeVisible()
  await expect(input).toHaveAccessibleDescription(/Enter a date as MM/)

  await input.fill("02/30/2026")
  await expect(input).toHaveAttribute("aria-invalid", "true")

  // Ngày sau hôm nay (30/10/2026): Field báo lỗi.
  await input.fill("12/01/2026")
  await expect(
    page.getByText("Date of birth can't be in the future.", { exact: true })
  ).toBeVisible()
})

test("date input: khoảng ngày, nhóm có tên, ngày cuối trước ngày đầu là lỗi", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const group = page.getByRole("group", { name: "Stay" })
  const start = group.getByRole("textbox", { name: "Start date" })
  const end = group.getByRole("textbox", { name: "End date" })
  await expect(start).toHaveValue("10/08/2026")
  await expect(end).toHaveValue("10/14/2026")
  await end.fill("10/20/2026")
  await expect(page.getByText("Từ 8/10/2026 đến 20/10/2026")).toBeVisible()
  await end.fill("10/01/2026")
  await expect(start).toHaveAttribute("aria-invalid", "true")
  await expect(end).toHaveAttribute("aria-invalid", "true")
  // Câu lỗi hiện cùng lúc với viền đỏ, khi con trỏ còn ở trong ô.
  const error = page
    .locator("section[aria-labelledby=range]")
    .getByText("End date can't be before the start date")
  await expect(error).toBeVisible()
  await expect(end).toBeFocused()
  await end.blur()
  await expect(error).toBeVisible()
})

test("date input: showTime có ô giờ, giá trị gồm cả ngày và giờ; bỏ trống giờ thì rời khung mới báo lỗi", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const demo = page.locator("section[aria-labelledby=time]")
  const day = demo.getByRole("textbox", { name: "Meeting starts" })
  const time = demo.getByRole("textbox", { name: "Time" })
  const help = demo.getByRole("button", { name: "Which time zone?" })
  await expect(day).toHaveValue("10/08/2026")
  await expect(time).toHaveValue("10:30 AM")
  await time.fill("2 45 pm")
  await time.press("Tab")
  await expect(help).toBeFocused()
  await expect(time).toHaveValue("02:45 PM")
  await expect(demo.getByText("Giá trị: 14:45 8/10/26")).toBeVisible()

  // Đổi ngày thì giữ giờ.
  await day.fill("10/09/2026")
  await expect(demo.getByText("Giá trị: 14:45 9/10/26")).toBeVisible()

  // Còn ở trong khung thì chưa báo thiếu giờ, dù chưa có giá trị.
  await time.fill("")
  await time.press("Tab")
  await expect(help).toBeFocused()
  await expect(demo.getByText("Giá trị: chưa có")).toBeVisible()
  await expect(time).not.toHaveAttribute("aria-invalid", "true")
  await help.press("Tab")
  await expect(time).toHaveAttribute("aria-invalid", "true")
  await expect(day).not.toHaveAttribute("aria-invalid", "true")
})

for (const form of ["Native form", "Base UI form"]) {
  test(`date input: ${form} gửi ngày dạng ISO; thiếu giờ, ngày cuối trước ngày đầu thì không gửi`, async ({
    page,
  }) => {
    const root = await lab(page, form)
    const output = root.locator("output")
    const day = root.getByRole("textbox", { name: "Meeting" })
    const time = root.getByRole("textbox", { name: "Time" })
    const start = root.getByRole("textbox", { name: "Start date" })
    const end = root.getByRole("textbox", { name: "End date" })
    await root.getByRole("combobox", { name: "Pickup time" }).fill("9:30")

    // Từ ô ngày sang ô giờ thì chưa có câu lỗi nào.
    await day.click()
    await page.keyboard.type("10082026")
    await page.keyboard.press("Tab")
    await expect(time).toBeFocused()
    // Field xét ô sau khi mất focus một nhịp: đợi rồi mới xem có câu lỗi không.
    await page.waitForTimeout(150)
    await expect(root.locator("[data-slot=field-error]")).toHaveCount(0)
    await start.fill("10/14/2026")
    await expect(root.getByText("Enter a time like 09:30 AM")).toBeVisible()
    await time.fill("14:30")
    await end.fill("10/08/2026")
    await root.getByRole("button", { name: "Book" }).click()
    await expect(end).toBeFocused()
    await expect(
      root.getByText("End date can't be before the start date")
    ).toBeVisible()
    await expect(output).toHaveText("")

    await end.fill("10202026")
    await end.press("Enter")
    await expect(end).toHaveValue("10/20/2026")
    await expect(output).toHaveText(
      "pickup=09:30 meeting=2026-10-08T14:30 check-in=2026-10-14 check-out=2026-10-20"
    )

    // Field chỉ xét ô cuối của khung: ô đầu gõ sai thì câu lỗi vẫn phải hiện.
    await day.fill("13")
    await day.press("Tab")
    await expect(root.getByText("Enter a date as MM/DD/YYYY")).toBeVisible()
    await expect(day).toHaveAttribute("aria-invalid", "true")
  })
}

test("date input: nơi dùng xoá value về undefined thì ô trống theo", async ({
  page,
}) => {
  const root = await lab(page, "Controlled")
  const output = root.locator("output")
  const day = root.getByRole("textbox", { name: "Day", exact: true })
  const moment = root.getByRole("textbox", { name: "Moment" })
  const time = root.getByRole("textbox", { name: "Time" })
  const clear = root.getByRole("button", { name: "Clear all" })
  // Gõ giờ trước, ngày sau.
  await time.fill("9 30 pm")
  await time.press("Shift+Tab")
  await expect(output).toContainText("none | none |")
  await page.keyboard.type("10082026")
  await expect(output).toContainText("none | Thu Oct 08 2026 21:30 |")
  await day.fill("10/09/2026")
  await expect(output).toContainText("Fri Oct 09 2026 |")
  await clear.click()
  await expect(output).toHaveText("none | none | none to none | none")
  for (const input of [day, moment, time]) await expect(input).toHaveValue("")
  // Ngày cũ không quay lại khi rời ô.
  await day.focus()
  await day.blur()
  await expect(day).toHaveValue("")
  await expect(output).toHaveText("none | none | none to none | none")
})

test("date input: dán hoặc gõ ngày viết kiểu khác vẫn đọc được; năm 0026 và ngày không có là lỗi", async ({
  page,
}) => {
  const root = await lab(page, "Controlled")
  const day = root.getByRole("textbox", { name: "Day", exact: true })
  for (const [text, shown] of [
    ["2026-10-08", "10/08/2026"],
    ["3/5/2026", "03/05/2026"],
    [" 2026-03-05T09:30 ", "03/05/2026"],
    ["10202026", "10/20/2026"],
    ["１０／０８／２０２６", "10/08/2026"],
  ]) {
    await day.fill("")
    await copyText(page, text)
    await day.press("ControlOrMeta+v")
    await day.press("Tab")
    await expect(day, text).toHaveValue(shown)
    await expect(day, text).not.toHaveAttribute("aria-invalid", "true")
  }
  await day.fill("")
  await day.pressSequentially("1/2/2026")
  await expect(day).toHaveValue("01/02/2026")
  for (const text of ["12/31/0026", "02/29/2027"]) {
    await day.fill("")
    await day.pressSequentially(text)
    await expect(day, text).toHaveAttribute("aria-invalid", "true")
  }
  await day.fill("")
  await day.pressSequentially("02/29/2028")
  await expect(day).not.toHaveAttribute("aria-invalid", "true")
  await expect(root.locator("output")).toContainText("Tue Feb 29 2028 |")
})

// Chỉ Chrome cho giả bộ gõ (CDP).
test(
  "date input: bộ gõ tiếng Nhật ghép chữ xong mới đọc ngày",
  { tag: "@chromium" },
  async ({ page }) => {
    const root = await lab(page, "Controlled")
    const day = root.getByRole("textbox", { name: "Day", exact: true })
    await day.click()
    const cdp = await page.context().newCDPSession(page)
    for (const text of ["１", "１０", "１００８", "１００８２０２６"])
      await cdp.send("Input.imeSetComposition", {
        text,
        selectionStart: text.length,
        selectionEnd: text.length,
      })
    await expect(day).toHaveValue("１００８２０２６")
    await cdp.send("Input.insertText", { text: "１００８２０２６" })
    await expect(day).toHaveValue("10/08/2026")
    await expect(root.locator("output")).toContainText("Thu Oct 08 2026 |")
  }
)

test("date input: chữ gợi ý và câu lỗi theo ngôn ngữ", async ({ page }) => {
  for (const [region, name, typed, pattern, wrongDate, timeName, wrongTime] of [
    [
      "Vietnamese",
      "Ngày hẹn",
      "8/10/2026",
      "DD/MM/YYYY",
      "Nhập ngày dạng DD/MM/YYYY",
      "Giờ",
      "Nhập giờ dạng 09:30",
    ],
    [
      "Japanese",
      "予約日",
      "2026/10/8",
      "年/月/日",
      "年/月/日の形式で入力してください",
      "時刻",
      "09:30の形式で入力してください",
    ],
  ]) {
    const root = await lab(page, region)
    const day = root.getByRole("textbox", { name, exact: true })
    const time = root.getByRole("textbox", { name: timeName, exact: true })
    const problem = (field: typeof day) =>
      field.evaluate((el: HTMLInputElement) => el.validationMessage)
    await expect(day).toHaveAttribute("placeholder", pattern)
    await day.fill("99")
    await day.press("Tab")
    await expect(day).toHaveAttribute("aria-invalid", "true")
    expect(await problem(day)).toBe(wrongDate)
    await day.fill(typed)
    await day.press("Tab")
    await time.fill("99")
    await time.press("Tab")
    await expect(time).toHaveAttribute("aria-invalid", "true")
    expect(await problem(time)).toBe(wrongTime)
    await time.fill("21h15")
    await time.press("Tab")
    await expect(time).toHaveValue("21:15")
    expect(await problem(day)).toBe("")
    expect(await problem(time)).toBe("")
  }
})

test("date input: khoảng ngày và ngày kèm giờ, gạch nối đứng ngay sau ngày đầu", async ({
  page,
}) => {
  await page.goto(URL)
  const pairs = page.locator("[data-date-input]", {
    has: page.locator("[data-slot=input-group-text]"),
  })
  const filled = await pairs.evaluateAll((els) =>
    els.flatMap((el) => {
      const input = el.querySelector("input")!
      if (!input.value) return []
      const s = getComputedStyle(input)
      const text = document.createElement("canvas").getContext("2d")!
      text.font = s.font
      // Chỗ trống trong ô, sau chữ.
      return (
        input.getBoundingClientRect().width -
        parseFloat(s.paddingLeft) -
        text.measureText(input.value).width
      )
    })
  )
  expect(filled.length).toBeGreaterThan(0)
  for (const rest of filled) expect(rest).toBeLessThan(6)
})

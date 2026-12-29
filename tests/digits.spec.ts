import { expect, test, type Page } from "@playwright/test"

import { localeDigits, plainDigits } from "../registry/healing/lib/digits"
import {
  dateLocale,
  weekOfYear,
  type WeekStart,
} from "../registry/healing/lib/time"

import { copyText } from "./clipboard"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Chữ số của ngôn ngữ khác: ô nào tự đọc số cũng nhận chữ số của bàn phím tiếng Ả Rập, Ba Tư, Nhật; lịch và giờ viết một kiểu
// chữ số theo locale; tên tháng là của đúng các ô ngày đang vẽ; tuần bắt đầu từ ngày nào cũng được.

const ARABIC = "٠١٢٣٤٥٦٧٨٩"
const PERSIAN = "۰۱۲۳۴۵۶۷۸۹"
const WIDE = "０１２３４５６７８９"
const SETS = [ARABIC, PERSIAN, WIDE]
const write = (text: string, digits: string) =>
  text.replace(/\d/g, (d) => digits[Number(d)]!)

async function open(page: Page, path = "/review/digits") {
  await page.goto(path)
  await ready(page)
  return (name: string) => page.locator(`[data-case="${name}"]`)
}

async function paste(page: Page, text: string) {
  await copyText(page, text)
  await page.keyboard.press("ControlOrMeta+v")
}

/** Bấm một phím không có trên bàn phím Latin. */
const press = (page: Page, key: string) =>
  page.evaluate(
    (key) =>
      document.activeElement!.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
      ),
    key
  )

test("digits: đổi chữ số, dấu thập phân, dấu trừ; bỏ dấu phân nhóm và ký tự ẩn", () => {
  for (const set of SETS)
    expect(plainDigits(write("0123456789", set))).toBe("0123456789")
  expect(plainDigits("١٬٢٣٤٫٥")).toBe("1234.5")
  expect(plainDigits("\u200e−٢٧\u200f/\u061c٣")).toBe("-27/3")
  expect(plainDigits("8/10/2026 9h30 #FF00aa")).toBe("8/10/2026 9h30 #FF00aa")
  expect(localeDigits(2026, "ar-EG")).toBe("٢٠٢٦")
  expect(localeDigits(2026, "fa-IR")).toBe("۲۰۲۶")
  expect(localeDigits(2026, "ar-EG-u-nu-latn")).toBe("2026")
  expect(localeDigits(2026, "vi-VN")).toBe("2026")
})

test("digits: tên tháng theo dương lịch khi lịch của ngôn ngữ có tháng khác", () => {
  const month = (locale: string) =>
    new Intl.DateTimeFormat(dateLocale(locale), {
      month: "long",
      year: "numeric",
    }).format(new Date(2026, 9, 8))
  expect(month("fa-IR")).toBe("اکتبر ۲۰۲۶")
  expect(month("ar-SA-u-ca-islamic-umalqura-nu-latn")).toBe("أكتوبر 2026")
  // Lịch chỉ đếm năm khác thì giữ: người Thái, Nhật đọc năm theo cách của họ.
  expect(dateLocale("th-TH")).toBe("th-TH")
  expect(dateLocale("ja-JP-u-ca-japanese")).toBe("ja-JP-u-ca-japanese")
  expect(dateLocale("en-US")).toBe("en-US")
  expect(dateLocale(dateLocale("fa-IR"))).toBe(dateLocale("fa-IR"))
})

test("digits: số tuần khi tuần bắt đầu từ mỗi ngày", () => {
  // 1/1/2027 là Thứ sáu. Thứ hai: ISO, tuần 53 của 2026; ngày khác: tuần có 1/1 là tuần 1.
  const weeks = (d: Date) =>
    [0, 1, 2, 3, 4, 5, 6].map((s) => weekOfYear(d, s as WeekStart))
  expect(weeks(new Date(2027, 0, 1))).toEqual([1, 53, 1, 1, 1, 1, 1])
  expect(weeks(new Date(2027, 0, 2))).toEqual([1, 53, 1, 1, 1, 1, 2])
  expect(weeks(new Date(2026, 11, 31))).toEqual([1, 53, 1, 1, 1, 53, 1])
  expect(weeks(new Date(2026, 9, 8))).toEqual([41, 41, 41, 41, 41, 41, 41])
})

test("digits: Date input nhận chữ số của bàn phím khác, có dấu ngăn, viết 0 đến 9", async ({
  page,
}) => {
  test.slow()
  const at = await open(page)
  const day = at("date ar").getByRole("textbox", { name: "Date" })
  const value = at("date ar").locator("output")
  await expect(day).toHaveAttribute("placeholder", "DD/MM/YYYY")
  for (const set of SETS) {
    await day.fill("")
    await expect(value).toHaveText("")
    await day.pressSequentially(write("08102026", set))
    await expect(day).toHaveValue("08/10/2026")
    await expect(value).toHaveText("2026-10-08")
  }
  // Dán đè lên ngày cũ: chữ dán ngắn hơn, có ký tự ẩn của Intl.
  await day.selectText()
  await paste(page, "٣\u200f/٥\u200f/٢٠٢٦")
  await day.press("Tab")
  await expect(day).toHaveValue("03/05/2026")
  await expect(value).toHaveText("2026-05-03")

  for (const [name, text] of [
    ["date sa", "08/10/2026"],
    ["date fa", "2026/10/08"],
    ["date he", "08.10.2026"],
  ] as const)
    await expect(at(name).getByRole("textbox")).toHaveValue(text)
})

test("digits: ô giờ, thanh trượt, ô màu, ô số nhận chữ số của bàn phím khác", async ({
  page,
}) => {
  test.slow()
  const at = await open(page)
  for (const set of SETS) {
    const time = at("time").getByRole("combobox", { name: "Time" })
    await time.fill(write("21:45", set))
    await time.press("Enter")
    await expect(time).toHaveValue("21:45")
    await expect(at("time").locator("output")).toHaveText("21:45")
    await time.fill("08:00")
    await time.press("Enter")

    const number = at("number").getByRole("textbox", { name: "Guests" })
    await number.fill(write("42", set))
    await number.press("Tab")
    await expect(at("number").locator("output")).toHaveText("42")
    await number.fill("")
    await number.press("Tab")

    const red = at("color rgb").getByRole("textbox").first()
    await red.fill(write("128", set))
    await expect(red).toHaveValue("128")
    await red.press("Enter")
    await expect(at("color rgb").locator("output")).toHaveText(/^#80/)
    await red.fill("37")
    await red.press("Enter")

    const code = at("color code").getByRole("textbox", { name: "Color code" })
    await code.fill(`#${write("008800", set)}`)
    await code.press("Enter")
    await expect(at("color code").locator("output")).toHaveText("#008800")
    await code.fill("#FF0000")
    await code.press("Enter")
  }
  // Số âm có phần lẻ, viết như Intl viết ra: dấu trừ −, dấu thập phân ٫.
  await at("slider").getByText("10", { exact: true }).click()
  const balance = at("slider").getByRole("textbox")
  await balance.fill("−٢٧٫٥")
  await balance.press("Enter")
  await expect(at("slider").locator("output")).toHaveText("-27.5")
})

test("digits: danh sách giờ và bộ câu hỏi nghe phím số của bàn phím khác", async ({
  page,
}) => {
  const at = await open(page)
  const time = at("time").getByRole("combobox", { name: "Time" })
  await time.click()
  const hours = page.getByRole("listbox", { name: "Hour" })
  await hours.focus()
  for (const set of [ARABIC, PERSIAN]) {
    await press(page, write("2", set))
    await press(page, write("1", set))
    await expect(hours.getByRole("option", { selected: true })).toHaveText("21")
    await press(page, write("7", set))
    await expect(hours.getByRole("option", { selected: true })).toHaveText("07")
    await page.waitForTimeout(850)
  }
  await page.keyboard.press("Escape")

  const plan = at("questions")
  await plan.getByRole("radio", { name: "Basic" }).focus()
  await press(page, "٢")
  await expect(plan.getByRole("radio", { name: "Team" })).toBeChecked()
  await press(page, "۳")
  await expect(plan.getByRole("radio", { name: "Business" })).toBeChecked()
})

test("digits: mã một lần nhận chữ số gõ, dán; thiếu số thì form chưa gửi", async ({
  page,
}) => {
  test.slow()
  // Firefox bỏ qua clipboardData đưa vào lúc tạo sự kiện dán.
  await page.addInitScript(() => {
    window.ClipboardEvent = class extends ClipboardEvent {
      constructor(type: string, init?: ClipboardEventInit) {
        super(type, { ...init, clipboardData: undefined })
      }
    }
  })
  const at = await open(page)
  const slotsOf = (name: string) =>
    at(name).locator("[data-slot=input-otp-slot]")
  const text = (name: string) =>
    slotsOf(name).evaluateAll((all) =>
      all.map((slot) => (slot as HTMLInputElement).value).join("")
    )
  const slots = slotsOf("code")
  const clear = async () => {
    await slots.last().focus()
    for (let i = 0; i < 4; i++) await page.keyboard.press("Backspace")
    await expect.poll(() => text("code")).toBe("")
  }
  for (const set of SETS) {
    await slots.first().focus()
    for (const digit of write("1234", set)) await page.keyboard.type(digit)
    await expect.poll(() => text("code")).toBe("1234")
    await expect(at("code").locator("output")).toHaveText("1234")
    await clear()
    await slots.first().focus()
    await paste(page, write("5678", set))
    await expect.poll(() => text("code")).toBe("5678")
    await expect(at("code").locator("output")).toHaveText("5678")
    await clear()
  }

  await slotsOf("code letters").first().focus()
  await paste(page, "A٣b４")
  await expect.poll(() => text("code letters")).toBe("A3b4")
  // Nơi dùng tự lọc thì giữ nguyên chữ gõ vào.
  await slotsOf("code any").first().focus()
  await paste(page, "٣A")
  await expect.poll(() => text("code any")).toBe("٣A")

  const form = at("code required").locator("form")
  const send = form.getByRole("button", { name: "Send" })
  await slotsOf("code required").first().focus()
  await page.keyboard.type("١")
  await send.click()
  await expect(form).not.toHaveAttribute("data-sent")
  await slotsOf("code required").nth(1).focus()
  for (const digit of "٢٣٤") await page.keyboard.type(digit)
  await send.click()
  await expect(form).toHaveAttribute("data-sent", "1234")
})

// Chỉ Chrome cho giả bộ gõ (CDP).
test(
  "digits: mã một lần, bộ gõ tiếng Nhật ghép chữ số toàn khổ xong mới vào ô",
  { tag: "@chromium" },
  async ({ page }) => {
    const at = await open(page)
    const first = at("code").locator("[data-slot=input-otp-slot]").first()
    await first.focus()
    const cdp = await page.context().newCDPSession(page)
    await cdp.send("Input.imeSetComposition", {
      text: "９",
      selectionStart: 1,
      selectionEnd: 1,
    })
    await cdp.send("Input.insertText", { text: "９" })
    await expect(first).toHaveValue("9")
    await expect(at("code").locator("output")).toHaveText("9")
  }
)

test("digits: ô số trang của bảng", async ({ page }) => {
  const [url, change] = ["/view/data-table-01", "Page number"]
  await open(page, url)
  const input = page.getByRole("textbox", { name: change })
  await input.fill("٢")
  await expect(input).toHaveValue("2")
  await input.press("Enter")
  await expect(input).toHaveValue("2")
  await expect(
    page.getByRole("button", { name: "Page 2", exact: true })
  ).toHaveAttribute("aria-current", "page")
})

test("digits: lịch viết một kiểu chữ số, tháng dương lịch, tuần từ Thứ bảy", async ({
  page,
}) => {
  const at = await open(page)
  const month = (name: string) =>
    at(name).locator("[data-slot=calendar-period]").allInnerTexts()
  const days = (name: string) =>
    at(name).locator("tbody [data-day], tbody [data-label]").first()
  expect(await month("calendar ar")).toEqual(["أكتوبر", "٢٠٢٦"])
  expect(await month("calendar ar latin")).toEqual(["أكتوبر", "2026"])
  expect(await month("calendar hijri")).toEqual(["أكتوبر", "٢٠٢٦"])
  expect(await month("calendar fa")).toEqual(["اکتبر", "۲۰۲۶"])
  expect((await month("calendar th"))[1]).toContain("2569")

  const heads = at("calendar ar").getByRole("columnheader")
  await expect(heads.nth(1)).toHaveAttribute("abbr", "السبت")
  await expect(heads.last()).toHaveAttribute("abbr", "الجمعة")
  await expect(
    at("calendar ar").locator("[data-slot=calendar-week-number]")
  ).toHaveText(["٤٠", "٤١", "٤٢", "٤٣", "٤٤", "٤٥"])
  await expect(
    at("calendar ar").getByRole("rowheader", { name: "Week 41" })
  ).toHaveCount(1)
  // Ngày ngoài tháng vẽ bằng CSS: 26/9 là Thứ bảy.
  await expect(days("calendar ar")).toHaveAttribute("data-label", "٢٦")
  await expect(days("calendar ar latin")).toHaveAttribute("data-label", "26")
  await expect(at("calendar ar").locator("[data-selected]")).toHaveText("٨")
  await expect(at("calendar hijri").locator("[data-selected]")).toContainText(
    "٨"
  )

  // Home, End tới đầu tuần, cuối tuần của lịch này.
  await at("calendar ar").locator("[data-selected]").focus()
  await page.keyboard.press("Home")
  await expect(page.locator(":focus")).toHaveText("٣")
  await page.keyboard.press("End")
  await expect(page.locator(":focus")).toHaveText("٩")
})

test("digits: các lịch công việc cũng một kiểu chữ số, không lẫn 0 đến 9", async ({
  page,
}) => {
  const at = await open(page)
  // Chữ có sẵn bằng tiếng Anh ("Week 41", "+2 more") thì nơi dùng dịch; phần viết theo locale không còn chữ số Latin nào.
  const latin = (name: string) =>
    at(name).evaluate((el) => {
      const text = el.cloneNode(true) as HTMLElement
      text.querySelector("figcaption")!.remove()
      return (
        text
          .textContent!.replace(/Week \d+|\+\d+ more/g, "")
          .match(/[0-9]+/g) ?? []
      )
    })
  for (const [name, some] of [
    ["events month", "٣١"],
    ["events phone", "+٢"],
    ["events week", "۹"],
    ["events agenda", "٩:٣٠"],
    ["planner", "١٠:٣٠"],
    ["slots", "٩:٠٠"],
    ["schedule", "٩"],
    ["gantt", "۱۰"],
    ["calendar ar", "٣١"],
    ["calendar fa", "۳۱"],
  ] as const) {
    await expect(at(name), name).toContainText(some)
    expect(await latin(name), name).toEqual([])
  }
  for (const name of ["events month", "planner", "slots", "schedule"])
    expect(
      await at(name)
        .locator("span:not(.sr-only)")
        .filter({ hasText: /^(السبت|الجمعة)/ })
        .evaluateAll((all) =>
          all
            .filter((el) => el.checkVisibility())
            .sort(
              (a, b) =>
                b.getBoundingClientRect().x - a.getBoundingClientRect().x
            )
            .map((el) => el.textContent!.slice(0, 5))
        ),
      name
    ).toEqual(["السبت", "الجمع"])
  await expect(at("heatmap")).toContainText("اکتبر")
  await expect(at("heatmap")).not.toContainText("مهر")
  await expect(at("gantt")).toContainText("۳ اکتبر")
})

test("digits: Date picker theo ngày đầu tuần, khoảng tuần này và tuần trước cũng vậy", async ({
  page,
}) => {
  test.slow()
  const at = await open(page)
  for (const [name, first, week, last] of [
    ["picker ar", "السبت", "2026-10-10/2026-10-16", "2026-10-03/2026-10-09"],
    [
      "picker monday",
      "Monday",
      "2026-10-12/2026-10-18",
      "2026-10-05/2026-10-11",
    ],
  ] as const) {
    for (const [preset, range] of [
      ["This week", week],
      ["Last week", last],
    ] as const) {
      await at(name).getByRole("button").first().click()
      const popup = page.getByRole("dialog")
      await expect(popup.getByRole("columnheader").first()).toHaveAttribute(
        "abbr",
        first
      )
      await settled(popup)
      await popup.getByRole("button", { name: preset }).click()
      await expect(popup.getByRole("button", { name: preset })).toHaveAttribute(
        "aria-pressed",
        "true"
      )
      await popup.getByRole("button", { name: "Apply" }).click()
      await expect(at(name).locator("output")).toHaveText(range)
      await expect(popup).toHaveCount(0)
    }
  }
})

test("digits: sheet chọn ngày trên điện thoại theo tiếng Ba Tư, Ả Rập", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const at = await open(page)
  const button = at("picker sheet fa").getByRole("button")
  await expect(button).toHaveText("۸ اکتبر ۲۰۲۶")
  await button.click()
  const sheet = page.getByRole("dialog")
  await expect(sheet.getByRole("columnheader").first()).toHaveAttribute(
    "abbr",
    "شنبه"
  )
  await settled(sheet)
  await sheet.locator("[data-slot=calendar-period]").first().click()
  await expect(
    sheet.getByRole("spinbutton", { name: "Month" })
  ).toHaveAttribute("aria-valuetext", "اکتبر")
  await expect(sheet.getByRole("spinbutton", { name: "Year" })).toHaveAttribute(
    "aria-valuetext",
    "۲۰۲۶"
  )
  await page.keyboard.press("Escape")
  await expect(sheet).toHaveCount(0)

  await at("picker sheet range").getByRole("button").click()
  await expect(sheet.getByRole("columnheader").first()).toHaveAttribute(
    "abbr",
    "السبت"
  )
  await expect(sheet.getByText("أكتوبر ٢٠٢٦").first()).toBeVisible()
})

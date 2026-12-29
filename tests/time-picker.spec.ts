import { expect, test, type Page } from "@playwright/test"

import { readTime } from "../registry/healing/lib/time"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Time picker: ô gõ được (combobox mở hộp thoại). Gõ thẳng, menu cột Giờ, Phút, Buổi, câu lỗi khi gõ sai, gửi form.
const PAGE = "/docs/components/time-picker"
const LAB = "/review/date-time"

const open = async (page: Page, url: string) => {
  await page.goto(url)
  await ready(page)
}
const field = (page: Page) => page.getByRole("combobox", { name: "Giờ hẹn" })
const menuOf = (page: Page) => page.getByRole("dialog", { name: "Choose time" })
const chosen = (page: Page, column: string) =>
  menuOf(page)
    .getByRole("listbox", { name: column })
    .getByRole("option", { selected: true })

test("time-picker: đọc được nhiều cách gõ giờ", () => {
  const vi = { am: "SA", pm: "CH" }
  const ja = { am: "午前", pm: "午後" }
  const cases: [string, string | null, Parameters<typeof readTime>[1]][] = [
    ["9", "09:00", { format: "12h" }],
    ["930", "09:30", { format: "12h" }],
    ["9.30", "09:30", { format: "24h" }],
    ["9h30", "09:30", { format: "24h" }],
    ["9 giờ 30 phút", "09:30", { format: "24h" }],
    ["9 Uhr 30", "09:30", { format: "24h" }],
    ["９：３０", "09:30", { format: "24h" }],
    ["9:30 pm", "21:30", { format: "12h" }],
    ["9:30 p.m.", "21:30", { format: "12h" }],
    ["21:30", "21:30", { format: "12h" }],
    ["9:30 CH", "21:30", { format: "12h", labels: vi }],
    ["午後9時30分", "21:30", { format: "12h", labels: ja }],
    // Không ghi buổi: giữ buổi của giờ đang có; 12 là 12 giờ trưa.
    ["9", "21:00", { format: "12h", current: "14:00" }],
    ["12", "12:00", { format: "12h", current: "09:00" }],
    ["12 am", "00:00", { format: "12h" }],
    ["0:15", "00:15", { format: "12h", current: "15:00" }],
    // Không phải giờ.
    ["", null, { format: "24h" }],
    ["abc", null, { format: "24h" }],
    ["9abc", null, { format: "24h" }],
    ["24:00", null, { format: "24h" }],
    ["9:75", null, { format: "24h" }],
    ["13 am", null, { format: "12h" }],
    ["12345", null, { format: "24h" }],
  ]
  expect(
    cases.map(([text, , options]) => [text, readTime(text, options)])
  ).toEqual(cases.map(([text, value]) => [text, value]))
})

test("time-picker: bấm ô thì mở menu mà vẫn gõ được, menu đi theo chữ đang gõ, Enter nhận và đóng", async ({
  page,
}) => {
  await open(page, PAGE)
  const input = field(page)
  await expect(input).toHaveValue("09:30 AM")
  await expect(input).toHaveAttribute("aria-haspopup", "dialog")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await input.click()
  await expect(menuOf(page)).toBeVisible()
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await expect(input).toBeFocused()
  // Chữ được chọn hết: gõ là thay luôn.
  await page.keyboard.type("215")
  await expect(input).toHaveValue("215")
  await expect(chosen(page, "Hours")).toHaveText("02")
  await expect(chosen(page, "Minutes")).toHaveText("15")
  await expect(page.getByText("Đã chọn: 09:30")).toBeVisible()
  await page.keyboard.type(" pm")
  await page.keyboard.press("Enter")
  await expect(menuOf(page)).toBeHidden()
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("02:15 PM")
  await expect(page.getByText("Đã chọn: 14:15")).toBeVisible()
})

test("time-picker: ↓ vào cột Giờ, ↑ ↓ và gõ số đổi giờ ngay, Tab sang cột kế, Enter đóng và trả focus", async ({
  page,
}) => {
  await open(page, PAGE)
  const input = field(page)
  await input.focus()
  await page.keyboard.press("ArrowDown")
  const hours = menuOf(page).getByRole("listbox", { name: "Hours" })
  await expect(hours).toBeFocused()
  await expect(chosen(page, "Hours")).toHaveText("09")
  await page.keyboard.press("ArrowDown")
  await expect(chosen(page, "Hours")).toHaveText("10")
  await expect(menuOf(page)).toBeVisible()
  await page.keyboard.type("11")
  await expect(chosen(page, "Hours")).toHaveText("11")
  await page.keyboard.press("Tab")
  await expect(
    menuOf(page).getByRole("listbox", { name: "Minutes" })
  ).toBeFocused()
  await page.keyboard.press("ArrowUp")
  await expect(chosen(page, "Minutes")).toHaveText("25")
  await page.keyboard.press("Tab")
  await page.keyboard.type("p")
  await expect(chosen(page, "Period")).toHaveText("PM")
  await page.keyboard.press("Enter")
  await expect(menuOf(page)).toBeHidden()
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("11:25 PM")
  await expect(page.getByText("Đã chọn: 23:25")).toBeVisible()
})

test("time-picker: Esc bỏ chữ đang gõ; bấm nhãn chỉ đưa con trỏ vào ô; lỗi của form hiện khi giờ trước 08:00", async ({
  page,
}) => {
  await open(page, PAGE)
  const input = field(page)
  await page.getByText("Giờ hẹn", { exact: true }).click()
  await expect(input).toBeFocused()
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await input.pressSequentially("7")
  await page.keyboard.press("Escape")
  await expect(input).toHaveValue("09:30 AM")

  await input.click()
  await settled(menuOf(page))
  await menuOf(page)
    .getByRole("listbox", { name: "Hours" })
    .getByRole("option", { name: "07" })
    .click()
  await expect(
    page.getByText("Phòng khám mở cửa từ 08:00.", { exact: true })
  ).toBeVisible()
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await page.keyboard.press("Escape")
  await expect(menuOf(page)).toBeHidden()
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("07:30 AM")
})

test("time-picker: 24h không có cột Period, bước 15; phút gõ tay lệch bước vẫn có trong cột", async ({
  page,
}) => {
  await open(page, PAGE)
  const input = page.getByRole("combobox", { name: "Giờ nhắc (24h)" })
  await input.click()
  const menu = menuOf(page)
  await expect(menu.getByRole("listbox")).toHaveCount(2)
  const minutes = menu.getByRole("listbox", { name: "Minutes" })
  await expect(
    menu.getByRole("listbox", { name: "Hours" }).getByRole("option")
  ).toHaveCount(24)
  await expect(minutes.getByRole("option")).toHaveCount(4)
  await expect(chosen(page, "Hours")).toHaveText("14")
  await input.fill("8:07")
  await expect(minutes.getByRole("option")).toHaveCount(5)
  await expect(chosen(page, "Minutes")).toHaveText("07")
  await page.keyboard.press("Tab")
  await expect(menu).toBeHidden()
  await expect(input).toHaveValue("08:07")
})

test("time-picker: chỉ đọc không mở, không gõ được; cỡ 32 36 40, icon 16 16 20, bo 8 (Figma)", async ({
  page,
}) => {
  await open(page, PAGE)
  const locked = page.getByRole("combobox", { name: "Chỉ đọc" })
  await locked.click()
  await page.keyboard.type("9")
  await page.keyboard.press("ArrowDown")
  await expect(locked).toHaveValue("07:00 AM")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  for (const [size, height, icon] of [
    ["xs", "32px", "16px"],
    ["sm", "36px", "16px"],
    ["md", "40px", "20px"],
  ] as const) {
    const frame = page.locator("[data-slot=time-picker]", {
      has: page.getByRole("combobox", { name: `Cỡ ${size}` }),
    })
    await expect(frame).toHaveCSS("height", height)
    await expect(frame).toHaveCSS("border-top-left-radius", "8px")
    await expect(frame.locator("[data-slot=time-picker-icon] svg")).toHaveCSS(
      "width",
      icon
    )
  }
})

for (const form of ["Native form", "Base UI form"]) {
  test(`time-picker: gõ sai thì có câu lỗi và ${form} không gửi; sửa xong thì gửi "HH:mm"`, async ({
    page,
  }) => {
    await open(page, LAB)
    const root = page.getByRole("region", { name: form, exact: true })
    const input = root.getByRole("combobox", { name: "Pickup time" })
    await input.fill("half past nine")
    await input.press("Tab")
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await expect(root.getByText("Enter a time like 09:30 AM")).toBeVisible()
    await expect(input).toHaveAccessibleDescription(
      "Enter a time like 09:30 AM"
    )
    await root.getByRole("textbox", { name: "Meeting" }).fill("10/08/2026")
    await root.getByRole("textbox", { name: "Time" }).fill("14:00")
    await root.getByRole("button", { name: "Book" }).click()
    await expect(input).toBeFocused()
    await expect(root.locator("output")).toHaveText("")
    await input.fill("930 pm")
    await input.press("Enter")
    await expect(input).toHaveValue("09:30 PM")
    await expect(input).not.toHaveAttribute("aria-invalid", "true")
    await expect(root.locator("output")).toHaveText(
      /^pickup=21:30 meeting=2026-10-08T14:00 /
    )
  })
}

test("time-picker: trong Dialog, Esc đóng menu trước, rồi bỏ chữ đang gõ, sau cùng mới đóng Dialog", async ({
  page,
}) => {
  await open(page, LAB)
  await page.getByRole("button", { name: "Open dialog" }).click()
  const dialog = page.getByRole("dialog", { name: "New reminder" })
  const input = dialog.getByRole("combobox", { name: "Reminder time" })
  await settled(dialog)
  await input.click()
  await expect(menuOf(page)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(menuOf(page)).toHaveCount(0)
  await expect(input).toBeFocused()
  await page.keyboard.type("8")
  await page.keyboard.press("Escape")
  await expect(input).toHaveValue("")
  // Qua lúc Dialog biến mất (nếu có) rồi mới xem: Dialog vẫn còn, focus vẫn ở ô.
  await page.waitForTimeout(400)
  await expect(dialog).toBeVisible()
  await expect(input).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
})

test("time-picker: nơi dùng đổi giá trị thì ô đổi theo; xoá trắng ô thì báo null", async ({
  page,
}) => {
  await open(page, LAB)
  const root = page.getByRole("region", { name: "Controlled", exact: true })
  const input = root.getByRole("combobox", { name: "Alarm" })
  await root.getByRole("button", { name: "Fill all" }).click()
  await expect(input).toHaveValue("02:30 PM")
  await input.fill("")
  await input.press("Tab")
  await expect(root.locator("output")).toHaveText(/\| none$/)
  await expect(input).not.toHaveAttribute("aria-invalid", "true")
  await input.fill("7")
  await input.press("Tab")
  await expect(root.locator("output")).toHaveText(/\| 07:00$/)
  await root.getByRole("button", { name: "Clear all" }).click()
  await expect(input).toHaveValue("")
})

test("time-picker: tiếng Nhật kiểu 12h viết buổi trước giờ, cột buổi đứng đầu; tiếng Việt theo 24h", async ({
  page,
}) => {
  await open(page, LAB)
  const ja = page.getByRole("combobox", { name: "予約時刻" })
  await ja.fill("午後9時30分")
  await expect(ja).toBeFocused()
  await ja.press("ArrowDown")
  const columns = page.getByRole("dialog").getByRole("listbox")
  await expect(columns).toHaveCount(3)
  await expect(columns.first().getByRole("option")).toHaveText(["午前", "午後"])
  await expect(ja).toHaveValue("午後 09:30")
  await page.keyboard.press("Escape")

  const vi = page.getByRole("combobox", { name: "Giờ hẹn" })
  await vi.fill("21h15")
  await vi.press("Tab")
  await expect(vi).toHaveValue("21:15")
  await vi.fill("chín giờ")
  await vi.press("Tab")
  await expect(vi).toHaveAttribute("aria-invalid", "true")
  expect(
    await vi.evaluate((el: HTMLInputElement) => el.validationMessage)
  ).toBe("Nhập giờ dạng 09:30")
})

test.describe("màn cảm ứng", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 800 },
  })

  test("time-picker: chạm ô thì vào thẳng menu, không bật bàn phím ảo", async ({
    page,
  }) => {
    await open(page, PAGE)
    const input = field(page)
    // inputmode none: chạm vào ô không bật bàn phím ảo.
    await expect(input).toHaveAttribute("inputmode", "none")
    await input.tap()
    await expect(
      menuOf(page).getByRole("listbox", { name: "Hours" })
    ).toBeFocused()
    await settled(menuOf(page))
    await menuOf(page).getByRole("option", { name: "11" }).tap()
    await expect(input).toHaveValue("11:30 AM")
  })
})

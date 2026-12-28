import { expect, test, type Locator, type Page } from "@playwright/test"
import { fillIn } from "./fill-in"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Date picker: cỡ lịch nổi theo Figma (.Date picker menu single-date 328 × 504, dual-dates 808 × 452),
// chọn là nháp (Apply mới đổi, Cancel giữ nguyên), ô gõ ngày, preset.

const URL = "/docs/components/date-picker"
const LAB = "/review/date-time"

/** Mở trang, chờ React gắn xong sự kiện rồi mới bấm. */
async function openPage(page: Page) {
  await page.goto(URL)
  await ready(page)
}

/** Khu thử trong trang review, theo tên. */
async function lab(page: Page, name: string) {
  await page.goto(LAB)
  await ready(page)
  return page.getByRole("region", { name, exact: true })
}

test("date picker: cỡ lịch nổi như Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const triggers = page.locator('[data-slot="date-picker-trigger"]')
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(triggers.first()).toHaveText("Select date")
  await expect(triggers.first()).toHaveCSS("height", "32px")

  await triggers.first().click()
  await expect(content).toBeVisible()
  await expect(content).toHaveCSS("width", "328px")
  await expect(content).toHaveCSS("height", "504px")
  await page.keyboard.press("Escape")
  await expect(content).toBeHidden()
  await expect(triggers.first()).toBeFocused()

  await expect(triggers.nth(1)).toHaveText("Oct 8, 2026 – Oct 14, 2026")
  await triggers.nth(1).click()
  await expect(content).toHaveCSS("width", "808px")
  await expect(content).toHaveCSS("height", "452px")
})

test("date picker: nút ở giữa màn điện thoại thì cả bảng vẫn nằm trong màn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 664 })
  await openPage(page)
  const content = page.locator('[data-slot="date-picker-content"]')
  // Một ngày, khoảng ngày, ngày và giờ.
  for (const [index, height] of [
    [0, 504],
    [1, 548],
    [3, 552],
  ]) {
    const trigger = page.locator('[data-slot="date-picker-trigger"]').nth(index)
    await trigger.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    await trigger.click()
    await settled(content)
    const box = (await content.boundingBox())!
    expect(box.height).toBe(height)
    expect(box.y).toBeGreaterThan(0)
    expect(box.y + box.height).toBeLessThan(664)
    await page.keyboard.press("Escape")
    await expect(content).toHaveCount(0)
  }
})

for (const scrolls of [true, false])
  test(`date picker: màn thấp thì lịch cuộn, chân bảng đứng yên và không che ngày đang focus${scrolls ? "" : ", trình duyệt không tự cuộn khi còn thấy một phần (Firefox, Safari)"}`, async ({
    page,
  }) => {
    if (!scrolls)
      await page.addInitScript(() => {
        const { focus } = HTMLElement.prototype
        HTMLElement.prototype.focus = function (options) {
          focus.call(this, { ...options, preventScroll: true })
        }
      })
    await page.setViewportSize({ width: 844, height: 390 })
    await openPage(page)
    const content = page.locator('[data-slot="date-picker-content"]')
    // Thả xuống (một ngày, khoảng ngày), hộp thoại (một ngày, khoảng ngày).
    for (const index of [0, 1, 4, 5]) {
      await page.locator('[data-slot="date-picker-trigger"]').nth(index).click()
      await settled(content)
      const box = (await content.boundingBox())!
      expect(box.y).toBeGreaterThan(0)
      expect(box.y + box.height).toBeLessThan(390)

      const apply = content.getByRole("button", { name: "Apply" })
      const at = async () => (await apply.boundingBox())!.y
      const before = await at()
      expect(before).toBeLessThan(box.y + box.height)
      // Đi hết cả tháng: ngày nào cũng nằm trên chân bảng.
      await page.keyboard.press("PageDown")
      for (let row = 0; row < 7; row++) {
        await page.keyboard.press("ArrowDown")
        const gap = await content.evaluate((el) => {
          const day = document.activeElement as HTMLElement
          const footer = el.querySelector(".sticky")!
          return (
            footer.getBoundingClientRect().top -
            day.getBoundingClientRect().bottom
          )
        })
        expect(gap, `khung ${index}, hàng ${row}`).toBeGreaterThanOrEqual(0)
      }
      expect(await at()).toBe(before)
      await page.keyboard.press("Escape")
      await expect(content).toHaveCount(0)
    }
  })

test("date picker: phóng to 400% thì chân bảng cuộn cùng lịch, không che mất lịch", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 256 })
  await openPage(page)
  const content = page.locator('[data-slot="date-picker-content"]')
  // Khoảng ngày có preset: chân ba hàng cao 164. Thả xuống, rồi hộp thoại.
  for (const index of [1, 5]) {
    await page.locator('[data-slot="date-picker-trigger"]').nth(index).click()
    await settled(content)
    // Phần lịch đang thấy: từ mép trên khung tới chân bảng (hoặc hết khung khi chân nằm bên dưới).
    const room = await content.evaluate((el) => {
      const frame = el.getBoundingClientRect()
      const footer = el.querySelector(".sticky")!.getBoundingClientRect()
      return Math.min(footer.top, frame.bottom) - frame.top
    })
    expect(room).toBeGreaterThan(160)
    await page.keyboard.press("PageDown")
    for (let row = 0; row < 7; row++) {
      await page.keyboard.press("ArrowDown")
      const seen = await content.evaluate(() => {
        const day = document.activeElement!
        const { x, width, top, bottom } = day.getBoundingClientRect()
        return [top + 3, bottom - 3].every((y) =>
          day.contains(document.elementFromPoint(x + width / 2, y))
        )
      })
      expect(seen, `khung ${index}, hàng ${row}`).toBe(true)
    }
    const apply = content.getByRole("button", { name: "Apply" })
    await apply.scrollIntoViewIfNeeded()
    await expect(apply).toBeInViewport({ ratio: 1 })
    await page.keyboard.press("Escape")
    await expect(content).toHaveCount(0)
  }
})

test("date picker: chọn là nháp, Apply đổi, Cancel giữ", async ({ page }) => {
  await openPage(page)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').first()
  const dialog = page.getByRole("dialog", { name: "Choose date" })

  await trigger.click()
  await settled(dialog)
  await dialog
    .getByRole("button", { name: "Thursday, October 15, 2026" })
    .click()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expect(trigger).toHaveText("Select date")

  await trigger.click()
  await settled(dialog)
  await dialog
    .getByRole("button", { name: "Thursday, October 15, 2026" })
    .click()
  await expect(dialog.getByRole("textbox", { name: "Date" })).toHaveValue(
    "10/15/2026"
  )
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 15, 2026")
  await expect(page.getByText("Đã chọn: 15/10/2026")).toBeVisible()

  // Gõ ngày: lịch nhảy tới tháng đó; gõ sai thì aria-invalid.
  await trigger.click()
  await settled(dialog)
  const input = dialog.getByRole("textbox", { name: "Date" })
  await input.fill("13/40/2026")
  await input.press("Enter")
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await input.fill("02/03/2027")
  await input.press("Enter")
  await expect(
    dialog.getByRole("button", { name: "Wednesday, February 3, 2027" })
  ).toHaveAttribute("data-selected", "true")
  await dialog.getByRole("button", { name: "Today" }).click()
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 30, 2026")
})

test("date picker: mở bằng phím hay chuột đều đứng ngay ở ngày đang chọn, chưa chọn thì hôm nay", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').first()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  const day = (name: string) => dialog.getByRole("button", { name })

  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(day("Friday, October 30, 2026")).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.press("Enter")
  await expect(day("Thursday, October 29, 2026")).toHaveAttribute(
    "data-selected",
    "true"
  )
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 29, 2026")

  await trigger.click()
  await expect(day("Thursday, October 29, 2026")).toBeFocused()
  await page.keyboard.press("Escape")

  // Khoảng ngày: cột preset đứng trước lịch, focus vẫn vào ngày đầu của khoảng. Hộp thoại cũng vậy.
  await page.getByRole("button", { name: "Oct 8, 2026" }).first().click()
  await expect(
    page.getByRole("button", { name: "Thursday, October 8, 2026, selected" })
  ).toBeFocused()
  await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "Modal: one date" }).click()
  await expect(day("Friday, October 30, 2026")).toBeFocused()
})

test("date picker: lịch canh mép phải nút như Figma, trong Field canh mép trái như ô nhập", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  const edges = async (trigger: Locator) => {
    // Đủ chỗ bên dưới: không thì lịch lật sang cạnh khác của nút.
    await trigger.evaluate((el) =>
      el.scrollIntoView({ block: "start", behavior: "instant" })
    )
    const content = page.locator('[data-slot="date-picker-content"]')
    // Lịch vừa đóng còn mờ dần: đợi nó mất hẳn.
    await expect(content).toHaveCount(0)
    await trigger.click()
    await settled(content)
    const [button, panel] = [
      (await trigger.boundingBox())!,
      (await content.boundingBox())!,
    ]
    // Cộng 0: Firefox trả -0.
    return {
      left: Math.round(panel.x - button.x) + 0,
      right: Math.round(panel.x + panel.width - button.x - button.width) + 0,
    }
  }
  const toolbar = await lab(page, "Date picker edges")
  const triggers = toolbar.locator('[data-slot="date-picker-trigger"]')
  expect((await edges(triggers.nth(0))).right).toBe(0)
  await page.keyboard.press("Escape")
  expect((await edges(triggers.nth(1))).left).toBe(0)
  await page.keyboard.press("Escape")
  expect((await edges(triggers.nth(2))).right).toBe(0)
})

test("date picker: khoảng ngày, preset, ô từ đến", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').nth(1)
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await trigger.click()
  await settled(dialog)

  const lastWeek = dialog.getByRole("button", { name: "Last week" })
  await lastWeek.click()
  await expect(lastWeek).toHaveAttribute("aria-pressed", "true")
  await expect(dialog.getByRole("textbox", { name: "Start date" })).toHaveValue(
    "10/19/2026"
  )
  await expect(dialog.getByRole("textbox", { name: "End date" })).toHaveValue(
    "10/25/2026"
  )
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 19, 2026 – Oct 25, 2026")

  await trigger.click()
  await settled(dialog)
  const end = dialog.getByRole("textbox", { name: "End date" })
  await end.fill("11/02/2026")
  await end.press("Enter")
  await expect(
    dialog.getByRole("button", { name: "Last week" })
  ).toHaveAttribute("aria-pressed", "false")
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 19, 2026 – Nov 2, 2026")
})

test("date picker: showPresetName, nút mở hiện tên khoảng; chọn ngày lẻ thì hiện hai ngày", async ({
  page,
}) => {
  await openPage(page)
  const root = page.locator("section[aria-labelledby=presets]")
  const trigger = root.locator("[data-slot=date-picker-trigger]")
  await expect(trigger).toHaveText("Last 30 days")
  await trigger.click()
  const panel = page.getByRole("dialog", { name: "Choose dates" })
  await settled(panel)
  await panel.getByRole("button", { name: "Last 7 days" }).click()
  await expect(trigger).toHaveText("Last 30 days")
  await panel.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Last 7 days")
  await trigger.click()
  await settled(panel)
  await panel.getByRole("textbox", { name: "Start date" }).fill("10/20/2026")
  await page.keyboard.press("Tab")
  await panel.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 20, 2026 – Oct 30, 2026")
})

test("date picker: mobile một tháng, preset là Select", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await openPage(page)
  await page.locator('[data-slot="date-picker-trigger"]').nth(1).click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await expect(dialog.getByRole("grid")).toHaveCount(1)
  await expect(dialog.getByRole("button", { name: "Last week" })).toHaveCount(0)
  await expect(dialog).toHaveCSS("width", "328px")
  await settled(dialog)
  const preset = dialog.getByRole("combobox", { name: "Date ranges" })
  await preset.click()
  await page.getByRole("option", { name: "Last week" }).click()
  await expect(preset).toHaveText("Last week")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("textbox", { name: "Start date" })).toHaveValue(
    "10/19/2026"
  )
  await expect(dialog.getByRole("textbox", { name: "End date" })).toHaveValue(
    "10/25/2026"
  )
})

test("date picker: tablet range một tháng (808 tràn ở 768)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 900 })
  await openPage(page)
  await page.locator('[data-slot="date-picker-trigger"]').nth(1).click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await expect(dialog.getByRole("grid")).toHaveCount(1)
  await expect(dialog).toHaveCSS("width", "328px")
})

test("date picker modal: hộp thoại giữa màn hình, cỡ như menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  await page.getByRole("button", { name: "Modal: one date" }).click()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  await expect(dialog).toHaveCSS("width", "328px")
  await expect(dialog).toHaveCSS("height", "504px")
  const box = await dialog.boundingBox()
  expect(Math.round(box!.x + box!.width / 2)).toBe(640)
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()

  const trigger = page.getByRole("button", { name: "Modal: date range" })
  await trigger.click()
  const range = page.getByRole("dialog", { name: "Choose dates" })
  await expect(range).toHaveCSS("width", "808px")
  await expect(range).toHaveCSS("height", "452px")
  await settled(range)
  // Hai tháng đứng cạnh nhau.
  const months = range.locator("[data-slot=calendar-month]")
  expect((await months.nth(0).boundingBox())!.y).toBe(
    (await months.nth(1).boundingBox())!.y
  )
  await range.getByRole("button", { name: "This week" }).click()
  await range.getByRole("button", { name: "Apply" }).click()
  await expect(
    page.locator('[data-slot="date-picker-trigger"]', {
      hasText: "Oct 26, 2026 – Nov 1, 2026",
    })
  ).toBeVisible()
})

test("date picker sheet: Bottom sheet, chân tóm tắt khoảng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await openPage(page)
  await page.getByRole("button", { name: "Sheet: date range" }).click()
  const sheet = page.getByRole("dialog", { name: "Select dates" })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByText("No dates selected")).toBeVisible()
  await settled(sheet)
  await expect(sheet.getByRole("button", { name: "Apply" })).toBeDisabled()
  await sheet.getByRole("button", { name: "Thursday, October 8, 2026" }).click()
  await expect(sheet.getByText("Oct 8", { exact: true })).toBeVisible()
  await expect(sheet.getByText("Select end date")).toBeVisible()
  await sheet
    .getByRole("button", { name: "Wednesday, October 14, 2026" })
    .click()
  await expect(sheet.getByText("Oct 8 – Oct 14", { exact: true })).toBeVisible()
  await expect(sheet.getByText("7 days", { exact: true })).toBeVisible()
  await sheet.getByRole("button", { name: "Apply" }).click()
  await expect(sheet).toBeHidden()
  await expect(
    page.locator('[data-slot="date-picker-trigger"]', {
      hasText: "Oct 8, 2026 – Oct 14, 2026",
    })
  ).toHaveCount(2)
})

test("date picker auto: điện thoại là sheet có đủ khoảng định sẵn, máy tính là khung thả xuống; đang mở mà xoay máy thì giữ nguyên", async ({
  page,
}) => {
  const phone = { width: 390, height: 844 }
  const turned = { width: 844, height: 390 }
  await page.setViewportSize(phone)
  const root = await lab(page, "Date picker auto")
  const content = page.locator('[data-slot="date-picker-content"]')
  const trigger = root.getByRole("button", { name: "Select dates" })

  await trigger.click()
  await expect(content).toHaveAttribute("data-type", "sheet")
  await expect(content).toHaveAccessibleName("Select dates")
  // Trang bên dưới đang ẩn với trình đọc màn hình, getByRole không tìm thấy.
  await expect(
    page
      .locator('section[aria-label="Date picker auto"] button')
      .filter({ hasText: "Select dates" })
  ).toHaveAttribute("aria-expanded", "true")
  await expect(
    content.getByRole("group", { name: "Date ranges" }).getByRole("button")
  ).toHaveCount(8)
  await settled(content)
  await content.evaluate((el) => el.setAttribute("data-same", ""))

  // Xoay ngang: vẫn khung đó, không dựng lại.
  await page.setViewportSize(turned)
  await settled(content)
  await expect(content).toHaveAttribute("data-same")
  await page.keyboard.press("Escape")
  await expect(content).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")

  // Lần mở sau theo cỡ màn hình lúc đó, đóng lại thì focus vẫn về nút mở.
  await page.keyboard.press("Enter")
  await expect(content).toBeVisible()
  await expect(content).toHaveAccessibleName("Choose dates")
  await expect(content).not.toHaveAttribute("data-type")
  await settled(content)
  await content.evaluate((el) => el.setAttribute("data-same", ""))
  await page.setViewportSize(phone)
  await settled(content)
  await expect(content).toHaveAttribute("data-same")
  await page.keyboard.press("Escape")
  await expect(content).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await root.getByRole("button", { name: "Day" }).click()
  await expect(content).toHaveAttribute("data-type", "sheet")
  await expect(content).toHaveAccessibleName("Select date")
})

test("date picker auto: trang nối xong JavaScript hay đổi cỡ màn hình thì nút mở vẫn là phần tử cũ, không rơi mất cú chạm sớm hay focus", async ({
  page,
}) => {
  const slot = 'section[aria-label="Date picker auto"] button'
  await page.setViewportSize({ width: 390, height: 844 })
  // Giữ lại nút thật có sẵn trong HTML của máy chủ. Lúc này nó có thể còn nằm ở phần React gửi sau, chưa thế chỗ nút tạm.
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const triggers = document.querySelectorAll(
        '[data-slot="date-picker-trigger"]'
      )
      const first = [...triggers].find((el) => el.textContent === "Day")
      Object.assign(window, { first })
    })
  })
  const root = await lab(page, "Date picker auto")
  const same = () =>
    page.evaluate((slot) => {
      const { first } = window as unknown as { first: Element | null }
      const now = document.querySelector(slot)!
      const ready = Object.keys(now).some((k) => k.startsWith("__reactFiber"))
      return ready && !!first && first === now
    }, slot)
  await expect.poll(same, { timeout: 15_000 }).toBe(true)
  const trigger = root.getByRole("button", { name: "Day" })
  await trigger.focus()
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.evaluate(() => new Promise(requestAnimationFrame))
    await expect(trigger).toBeFocused()
    expect(await same()).toBe(true)
  }
})

test("date picker times: cột giờ, đủ ngày và giờ mới Apply được", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const trigger = page
    .locator('[data-slot="date-picker-trigger"]')
    .filter({ hasText: /10:30/ })
  await trigger.click()
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(content).toHaveCSS("width", "528px")
  await expect(content).toHaveCSS("height", "452px")
  await settled(content)
  const slots = content.getByRole("radiogroup", { name: "Available times" })
  await expect(slots.getByRole("radio")).toHaveCount(9)
  await expect(slots.getByRole("radio", { name: "10:30 AM" })).toBeChecked()

  // Thứ bảy chỉ có 3 giờ, vẫn còn 10:30 nên giữ giờ.
  await content.getByRole("button", { name: /October 10, 2026/ }).click()
  await expect(slots.getByRole("radio")).toHaveCount(3)
  await expect(slots.getByRole("radio", { name: "10:30 AM" })).toBeChecked()

  // 13:00 có ở thứ hai, không có ở chủ nhật: đổi sang chủ nhật thì bỏ giờ, Apply khoá.
  await content.getByRole("button", { name: /October 12, 2026/ }).click()
  await slots.getByRole("radio", { name: "1:00 PM" }).click()
  await content.getByRole("button", { name: /October 11, 2026/ }).click()
  const apply = content.getByRole("button", { name: "Apply" })
  await expect(apply).toBeDisabled()
  await slots.getByRole("radio", { name: "9:00 AM" }).click()
  await apply.click()
  await expect(
    page.getByRole("button", { name: "Oct 11, 2026 9:00 AM" })
  ).toBeVisible()
})

test("date picker times: mobile, giờ là Select", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await openPage(page)
  await page
    .locator('[data-slot="date-picker-trigger"]')
    .filter({ hasText: /10:30/ })
    .click()
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(content).toHaveCSS("width", "328px")
  await expect(content.getByRole("radiogroup")).toHaveCount(0)
  await settled(content)
  await content.getByRole("combobox", { name: "Time" }).click()
  await page.getByRole("option", { name: "12:00 PM" }).click()
  await content.getByRole("button", { name: "Apply" }).click()
  await expect(
    page.getByRole("button", { name: "Oct 8, 2026 12:00 PM" })
  ).toBeVisible()
})

test("date picker: nơi dùng xoá value về undefined thì nút mở trống theo", async ({
  page,
}) => {
  const root = await lab(page, "Date picker controlled")
  const triggers = root.locator('[data-slot="date-picker-trigger"]')
  await triggers.nth(0).click()
  const one = page.getByRole("dialog", { name: "Choose date" })
  await settled(one)
  await one.getByRole("button", { name: "Today" }).click()
  await one.getByRole("button", { name: "Apply" }).click()
  await expect(one).toHaveCount(0)
  await triggers.nth(1).click()
  const range = page.getByRole("dialog", { name: "Choose dates" })
  await settled(range)
  await range.getByRole("button", { name: "This week" }).click()
  await range.getByRole("button", { name: "Apply" }).click()
  await expect(range).toHaveCount(0)
  await expect(triggers).toHaveText([
    "Oct 30, 2026",
    "Oct 26, 2026 – Nov 1, 2026",
  ])
  await root.getByRole("button", { name: "Clear dates" }).click()
  await expect(triggers).toHaveText(["Select date", "Select dates"])
})

test("date picker: gửi form ngày dạng ISO, có times thì kèm giờ; picker khoá không gửi", async ({
  page,
}) => {
  const root = await lab(page, "Date picker form")
  const sent = root.locator("output")
  await root.getByRole("button", { name: "Send" }).click()
  await expect(sent).toHaveText(
    "due=2026-10-08 call=2026-10-08T10:30 check-in=2026-10-03 check-out=2026-10-14"
  )
  // Nháp chưa Apply thì form chưa đổi.
  await root.getByRole("button", { name: "Oct 8, 2026", exact: true }).click()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  await settled(dialog)
  await dialog.getByRole("button", { name: /October 14, 2026/ }).click()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expect(dialog).toHaveCount(0)
  await root.getByRole("button", { name: "Send" }).click()
  await expect(sent).toHaveText(/^due=2026-10-08 /)
  await root.getByRole("button", { name: "Oct 8, 2026", exact: true }).click()
  await settled(dialog)
  await dialog.getByRole("button", { name: /October 14, 2026/ }).click()
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(dialog).toHaveCount(0)
  await root.getByRole("button", { name: "Send" }).click()
  await expect(sent).toHaveText(/^due=2026-10-14 /)
})

test("date picker: ngày khoá trên lịch thì gõ tay cũng không Apply được; ngày có sẵn trong value vẫn giữ được", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  const root = await lab(page, "Date picker form")
  await root.getByRole("button", { name: "Oct 8, 2026", exact: true }).click()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  await settled(dialog)
  const input = dialog.getByRole("textbox", { name: "Date" })
  const apply = dialog.getByRole("button", { name: "Apply" })
  await expect(apply).toBeEnabled()
  // Thứ bảy, rồi ngày ngoài khoảng năm 2026 đến 2027.
  for (const text of ["10/10/2026", "10/08/2025", "01/03/2028"]) {
    await input.fill(text)
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await expect(apply).toBeDisabled()
  }
  await fillIn(input, "10/09/2026")
  await expect(input).not.toHaveAttribute("aria-invalid", "true")
  await expect(apply).toBeEnabled()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)

  // Khoảng đang có bắt đầu vào thứ bảy: để nguyên thì Apply được, đổi sang chủ nhật khác thì không.
  await root.getByRole("button", { name: /^Oct 3, 2026/ }).click()
  const range = page.getByRole("dialog", { name: "Choose dates" })
  await settled(range)
  const end = range.getByRole("textbox", { name: "End date" })
  await expect(range.getByRole("button", { name: "Apply" })).toBeEnabled()
  await end.fill("10/18/2026")
  await expect(end).toHaveAttribute("aria-invalid", "true")
  await expect(range.getByRole("button", { name: "Apply" })).toBeDisabled()
  await end.fill("10/16/2026")
  await range.getByRole("button", { name: "Apply" }).click()
  await expect(
    root.getByRole("button", { name: "Oct 3, 2026 – Oct 16, 2026" })
  ).toBeVisible()
})

test.describe("date picker sheet trên điện thoại", () => {
  test.use({ viewport: { width: 393, height: 852 } })

  test("range: các tháng cuộn liền nhau từ tháng đầu tới tháng cuối của khoảng năm", async ({
    page,
  }) => {
    const root = await lab(page, "Date picker sheet")
    await root.getByRole("button", { name: "One year" }).click()
    const sheet = page.getByRole("dialog", { name: "Select dates" })
    await settled(sheet)
    // Figma: cao 720; không có khoảng định sẵn thì không có hàng chip.
    expect((await sheet.boundingBox())!.height).toBe(720)
    await expect(sheet.getByRole("group", { name: "Date ranges" })).toHaveCount(
      0
    )
    const grid = (name: string) => sheet.getByRole("grid", { name })
    await expect(grid("October 2026")).toBeInViewport({ ratio: 0.9 })
    await expect(grid("December 2026")).not.toBeInViewport()
    await expect(sheet.getByRole("button", { name: "Next month" })).toHaveCount(
      0
    )

    const body = sheet.locator("[data-slot=drawer-body]")
    const scrollTo = (to: "top" | "bottom") =>
      body.evaluate((el, to) => {
        el.scrollTop = to === "top" ? 0 : el.scrollHeight
      }, to)
    await scrollTo("top")
    await expect(grid("January 2026")).toBeInViewport({ ratio: 0.9 })
    await expect(sheet.getByRole("grid").first()).toHaveAccessibleName(
      "January 2026"
    )
    await scrollTo("bottom")
    await expect(grid("December 2026")).toBeInViewport({ ratio: 0.9 })
    await expect(sheet.getByRole("grid").last()).toHaveAccessibleName(
      "December 2026"
    )
    // Tháng cuối nằm sát đáy vùng cuộn, không có khoảng trống phía sau.
    const [bottom, end] = await Promise.all([
      grid("December 2026").evaluate((el) => el.getBoundingClientRect().bottom),
      body.evaluate((el) => el.getBoundingClientRect().bottom),
    ])
    expect(end - bottom).toBeLessThan(16)
  })

  test("range: đi bằng phím qua nhiều tháng, ngày đang focus luôn nằm trong khung", async ({
    page,
  }) => {
    const root = await lab(page, "Date picker sheet")
    await root.getByRole("button", { name: "One year" }).click()
    const sheet = page.getByRole("dialog", { name: "Select dates" })
    await settled(sheet)
    await sheet
      .getByRole("button", { name: "Friday, October 30, 2026" })
      .focus()
    for (const name of [
      "Wednesday, September 30, 2026",
      "Sunday, August 30, 2026",
      "Thursday, July 30, 2026",
      "Tuesday, June 30, 2026",
      "Saturday, May 30, 2026",
      "Thursday, April 30, 2026",
      "Monday, March 30, 2026",
      "Saturday, February 28, 2026",
      "Wednesday, January 28, 2026",
    ]) {
      await page.keyboard.press("PageUp")
      const day = sheet.getByRole("button", { name })
      await expect(day).toBeFocused()
      await expect(day).toBeInViewport({ ratio: 1 })
    }
    // Hết khoảng năm thì đứng lại.
    await page.keyboard.press("PageUp")
    await expect(
      sheet.getByRole("button", { name: "Wednesday, January 28, 2026" })
    ).toBeFocused()
  })

  test("range có presets: chip của khoảng đang chọn nằm trong khung, bấm chip thì cuộn tới tháng đó", async ({
    page,
  }) => {
    const root = await lab(page, "Date picker sheet")
    await root
      .getByRole("button", { name: "Jan 1, 2025 – Dec 31, 2025" })
      .click()
    const sheet = page.getByRole("dialog", { name: "Select dates" })
    await settled(sheet)
    // Tiêu điểm vào chính sheet: vào chip đầu thì hàng chip cuộn về đầu, chip đang chọn khuất mất.
    await expect(sheet).toBeFocused()
    const chips = sheet.getByRole("group", { name: "Date ranges" })
    const lastYear = chips.getByRole("button", { name: "Last year" })
    await expect(lastYear).toHaveAttribute("aria-pressed", "true")
    await expect(lastYear).toBeInViewport({ ratio: 1 })
    const footer = sheet.locator("[data-slot=drawer-footer]")
    // Khoảng của năm khác thì có ghi năm. Giờ trong giá trị (23:00) không làm lệch số ngày.
    await expect(footer).toContainText("Jan 1, 2025 – Dec 31, 2025")
    await expect(footer).toContainText("365 days")
    await expect(
      sheet.getByRole("grid", { name: "January 2025" })
    ).toBeInViewport({ ratio: 0.9 })

    const week = chips.getByRole("button", { name: "This week" })
    await week.click()
    await expect(week).toHaveAttribute("aria-pressed", "true")
    await expect(lastYear).toHaveAttribute("aria-pressed", "false")
    await expect(week).toBeInViewport({ ratio: 1 })
    const october = sheet.getByRole("grid", { name: "October 2026" })
    await expect(october).toBeInViewport({ ratio: 0.9 })
    await expect(footer).toContainText("Oct 26 – Nov 1")
    await expect(footer).toContainText("7 days")

    // Cuộn đi chỗ khác rồi bấm lại chip đang chọn: vẫn chọn, và quay về tháng đó.
    await sheet
      .locator("[data-slot=drawer-body]")
      .evaluate((el) => (el.scrollTop = 0))
    await expect(october).toHaveCount(0)
    await week.click()
    await expect(week).toHaveAttribute("aria-pressed", "true")
    await expect(october).toBeInViewport({ ratio: 0.9 })
  })

  test("single: bấm tháng hoặc năm thì sang bước Select month; Apply đổi tháng của lịch, Cancel giữ", async ({
    page,
  }) => {
    const root = await lab(page, "Date picker sheet")
    await root.getByRole("button", { name: "Date and time" }).click()
    const sheet = page.getByRole("dialog")
    await settled(sheet)
    await expect(sheet).toHaveAccessibleName("Select date")
    await sheet.getByRole("button", { name: "Month: October" }).click()
    await expect(sheet).toHaveAccessibleName("Select month")
    await expect(sheet.getByRole("grid")).toHaveCount(0)
    const wheel = sheet.getByRole("group", { name: "Select month" })
    const month = wheel.getByRole("spinbutton", { name: "Month" })
    const year = wheel.getByRole("spinbutton", { name: "Year" })
    await expect(month).toBeFocused()
    await expect(month).toHaveAttribute("aria-valuetext", "October")
    await page.keyboard.press("ArrowDown")
    await sheet.getByRole("button", { name: "Cancel" }).click()
    await expect(sheet).toHaveAccessibleName("Select date")
    await expect(
      sheet.getByRole("grid", { name: "October 2026" })
    ).toBeVisible()
    await expect(
      sheet.getByRole("button", { name: "Month: October" })
    ).toBeFocused()

    await sheet.getByRole("button", { name: "Year: 2026" }).click()
    await expect(year).toBeFocused()
    // Khoảng năm 2025 đến 2027.
    await page.keyboard.press("End")
    await expect(year).toHaveAttribute("aria-valuetext", "2027")
    await page.keyboard.press("Home")
    await expect(year).toHaveAttribute("aria-valuetext", "2025")
    await sheet.getByRole("button", { name: "Apply" }).click()
    await expect(
      sheet.getByRole("grid", { name: "October 2025" })
    ).toBeVisible()
    await expect(
      sheet.getByRole("button", { name: "Year: 2025" })
    ).toBeFocused()

    // Đang ở bước tháng mà đóng: mở lại là lịch, đúng tháng của giá trị.
    await sheet.getByRole("button", { name: "Year: 2025" }).click()
    await page.keyboard.press("Escape")
    await expect(sheet).toHaveCount(0)
    await root.getByRole("button", { name: "Date and time" }).click()
    await expect(sheet).toHaveAccessibleName("Select date")
    await expect(
      sheet.getByRole("grid", { name: "October 2026" })
    ).toBeVisible()
  })

  test("màn thấp: thân sheet cuộn, ô chọn giờ giữ đủ chiều cao", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    const root = await lab(page, "Date picker sheet")
    await root.getByRole("button", { name: "Date and time" }).click()
    const sheet = page.getByRole("dialog", { name: "Select date" })
    await settled(sheet)
    expect(
      (await sheet.getByRole("combobox", { name: "Time" }).boundingBox())!
        .height
    ).toBe(36)
  })

  test("tiếng Nhật: năm đứng trước tháng, chữ theo gói ngôn ngữ", async ({
    page,
  }) => {
    const root = await lab(page, "Japanese")
    await root.locator('[data-slot="date-picker-trigger"]').first().click()
    const sheet = page.getByRole("dialog")
    await settled(sheet)
    await sheet.getByRole("button", { name: "月: 10月" }).click()
    await expect(sheet).toHaveAccessibleName("年月を選択")
    const columns = sheet.getByRole("spinbutton")
    await expect(columns).toHaveCount(2)
    await expect(columns.nth(0)).toHaveAccessibleName("年")
    await expect(columns.nth(1)).toHaveAccessibleName("月")
    await expect(columns.nth(1)).toBeFocused()
  })
})

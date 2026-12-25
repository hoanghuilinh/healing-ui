import { expect, test, type Locator, type Page } from "@playwright/test"

import { settled } from "./settled"
import {
  expectVisible,
  fakeKeyboard,
  KEYBOARD,
  PHONE,
  showKeyboard,
} from "./virtual-keyboard"

// Hộp thoại khi bàn phím ảo của điện thoại mở (docs/mapping/dialog.md): cả khung nằm trong phần màn hình còn thấy, ô đang gõ
// luôn thấy, đóng bàn phím thì hộp thoại và trang phía sau về như cũ.

test.use(PHONE)
test.beforeEach(({ page }) => fakeKeyboard(page))

async function openDialog(page: Page, trigger: string, name = trigger) {
  await page.goto("/review/dialog-keyboard")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: trigger, exact: true }).tap()
  const dialog = page.getByRole(
    /^Delete/.test(name) ? "alertdialog" : "dialog",
    {
      name,
    }
  )
  await settled(dialog)
  return dialog
}

/** Cả khung nằm trong khoảng còn thấy, chừa ít nhất 12 ở mép trên và mép dưới. */
async function expectInside(frame: Locator) {
  await expect
    .poll(() =>
      frame.evaluate((element) => {
        const { offsetTop, height } = window.visualViewport!
        const box = element.getBoundingClientRect()
        return (
          box.top >= offsetTop + 12 && box.bottom <= offsetTop + height - 12
        )
      })
    )
    .toBe(true)
}

/** Vị trí cuộn của vùng cuộn gần nhất chứa phần tử. */
const scrolled = (target: Locator) =>
  target.evaluate((element) => {
    let area = element.parentElement!
    while (
      area.scrollHeight <= area.clientHeight + 1 ||
      !/auto|scroll/.test(getComputedStyle(area).overflowY)
    )
      area = area.parentElement!
    return Math.round(area.scrollTop)
  })

/** Cuộn tới một phần trong hộp thoại rồi kiểm là thấy trọn. Vùng `hidden` chỉ cuộn được bằng lệnh, ngón tay thì không. */
async function reach(target: Locator) {
  const stuck = await target.evaluate((element) => {
    const areas: string[] = []
    let area = element.parentElement
    for (; area && area !== document.body; area = area.parentElement)
      if (
        area.scrollHeight > area.clientHeight + 1 &&
        getComputedStyle(area).overflowY === "hidden"
      )
        areas.push(area.className)
    return areas
  })
  expect(stuck).toEqual([])
  await target.scrollIntoViewIfNeeded()
  await expectVisible(target)
}

const CASES = [
  { name: "Form", field: "Phone", what: "form dài" },
  { name: "Short", field: "Coupon", what: "form một ô" },
  { name: "Plain", field: "Phone", what: "không có DialogBody" },
  { name: "Aside", field: "Phone", what: "có cột phụ" },
  { name: "Delete workspace", field: "Name", what: "Alert dialog" },
]

for (const { name, field, what } of CASES) {
  test(`hộp thoại ${what}: nằm trọn trên bàn phím ảo, ô đang gõ luôn thấy`, async ({
    page,
  }) => {
    const dialog = await openDialog(page, name)
    const frame = (await dialog.boundingBox())!
    const input = dialog.getByRole("textbox", { name: field })
    await input.tap()
    await expect(input).toBeFocused()
    const scroll = await page.evaluate(() => window.scrollY)
    await showKeyboard(page)

    await expectInside(dialog)
    await expectVisible(input)
    expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
    // Nút chính tới được ngay trong hộp thoại, không phải đóng bàn phím.
    await reach(dialog.getByRole("button", { name: /Save|Delete/ }))

    await showKeyboard(page, 0)
    await expect.poll(() => dialog.boundingBox()).toEqual(frame)
    await expectVisible(input)
  })
}

test("hộp thoại form dài: tiêu đề và nút Save đứng yên khi còn đủ chỗ; chuyển ô thì thấy cả nhãn", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Form")
  await dialog.getByRole("textbox", { name: "Phone" }).tap()
  await showKeyboard(page)
  await expectVisible(dialog.getByRole("heading", { name: "Form" }))
  await expectVisible(dialog.getByRole("button", { name: "Save" }))

  // Nút "ô trước" trên thanh bàn phím của iPhone chuyển focus mà không chạm vào ô. Ô nằm sát mép trên, nhãn khuất: trình
  // duyệt thấy đủ ô nên không tự cuộn.
  const city = dialog.getByRole("textbox", { name: "City" })
  await city.evaluate((el) =>
    el.scrollIntoView({ block: "start", behavior: "instant" })
  )
  await city.focus()
  await expectVisible(city)
  await expectVisible(dialog.getByText("City", { exact: true }))
})

test("ô tự nhận focus khi hộp thoại mở (autoFocus) cũng nằm trên bàn phím ảo", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Autofocus")
  const phone = dialog.getByRole("textbox", { name: "Phone" })
  await expect(phone).toBeFocused()
  await showKeyboard(page)
  await expectInside(dialog)
  await expectVisible(phone)
})

test("iPhone đẩy màn hình lên: hộp thoại đi theo phần đang thấy, không kéo lại chỗ người dùng đang xem", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Form")
  const phone = dialog.getByRole("textbox", { name: "Phone" })
  await phone.tap()
  await showKeyboard(page, KEYBOARD, { pan: 150 })
  await expectInside(dialog)
  await expectVisible(phone)

  await dialog
    .getByRole("textbox", { name: "Full name" })
    .scrollIntoViewIfNeeded()
  const before = await scrolled(phone)
  await showKeyboard(page, KEYBOARD, { pan: 60 })
  await expectInside(dialog)
  expect(await scrolled(phone)).toBe(before)

  // iPhone đẩy cả trang phía sau: đóng bàn phím thì trang về chỗ cũ.
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }))
  await showKeyboard(page, 0)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test("phóng to bằng hai ngón thì hộp thoại đứng yên; iPhone tự phóng nhẹ khi gõ thì vẫn nằm trên bàn phím", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Form")
  const frame = await dialog.boundingBox()
  for (const scale of [1.15, 2]) {
    await showKeyboard(page, 0, { scale, pan: 200 })
    expect(await dialog.boundingBox()).toEqual(frame)
  }
  await showKeyboard(page, 0)

  const phone = dialog.getByRole("textbox", { name: "Phone" })
  await phone.tap()
  await showKeyboard(page, KEYBOARD, { scale: 16 / 14, pan: 80 })
  await expectInside(dialog)
  await expectVisible(phone)

  // Đang gõ mà phóng to để đọc: khung không co theo phần nhỏ đang thấy.
  const typing = await dialog.boundingBox()
  await showKeyboard(page, KEYBOARD, { scale: 2, pan: 300 })
  expect(await dialog.boundingBox()).toEqual(typing)
})

test("Command menu: kết quả cuối vẫn cuộn tới được khi bàn phím ảo đang mở", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Commands")
  await dialog.getByRole("combobox", { name: "Search" }).tap()
  for (const height of [KEYBOARD, 600]) {
    await showKeyboard(page, height)
    await expectInside(dialog)
    await expectVisible(dialog.getByRole("combobox", { name: "Search" }))
    await reach(dialog.getByRole("option", { name: "Command 24" }))
    await expectVisible(dialog.getByText("Enter to run"))
  }
})

test("Date picker, Color picker dạng hộp thoại: ô gõ nằm trên bàn phím ảo", async ({
  page,
}) => {
  await page.goto("/review/dialog-keyboard")
  await page.waitForLoadState("networkidle")
  await page.locator("[data-slot=date-picker-trigger]").tap()
  const picker = page.getByRole("dialog", { name: "Choose date" })
  await settled(picker)
  const day = picker.getByRole("textbox")
  await day.tap()
  await showKeyboard(page)
  await expectInside(picker)
  await expectVisible(day)
  await reach(picker.getByRole("button", { name: "Apply" }))

  const color = await openDialog(page, "Accent color")
  const hex = color.getByRole("textbox").first()
  await hex.tap()
  await showKeyboard(page)
  await expectInside(color)
  await expectVisible(hex)
})

test("Combobox trong hộp thoại: danh sách mở trong phần còn thấy, chọn được", async ({
  page,
}) => {
  const dialog = await openDialog(page, "Trip")
  const city = dialog.getByRole("combobox", { name: "City" })
  await city.tap()
  await showKeyboard(page)
  await expectInside(dialog)
  const option = page.getByRole("option", { name: "Hue" })
  await expectVisible(option)
  await option.tap()
  await expect(city).toHaveValue("Hue")
  await expect(dialog).toBeVisible()
})

test("ô tìm kiếm của trang docs: kết quả cuối nằm trên bàn phím ảo", async ({
  page,
}) => {
  await page.goto("/review/dialog-keyboard")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: /Tìm component/ }).tap()
  const search = page.getByRole("dialog", { name: "Tìm trong tài liệu" })
  await settled(search)
  await showKeyboard(page)
  await search.getByRole("combobox").fill("button")
  await expectVisible(search.getByRole("combobox"))
  await reach(search.getByRole("option").last())
})

test.describe("máy nhỏ, màn dọc", () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test("hộp thoại form dài: bàn phím mở thì đầu và chân cuộn cùng nội dung, không ép phần giữa", async ({
    page,
  }) => {
    const dialog = await openDialog(page, "Form")
    const body = dialog.locator("[data-slot=dialog-body]")
    const squeezed = () =>
      body.evaluate((el) => el.scrollHeight - el.clientHeight)
    expect(await squeezed()).toBeGreaterThan(0)
    await dialog.getByRole("textbox", { name: "Phone" }).tap()
    await showKeyboard(page, 330)
    await expectInside(dialog)
    expect(await squeezed()).toBe(0)
    await expectVisible(dialog.getByRole("textbox", { name: "Phone" }))
    await reach(dialog.getByRole("button", { name: "Save" }))
  })
})

test.describe("điện thoại nằm ngang", () => {
  test.use({ viewport: { width: 844, height: 390 } })

  test("Date picker dạng hộp thoại: chân bảng nhường chỗ cho ô đang gõ", async ({
    page,
  }) => {
    await page.goto("/review/dialog-keyboard")
    await page.waitForLoadState("networkidle")
    await page.locator("[data-slot=date-picker-trigger]").tap()
    const picker = page.getByRole("dialog", { name: "Choose date" })
    await settled(picker)
    const day = picker.getByRole("textbox")
    await day.tap()
    for (const height of [120, 200]) {
      await showKeyboard(page, height)
      await expectInside(picker)
      await expectVisible(day)
      await reach(picker.getByRole("button", { name: "Apply" }))
      await showKeyboard(page, 0)
    }
  })

  for (const { name, field, what } of CASES) {
    test(`hộp thoại ${what}: chỗ còn lại ít thì cả khối cuộn chung, ô đang gõ vẫn thấy đủ`, async ({
      page,
    }) => {
      const dialog = await openDialog(page, name)
      const input = dialog.getByRole("textbox", { name: field })
      await input.tap()
      await showKeyboard(page, 200)
      await expectInside(dialog)
      await expectVisible(input)
      await reach(dialog.getByRole("button", { name: /Save|Delete/ }))
    })
  }
})

test.describe("phóng to 400%", () => {
  test.use({
    viewport: { width: 320, height: 256 },
    hasTouch: false,
    isMobile: false,
  })

  for (const name of ["Form", "Aside"]) {
    test(`hộp thoại ${name}: đầu và chân nhường chỗ, nội dung không bị bóp`, async ({
      page,
    }) => {
      await page.goto("/review/dialog-keyboard")
      await page.waitForLoadState("networkidle")
      await page.getByRole("button", { name, exact: true }).click()
      const dialog = page.getByRole("dialog", { name })
      await settled(dialog)
      await expectInside(dialog)
      const body = dialog.locator("[data-slot=dialog-body]")
      // Nội dung cao đủ, cuộn cùng tiêu đề và nút: không còn là một khe hẹp giữa đầu và chân đứng yên.
      expect(
        await body.evaluate((el) => el.scrollHeight - el.clientHeight)
      ).toBe(0)
      for (const part of [
        dialog.getByRole("textbox", { name: "City" }),
        dialog.getByRole("button", { name: "Save" }),
        dialog.getByRole("heading", { name }),
      ]) {
        await reach(part)
      }
    })
  }
})

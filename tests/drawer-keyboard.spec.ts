import { expect, test, type Locator, type Page } from "@playwright/test"

import { settled } from "./settled"

// Bàn phím ảo trong ngăn kéo (docs/mapping/drawer.md): ô đang gõ và chân ngăn nằm trong phần màn hình còn lại, trang phía sau
// không trôi, đóng bàn phím thì ngăn về như cũ. Chromium không có bàn phím ảo nên giả bằng visualViewport như iOS, Android báo.

declare global {
  interface Window {
    keyboard: (height: number) => void
  }
}

const KEYBOARD = 336

test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
})

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const viewport = Object.assign(new EventTarget(), {
      width: window.innerWidth,
      height: window.innerHeight,
      offsetTop: 0,
      offsetLeft: 0,
      pageTop: 0,
      pageLeft: 0,
      scale: 1,
    })
    Object.defineProperty(window, "visualViewport", { value: viewport })
    window.keyboard = (height) => {
      viewport.height = window.innerHeight - height
      viewport.dispatchEvent(new Event("resize"))
    }
  })
})

const showKeyboard = (page: Page, height = KEYBOARD) =>
  page.evaluate((h) => window.keyboard(h), height)

async function openDrawer(page: Page, name: string) {
  await page.goto("/review/drawer-keyboard")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name, exact: true }).tap()
  const drawer = page.getByRole("dialog", { name })
  await settled(drawer)
  return drawer
}

/** Nằm trọn trên bàn phím và không bị đầu ngăn, chân ngăn đè lên. */
async function expectVisible(target: Locator, keyboard = KEYBOARD) {
  await expect
    .poll(() =>
      target.evaluate((element, height) => {
        const box = element.getBoundingClientRect()
        const at = (y: number) => {
          const hit = document.elementFromPoint(box.x + box.width / 2, y)
          return element === hit || element.contains(hit)
        }
        return (
          box.bottom <= window.innerHeight - height &&
          at(box.top + 2) &&
          at(box.bottom - 2)
        )
      }, keyboard)
    )
    .toBe(true)
}

for (const name of [
  "Right",
  "Left",
  "Floating",
  "Sheet",
  "Large sheet",
  "Long top",
]) {
  test(`ngăn kéo ${name}: ô đang gõ và nút Save nằm trên bàn phím ảo`, async ({
    page,
  }) => {
    const drawer = await openDrawer(page, name)
    const frame = (await drawer.boundingBox())!
    const field = drawer.getByRole("textbox", { name: "Phone" })
    await field.tap()
    await expect(field).toBeFocused()
    const scroll = await page.evaluate(() => window.scrollY)
    await showKeyboard(page)

    await expectVisible(field)
    await expectVisible(drawer.getByRole("button", { name: "Save" }))
    await expectVisible(drawer.getByRole("heading", { name }))
    expect(await page.evaluate(() => window.scrollY)).toBe(scroll)

    await showKeyboard(page, 0)
    await expect.poll(() => drawer.boundingBox()).toEqual(frame)
  })
}

test("sheet thấp: cả tờ được nâng lên trên bàn phím ảo", async ({ page }) => {
  const drawer = await openDrawer(page, "Short sheet")
  const field = drawer.getByRole("textbox", { name: "Coupon" })
  await field.tap()
  await showKeyboard(page)
  await expectVisible(field)
  await expectVisible(drawer.getByRole("button", { name: "Save" }))
  await expectVisible(drawer.getByRole("heading", { name: "Short sheet" }))
})

test("ô soạn tin ở chân ngăn: gõ và gửi được khi bàn phím ảo đang mở", async ({
  page,
}) => {
  const drawer = await openDrawer(page, "Assistant")
  const field = drawer.getByRole("textbox", { name: "Ask" })
  await field.tap()
  await showKeyboard(page)
  await expectVisible(field)
  await field.fill("Plan my week")
  const send = drawer.getByRole("button", { name: "Send" })
  await expectVisible(send)
  await send.tap()
  await expect(drawer.getByRole("status")).toHaveText("Plan my week")
})

test("Combobox trong ngăn kéo: chạm một lần là mở danh sách, chọn được", async ({
  page,
}) => {
  const drawer = await openDrawer(page, "Inputs")
  const city = drawer.getByRole("combobox", { name: "City" })
  await city.tap()
  await expect(city).toBeFocused()
  await showKeyboard(page)
  await expect(city).toHaveAttribute("aria-expanded", "true")
  const option = page.getByRole("option", { name: "Hue" })
  await expectVisible(option)
  await option.tap()
  await expect(city).toHaveValue("Hue")
  await expect(drawer).toBeVisible()
})

test.describe("điện thoại nằm ngang", () => {
  test.use({ viewport: { width: 844, height: 390 } })

  for (const name of ["Right", "Sheet", "Long top"]) {
    test(`ngăn kéo ${name}: chỗ còn lại ít thì ô đang gõ vẫn thấy đủ`, async ({
      page,
    }) => {
      const drawer = await openDrawer(page, name)
      const field = drawer.getByRole("textbox", { name: "Country" })
      await field.tap()
      await showKeyboard(page, 200)
      await expectVisible(field, 200)
    })
  }
})

test("block trợ lý AI, bộ lọc: ô nhập và nút trong ngăn kéo nằm trên bàn phím ảo", async ({
  page,
}) => {
  await page.goto("/view/assistant-02")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Ask AI" }).tap()
  const assistant = page.getByRole("dialog", { name: "Assistant" })
  await settled(assistant)
  const prompt = assistant.getByRole("textbox")
  await prompt.tap()
  await showKeyboard(page)
  await expectVisible(prompt)
  await prompt.fill("Plan my week")
  await expectVisible(assistant.getByRole("button", { name: "Send" }))

  await page.goto("/view/filter-bar-04")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: /^Filters/ }).tap()
  const filters = page.getByRole("dialog", { name: "Filters" })
  await settled(filters)
  const value = filters.getByRole("textbox", { name: "Value" }).last()
  await value.tap()
  await showKeyboard(page)
  await expectVisible(value)
  await expectVisible(filters.getByRole("button", { name: "Apply" }))
})

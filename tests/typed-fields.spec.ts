import { expect, test, type Page } from "@playwright/test"

import { typedText } from "./cut-text"

// Safari trên iPhone phóng to cả trang khi chạm vào ô có chữ dưới 16 px, và không tự thu lại. Một quy tắc trong tokens nâng chữ của
// mọi ô gõ được lên 16/24 trên máy cảm ứng; component giữ nguyên chiều cao. tests/reflow.spec.ts kiểm cùng điều này ở mọi trang.
const PATH = "/review/typed-fields"
const VIEWPORT = { width: 390, height: 844 }
const PHONE = { hasTouch: true, isMobile: true, viewport: VIEWPORT }

async function open(page: Page) {
  await page.goto(PATH)
  await page.waitForLoadState("networkidle")
}

/** Chiều cao từng component trong hai cột, trừ hai ô viết bằng thẻ input không có chiều cao riêng (theo tên phần). */
const heights = (page: Page) =>
  page
    .locator("section[aria-label^='Cỡ'] > [data-slot]")
    .evaluateAll((els) =>
      els.map((el, i) => [
        `${i} ${(el as HTMLElement).dataset.slot}`,
        Math.round(el.getBoundingClientRect().height * 10) / 10,
      ])
    )

/** Cỡ chữ, chiều cao dòng của mọi phần tử khớp selector. */
const text = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((els) =>
    els.map((el) => {
      const style = getComputedStyle(el)
      return `${style.fontSize}/${style.lineHeight}`
    })
  )

const TYPED =
  "section :is(input:not([type=checkbox], [type=radio], [type=range], [aria-hidden=true], [tabindex='-1']), textarea, select, [contenteditable=true])"
// Chữ đứng cùng khung với ô: phần đầu, phần cuối, ô Select trong ô nhập, nhãn trong khung, giá trị cột thuộc tính.
const BESIDE =
  "section :is([data-slot=input-group-text], [data-slot=input-group-addon] [data-slot=select-trigger], [data-slot=inline-field-label], [data-slot=slider-field-label], [data-slot=slider-field-value], [data-slot=property-field-value])"

test("máy tính: chữ trong ô cỡ xs, sm vẫn 14/20 như Figma", async ({
  page,
}) => {
  await page.setViewportSize(VIEWPORT)
  await open(page)
  const typed = await text(page, TYPED)
  expect(typed.length).toBeGreaterThan(40)
  expect([...new Set(typed)].sort()).toEqual(["12px/16px", "14px/20px"])
  expect([...new Set(await text(page, BESIDE))]).toEqual(["14px/20px"])
})

test.describe("máy cảm ứng", () => {
  test.use(PHONE)

  test("chữ trong mọi ô là 16/24, vừa ô; chữ đứng cạnh trong cùng khung cũng vậy", async ({
    page,
  }) => {
    await open(page)
    expect(await typedText(page)).toEqual([])
    const typed = await text(page, TYPED)
    expect(typed.length).toBeGreaterThan(40)
    expect([...new Set(typed)]).toEqual(["16px/24px"])
    const beside = await text(page, BESIDE)
    expect(beside.length).toBeGreaterThan(10)
    expect([...new Set(beside)]).toEqual(["16px/24px"])
  })

  test("không component nào đổi chiều cao so với máy tính", async ({
    page,
    browser,
  }) => {
    await open(page)
    const touch = await heights(page)
    // Ngữ cảnh mới thừa hưởng chế độ cảm ứng ở trên: phải tắt tay.
    const mouse = await browser.newContext({
      viewport: VIEWPORT,
      hasTouch: false,
      isMobile: false,
    })
    const desk = await mouse.newPage()
    await desk.goto(new URL(PATH, page.url()).href)
    await desk.waitForLoadState("networkidle")
    expect(
      await desk.evaluate(() => matchMedia("(hover: hover)").matches)
    ).toBe(true)
    expect(touch.length).toBeGreaterThan(30)
    expect(touch).toEqual(await heights(desk))
    await mouse.close()
  })

  test("slider field: số dài đang gõ hiện trọn trong ô", async ({ page }) => {
    await open(page)
    for (const field of await page.locator("[data-slot=slider-field]").all()) {
      await field.locator("[data-slot=slider-field-value]").tap()
      await field.getByRole("textbox").fill("1234,56")
      expect(await typedText(page)).toEqual([])
    }
  })

  test("ô trong bảng: đọc 14 px, sửa thì 16 px", async ({ page }) => {
    await open(page)
    const cell = page.getByRole("rowheader", { name: /Thiết kế trang chủ/ })
    const button = cell.getByRole("button")
    await expect(button).toHaveCSS("font-size", "14px")
    await button.tap()
    const input = cell.getByRole("textbox")
    if (!(await input.isVisible())) await button.dblclick()
    await expect(input).toHaveCSS("font-size", "16px")
  })
})

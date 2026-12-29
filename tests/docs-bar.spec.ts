import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Locator, type Page } from "@playwright/test"

import { DOCS_PAGES } from "../src/lib/site"
import { hydrated, ready } from "./hydrated"
import { THEMES } from "./pages"
import { settled } from "./settled"
import { inFullView } from "./full-view"

// Docs trên màn hẹp: mục lục và danh sách mục của trang mở bằng hai nút, trên một thanh dính ở đầu màn hình (DocsBar).
// Cuối mỗi trang có link sang trang trước, trang kế (DocsPager).

test.use({ viewport: { width: 390, height: 844 } })

const bar = (page: Page) => page.locator("[data-docs-bar]")
const menuButton = (page: Page) => page.getByRole("button", { name: "Mục lục" })
const sectionsButton = (page: Page) =>
  page.getByRole("button", { name: "Trên trang này" })
const menu = (page: Page) => page.getByRole("dialog", { name: "Tài liệu" })
const sections = (page: Page) =>
  page.getByRole("dialog", { name: "Trên trang này" })

const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY))
async function scrollTo(page: Page, y: number) {
  await page.evaluate((y) => window.scrollTo(0, y), y)
  await expect.poll(() => scrollY(page)).toBe(y)
}

/** Bấm đúng chỗ nút đang đứng. Trên WebKit, locator.click cuộn trang trước khi bấm dù thanh dính luôn nằm trong màn hình. */
async function press(page: Page, button: Locator) {
  const { x, y, width, height } = (await button.boundingBox())!
  await page.mouse.click(x + width / 2, y + height / 2)
}

test("Mục lục: mở ra ở dòng của trang đang xem, chọn trang khác thì trang mới đứng ở đầu", async ({
  page,
}) => {
  await page.goto("/docs/components/tracker")
  await hydrated(page)
  await scrollTo(page, 900)
  await press(page, menuButton(page))
  await settled(menu(page))
  expect(await scrollY(page)).toBe(900)

  const current = menu(page).getByRole("link", { name: "Tracker", exact: true })
  await expect(current).toHaveAttribute("aria-current", "page")
  await expect(current).toBeFocused()
  await inFullView(current)

  await menu(page).getByRole("link", { name: "Treemap", exact: true }).click()
  await expect(page).toHaveURL(/\/docs\/components\/treemap$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Treemap")
  await expect(menu(page)).toHaveCount(0)
  await expect(menuButton(page)).toBeFocused()
  expect(await scrollY(page)).toBe(0)
  // Ngăn đóng rồi thì trang cuộn lại được.
  await page.mouse.wheel(0, 300)
  await expect.poll(() => scrollY(page)).toBeGreaterThan(100)
})

test("Trên trang này: tới đúng mục đã chọn, thanh không che tiêu đề, phím Tab đi tiếp từ đó", async ({
  page,
}) => {
  await page.goto("/docs/components/button")
  await hydrated(page)
  await sectionsButton(page).click()
  await settled(sections(page))
  // Đủ mọi mục, kể cả từng ví dụ. Id bắt đầu bằng gạch dưới là của React: tiêu đề nằm trong ví dụ.
  const titles = await page
    .locator('main :is(h2, h3)[id]:not([id^="_"])')
    .allTextContents()
  expect(titles.length).toBeGreaterThan(8)
  await expect(sections(page).getByRole("link")).toHaveText(titles)

  const pick = async (name: string) => {
    await sections(page).getByRole("link", { name, exact: true }).click()
    await expect(sections(page)).toHaveCount(0)
    const heading = page.getByRole("heading", { name, exact: true })
    await expect
      .poll(async () => {
        const [title, top] = await Promise.all([
          heading.boundingBox(),
          bar(page).boundingBox(),
        ])
        return Math.abs(title!.y - top!.y - top!.height - 12)
      })
      .toBeLessThan(1)
  }
  await pick("API Reference")
  await expect(page).toHaveURL(/#api-reference$/)
  await page.keyboard.press("Tab")
  expect(
    await page.evaluate(() =>
      document
        .activeElement!.closest("section")!
        .getAttribute("aria-labelledby")
    )
  ).toBe("api-reference")

  // Mở lại: mục đang đọc được đánh dấu. Đóng bằng Escape thì trang đứng yên, focus về nút, không nhảy theo lần chọn trước.
  await sectionsButton(page).click()
  await settled(sections(page))
  await expect(sections(page).locator("[aria-current]")).toHaveText(
    "API Reference"
  )
  await scrollTo(page, (await scrollY(page)) + 0)
  const before = await scrollY(page)
  await page.keyboard.press("Escape")
  await expect(sections(page)).toHaveCount(0)
  await expect(sectionsButton(page)).toBeFocused()
  expect(await scrollY(page)).toBe(before)

  // Cuộn đi chỗ khác rồi chọn lại đúng mục đang có trên thanh địa chỉ: vẫn phải tới.
  await scrollTo(page, 500)
  await press(page, sectionsButton(page))
  await settled(sections(page))
  await pick("API Reference")
})

test("focus vào nút trên thanh thì trang đứng yên", async ({ page }) => {
  await page.goto("/docs/components/button")
  await hydrated(page)
  await scrollTo(page, 800)
  for (const button of [menuButton(page), sectionsButton(page)]) {
    await button.evaluate((el) => el.focus())
    await expect(button).toBeFocused()
    expect(await scrollY(page)).toBe(800)
  }
})

test("đi lùi bằng Shift Tab: phần tử đang focus không nằm dưới thanh dính", async ({
  page,
  browserName,
}) => {
  await page.goto("/docs/components/button")
  await hydrated(page)
  await page.getByRole("link", { name: /^Trang kế/ }).focus()
  /** Phần tử đang focus nằm dưới thanh dính thế nào. Chuỗi rỗng: đang thấy; null: đã ra khỏi nội dung trang. */
  const hidden = () =>
    page.evaluate((whole) => {
      const bar = document.querySelector("[data-docs-bar]")!
      const el = document.activeElement!
      if (bar.contains(el) || !el.closest("main")) return null
      const { top, bottom, height } = el.getBoundingClientRect()
      const edge = bar.getBoundingClientRect().bottom
      // Vùng cuộn cao hơn phần nhìn thấy thì không thể hiện trọn: chỉ cần còn thấy một phần. Safari, Firefox thì phần tử nào còn thấy
      // một phần cũng để yên, chỉ cuộn khi nó khuất hẳn (WCAG 2.4.11 cho phép).
      const tall = height > window.innerHeight - edge
      const seen = tall
        ? bottom >= edge + 24
        : (whole ? top : bottom - 1) >= edge - 0.5
      return seen
        ? ""
        : `${el.tagName} "${el.textContent.trim().slice(0, 30)}" ${top} đến ${bottom}, thanh tới ${edge}`
    }, browserName === "chromium")
  let checked = 0
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Shift+Tab")
    // Safari cuộn tới phần tử ở một lượt sau, không phải ngay trong lúc nhận phím.
    await expect.poll(async () => (await hidden()) || "").toBe("")
    if ((await hidden()) === null) break
    checked++
  }
  expect(checked).toBeGreaterThan(30)
})

test("hai ngăn chỉ tải khi cần: màn rộng không tải, màn hẹp tải lúc bắt đầu cuộn", async ({
  page,
}) => {
  const scripts: Promise<string>[] = []
  page.on("response", (response) => {
    if (response.request().resourceType() === "script")
      scripts.push(response.text().catch(() => ""))
  })
  const loaded = async () =>
    (await Promise.all(scripts)).some((code) => code.includes("data-docs-menu"))

  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto("/docs/rtl")
  await ready(page)
  await expect(bar(page)).toBeHidden()
  await page.mouse.wheel(0, 400)
  await expect.poll(() => scrollY(page)).toBeGreaterThan(0)
  await page.waitForTimeout(300)
  expect(await loaded()).toBe(false)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/docs/rtl")
  await ready(page)
  expect(await loaded()).toBe(false)
  await page.mouse.wheel(0, 400)
  await expect.poll(loaded).toBe(true)
})

test("không tải được ngăn mục lục: sang trang liệt kê mọi component", async ({
  page,
}) => {
  await page.goto("/docs/rtl")
  await ready(page)
  await page.route(/\.js(\?|$)/, (route) => route.abort())
  await menuButton(page).click()
  await expect(page).toHaveURL(/\/docs\/components$/)
})

test("hai ngăn qua bộ kiểm axe, sáng và tối", async ({ page }) => {
  await page.goto("/docs/components/button")
  await hydrated(page)
  for (const colorScheme of THEMES) {
    await page.emulateMedia({ colorScheme })
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme))
    for (const [button, panel] of [
      [menuButton(page), menu(page)],
      [sectionsButton(page), sections(page)],
    ]) {
      await button.click()
      await settled(panel)
      const { violations } = await new AxeBuilder({ page })
        .include("[role=dialog]")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(violations, colorScheme).toEqual([])
      await page.keyboard.press("Escape")
      await expect(panel).toHaveCount(0)
    }
  }
})

test("tắt JavaScript: mục lục hiện sẵn ở đầu trang, không có nút bấm không chạy", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await page.goto("/docs/components/button")
  const nav = page.getByRole("navigation", { name: "Tài liệu" })
  await expect(
    nav.getByRole("link", { name: "Introduction", exact: true })
  ).toBeInViewport()
  await expect(bar(page)).toBeHidden()
  await context.close()
})

test("cuối mỗi trang: trang trước, trang kế theo đúng thứ tự mục lục", async ({
  request,
}) => {
  test.slow()
  // Trang liệt kê component không nằm trong mục lục: nó là danh sách, không có trang trước hay trang kế.
  const list = "/docs/components"
  const pages = DOCS_PAGES.filter((path) => path !== list)
  for (const [i, path] of [...pages, list].entries()) {
    const html = await (await request.get(path)).text()
    const to = (rel: string) => {
      const link = html.match(new RegExp(`<a [^>]*rel="${rel}"[^>]*>`))?.[0]
      return link?.match(/ href="([^"]*)"/)?.[1]
    }
    const inOrder = path !== list
    expect(to("prev"), `${path}: trang trước`).toBe(
      inOrder ? pages[i - 1] : undefined
    )
    expect(to("next"), `${path}: trang kế`).toBe(
      inOrder ? pages[i + 1] : undefined
    )
  }
})

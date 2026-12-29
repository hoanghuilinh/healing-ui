import { expect, test, type Page } from "@playwright/test"

import { DOCS_PAGES } from "../src/lib/site"
import { inFullView } from "./full-view"
import { hydrated, ready } from "./hydrated"
import { pageToc, tocMatches } from "./page-toc"

// Docs trên màn rộng: cột "Trên trang này" có đủ mục của trang và đánh dấu mục đang đọc (DocsToc). Trang component: template.spec.ts.
// Màn hẹp: docs-bar.spec.ts.

/** Mục đang được đánh dấu. */
const reading = (page: Page) => pageToc(page).locator("[aria-current]")

/** Tiêu đề của mục cách mép trên cửa sổ bao nhiêu. */
const top = (page: Page, id: string) =>
  page.locator(`main #${id}`).evaluate((el) => el.getBoundingClientRect().top)

/** Cuộn để tiêu đề của mục cách mép trên cửa sổ đúng từng này. */
const scrollTo = (page: Page, id: string, at: number) =>
  page
    .locator(`main #${id}`)
    .evaluate(
      (el, at) => window.scrollBy(0, el.getBoundingClientRect().top - at),
      at
    )

const scrollToEnd = (page: Page) =>
  page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))

test("đủ mục, đúng thứ tự ở mọi trang docs", async ({ page }) => {
  test.slow()
  const others = DOCS_PAGES.filter(
    (path) => !path.startsWith("/docs/components/")
  )
  expect(others.length).toBeGreaterThan(15)
  for (const path of others) {
    await page.goto(path)
    await tocMatches(page)
  }
})

test("đánh dấu mục đang đọc: theo lúc cuộn, theo mục vừa bấm", async ({
  page,
}) => {
  await page.goto("/docs/installation")
  await ready(page)
  // Còn ở phần mở đầu thì chưa tới mục nào.
  await expect(pageToc(page).getByRole("link")).not.toHaveCount(0)
  await expect(reading(page)).toHaveCount(0)

  await scrollTo(page, "vite", 40)
  await expect(reading(page)).toHaveText("Vite")
  // Tiêu đề kế tiếp mới ló lên ở dưới: vẫn đang đọc mục cũ.
  await scrollTo(page, "react-router", 200)
  await expect(reading(page)).toHaveText("Vite")
  await scrollTo(page, "react-router", 40)
  await expect(reading(page)).toHaveText("React Router")

  await pageToc(page).getByRole("link", { name: "2. Cài Healing UI" }).click()
  await expect(page).toHaveURL(/#init$/)
  await expect(reading(page)).toHaveText("2. Cài Healing UI")
  await expect.poll(() => top(page, "init")).toBeCloseTo(12, 0)
  await expect(reading(page)).toHaveAttribute("aria-current", "location")
})

test("đánh dấu ngay khi chưa cuộn: mở thẳng một mục, cửa sổ vừa đủ rộng", async ({
  page,
}) => {
  await page.goto("/docs/theming#print")
  await ready(page)
  await expect(reading(page)).toHaveText("In ra giấy")
  // Hẹp hơn đúng phần của danh sách (cột 176, khoảng cách 24): nội dung không xê dịch nên trình duyệt không báo cuộn.
  await page.setViewportSize({ width: 1080, height: 800 })
  await page.goto("/docs/installation#vite")
  await ready(page)
  await expect(pageToc(page)).toBeHidden()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(reading(page)).toHaveText("Vite")
})

test("cuối trang: các mục không lên tới đầu cửa sổ được vẫn đánh dấu đúng mục vừa bấm", async ({
  page,
}) => {
  await page.goto("/docs/installation")
  await ready(page)
  await scrollToEnd(page)
  const links = pageToc(page).getByRole("link")
  const last = await links.last().textContent()
  await expect(reading(page)).toHaveText(last!)
  // Hai mục cuối cùng nằm trong màn hình cuối.
  const before = links.nth((await links.count()) - 2)
  await before.click()
  await expect(reading(page)).toHaveText((await before.textContent())!)
  await links.last().click()
  await expect(reading(page)).toHaveText(last!)
})

test("cửa sổ cao hơn cả trang: không mục nào lên tới đầu, vẫn đánh dấu mục vừa bấm", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 2400 })
  await page.goto("/docs")
  await ready(page)
  const links = pageToc(page).getByRole("link")
  await expect(links).toHaveCount(2)
  await expect(reading(page)).toHaveCount(0)
  await links.first().click()
  await expect(reading(page)).toHaveText((await links.first().textContent())!)
  await links.last().click()
  await expect(reading(page)).toHaveText((await links.last().textContent())!)
})

test("danh sách dài hơn cửa sổ: tự cuộn theo mục đang đọc", async ({
  page,
}) => {
  await page.goto("/docs/changelog")
  await ready(page)
  const toc = pageToc(page)
  expect(
    await toc.evaluate((el) => el.scrollHeight - el.clientHeight)
  ).toBeGreaterThan(100)
  await scrollToEnd(page)
  await expect(reading(page)).toHaveText(
    (await toc.getByRole("link").last().textContent())!
  )
  await inFullView(reading(page))
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(reading(page)).toHaveCount(0)
  await scrollTo(page, "forms", 12)
  await expect(reading(page)).toHaveText("Dùng được với thư viện form")
  await inFullView(reading(page))
})

test("sang trang khác: danh sách và mục đang đọc là của trang mới", async ({
  page,
}) => {
  await page.goto("/docs/components/button")
  await hydrated(page)
  await scrollTo(page, "accessibility", 12)
  await expect(reading(page)).toHaveText("Accessibility")
  await page.getByRole("link", { name: /^Trang kế/ }).click()
  await expect(page).toHaveURL(/\/docs\/components\/button-group$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Button group"
  )
  // Trang cũ còn nằm trong trang mới, ẩn đi (Activity), và cũng có mục tên usage, accessibility.
  const toc = pageToc(page).filter({ visible: true })
  await expect(toc).toHaveCount(1)
  await expect(toc.locator("[aria-current]")).toHaveCount(0)
  await toc.getByRole("link", { name: "Usage" }).click()
  await expect(toc.locator("[aria-current]")).toHaveText("Usage")
  await expect
    .poll(() =>
      page
        .locator("main #usage")
        .filter({ visible: true })
        .evaluate((el) => el.getBoundingClientRect().top)
    )
    .toBeCloseTo(12, 0)
})

test("đủ chỗ mới hiện: link trang trước, trang kế nằm trong cột nội dung, không đi dưới danh sách", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1279, height: 800 })
  await page.goto("/docs/components/button")
  await ready(page)
  await expect(pageToc(page)).toBeHidden()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(pageToc(page)).toBeVisible()
  const pager = page.getByRole("navigation", { name: "Trang trước, trang kế" })
  const [content, links, toc] = await Promise.all(
    [page.locator("main article").first(), pager, pageToc(page)].map((part) =>
      part.evaluate((el) => el.getBoundingClientRect().toJSON() as DOMRect)
    )
  )
  expect(links.right).toBeCloseTo(content.right, 0)
  expect(toc.left - content.right).toBeCloseTo(24, 0)
})

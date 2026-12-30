import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { DOC_SECTIONS } from "../src/lib/generated/doc-sections"
import { FIGMA_SETS } from "../src/lib/generated/figma-sets"
import { normalize, SEARCH_ITEMS, searchDocs as searchIn } from "../src/lib/search"
import { DEEP_ITEMS } from "../src/lib/search-sections"
import { DOCS_NAV } from "../src/lib/site"
import { allowCopy, pasted } from "./clipboard"
import { fillIn } from "./fill-in"
import { ready } from "./hydrated"
import { THEMES } from "./pages"
import { settled } from "./settled"

// Search Cmd+K (giai đoạn 3b): tìm theo tên và alias của bảng mapping.

const searchDocs = (query: string) => searchIn(query, SEARCH_ITEMS, DEEP_ITEMS)

test("searchDocs: alias, bỏ dấu, thứ tự", () => {
  const modal = searchDocs("modal")
  expect(modal[0]).toMatchObject({ label: "Dialog", matchedAlias: "Modal" })
  expect(searchDocs("snackbar").map((h) => h.label)).toContain("Toast")
  expect(normalize("Hộp  thoại_đẹp")).toBe("hop thoai dep")
  // Tên bắt đầu bằng từ khoá đứng trước tên chỉ chứa từ khoá.
  const badge = searchDocs("badge").map((h) => h.label)
  expect(badge[0]).toBe("Badge")
  expect(badge.indexOf("Count badge")).toBeGreaterThan(0)
  expect(searchDocs("zzzz")).toEqual([])
  // Từ khoá theo việc (mục 16 bảng mapping), gõ không dấu vẫn khớp.
  expect(searchDocs("xac nhan xoa")[0]).toMatchObject({
    label: "Alert dialog",
    matchedKeyword: "xác nhận xoá",
  })
  expect(searchDocs("đang tải").map((h) => h.label)).toContain("Spinner")
  expect(searchDocs("can le").map((h) => h.label)).toContain("Toggle group")
  expect(searchDocs("phân trang").map((h) => h.label)).toContain("Button group")
  expect(searchDocs("ngay sinh").map((h) => h.label)).toContain("Date input")
  expect(searchDocs("biểu đồ").map((h) => h.label)).toContain("Chart")
  // Mục trong trang (pnpm mapping:build đọc từ trang component): chỉ hiện khi đã gõ chữ.
  const a11y = searchDocs("button access")
  expect(a11y[0]).toMatchObject({
    label: "Accessibility",
    page: "Button",
    href: "/docs/components/button#accessibility",
  })
  expect(searchDocs("").some((h) => h.page)).toBe(false)
})

test("searchDocs: trang mở đầu và nền tảng tìm được bằng tiếng Việt, tiếng Anh, tới từng mục", () => {
  const first = (query: string) => searchDocs(query)[0]?.href
  expect(first("cài đặt")).toBe("/docs/installation")
  expect(first("dark mode")).toBe("/docs/theming")
  expect(first("giao dien toi")).toBe("/docs/theming")
  expect(first("trợ năng")).toBe("/docs/accessibility")
  expect(first("màu")).toBe("/docs/colors")
  expect(first("font")).toBe("/docs/typography")
  expect(first("khoang cach")).toBe("/docs/spacing")
  expect(first("bo góc")).toBe("/docs/radius")
  expect(first("đổ bóng")).toBe("/docs/shadows")
  const sections = searchDocs("focus ring").map((h) => h.href)
  expect(sections).toContain("/docs/colors#focus-ring")
  expect(sections).toContain("/docs/shadows#focus-ring")
  expect(first("biểu mẫu")).toBe("/docs/forms")
  expect(first("rhf")).toBe("/docs/forms/react-hook-form")
  expect(first("useActionState")).toBe("/docs/forms")
  expect(first("có gì mới")).toBe("/docs/changelog")
  // Tin ở trang Changelog trùng tên với hướng dẫn: hướng dẫn đứng trước.
  const print = searchDocs("in ra giấy").map((h) => h.href)
  expect(print[0]).toBe("/docs/theming#print")
  expect(print).toContain("/docs/changelog#print")
  // Trang mới cũng phải có từ khoá và viết mục bằng Section, không thì search không thấy.
  const pages = DOCS_NAV.slice(0, 3).flatMap((group) => group.items)
  expect(pages.length).toBeGreaterThan(10)
  for (const { href, keywords } of pages) {
    expect(keywords, href).toBeTruthy()
    if (href !== "/docs")
      expect(DOC_SECTIONS.filter((s) => s.href === href).length, href).toBeGreaterThan(0)
  }
})

test("searchDocs: gõ có dấu thì chỗ khớp cả dấu đứng trước, gõ không dấu vẫn đủ", () => {
  const marked = searchDocs("chữ").filter((h) => !h.page)
  expect(marked[0].label).toBe("Typography")
  const theming = marked.findIndex((h) => h.label === "Theming")
  expect(theming, "chủ đề vẫn có, đứng sau").toBeGreaterThan(0)
  expect(marked.slice(0, theming).every((h) => /chữ/i.test(h.matchedKeyword ?? h.matchedAlias ?? h.label))).toBe(true)
  expect(searchDocs("chu").length).toBe(searchDocs("chữ").length)
  // Mục trong trang luôn sau các trang, kể cả trang chỉ khớp khi bỏ dấu.
  const all = searchDocs("chữ")
  expect(all.findIndex((h) => h.page)).toBe(all.filter((h) => !h.page).length)
  // Từng chữ khớp từ đầu chữ: "đề" không khớp phần giữa của "Code".
  expect(searchDocs("chủ đề").some((h) => h.page === "Code block")).toBe(false)
})

test("searchDocs: gõ tên set trong Figma ra trang của nó; mới gõ một phần thì đứng sau mục trong trang", () => {
  expect(searchDocs("Nav item")[0]).toMatchObject({
    href: "/docs/components/sidebar",
    page: "Sidebar",
    group: "Tên trong Figma",
  })
  expect(searchDocs("cell swipe actions")[0]?.href).toBe("/docs/components/list#swipe")
  expect(searchDocs("hero header section")[0]?.page).toBe("Block Hero")
  // Set nội bộ có dấu chấm ở đầu tên, gõ không cần dấu chấm.
  expect(searchDocs("hint text")[0]?.href).toBe("/docs/components/field")
  expect(FIGMA_SETS.length).toBeGreaterThan(200)
  for (const { name, href } of FIGMA_SETS) {
    const hits = searchDocs(name.replace(/^\./, ""))
    // Trang luôn đứng trước ("Progress" ra trang Progress rồi mới tới Meter), nên xem ba dòng đầu của mỗi phần.
    const seen = [...hits.filter((h) => !h.page).slice(0, 3), ...hits.filter((h) => h.page).slice(0, 3)]
    expect(seen.map((h) => h.href?.split("#")[0]), name).toContain(href.split("#")[0])
  }
  const cell = searchDocs("cell").filter((h) => h.page)
  const figma = cell.findIndex((h) => h.figma && normalize(h.label) !== "cell")
  expect(figma).toBeGreaterThan(0)
  expect(cell.slice(figma).every((h) => h.figma)).toBe(true)
  // Mục đã mang đúng tên set thì không hiện hai lần.
  const places = DEEP_ITEMS.map((h) => `${h.href} ${h.label.toLowerCase()}`)
  expect(places.filter((p, i) => places.indexOf(p) !== i)).toEqual([])
})

test("Ctrl+K mở hộp tìm, mũi tên và Enter mở trang", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  await page.keyboard.press("Control+k")
  const box = page.getByRole("combobox", { name: "Tên component hoặc tên khác" })
  await expect(box).toBeFocused()
  await box.fill("badge")
  await expect(page.getByRole("option", { name: "Badge", exact: true })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/badge-duo$/)
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("mẫu AI Elements tìm được và mở được bằng bàn phím", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  await page.getByRole("button", { name: /Tìm component/ }).click()
  await page.getByRole("combobox").fill("model selector")
  await expect(page.getByRole("option", { name: /Model selector/ }).first()).not.toContainText("Coming soon")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/model-selector$/)
})

test("nhãn phím tắt: Ctrl K trên Windows", async ({ browser }) => {
  const ctx = await browser.newContext({
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36",
    viewport: { width: 1280, height: 800 },
  })
  const page = await ctx.newPage()
  await page.goto("/docs")
  await expect(page.locator("header kbd")).toHaveText("Ctrl K")
  await ctx.close()
})

for (const theme of THEMES) {
  test(`axe: hộp tìm đang mở (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.goto("/docs")
    await ready(page)
    await page.keyboard.press("Control+k")
    await page.getByRole("combobox").fill("a")
    // Khung còn đang hiện dần thì chữ pha với nền, axe báo sai tương phản.
    await settled(page.getByRole("dialog"))
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(results.violations).toEqual([])
  })
}

// Gõ một chữ khớp gần 2.000 mục: vẽ hết thì mỗi phím bấm đều khựng (và axe quá 30 giây trên CI).
test("hộp tìm: mục trong trang chỉ vẽ 30 dòng, báo số còn lại; gõ rõ hơn thì hết báo", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  await page.keyboard.press("Control+k")
  const box = page.getByRole("combobox", { name: "Tên component hoặc tên khác" })
  await box.fill("a")
  const sections = page.getByRole("group", { name: "Mục trong trang" }).getByRole("option")
  await expect(sections).toHaveCount(30)
  const more = page.getByRole("dialog").getByRole("status")
  await expect(more).toHaveText(/^Còn [\d.]+ kết quả/)
  await box.fill("button access")
  await expect(page.getByRole("option", { name: "Accessibility Button", exact: true })).toBeVisible()
  await expect(more).toHaveText("")
})

// Danh sách mục nặng 227 kB: trang nào cũng phải tải mà chưa chắc có ai tìm.
test("hộp tìm: danh sách mục chỉ tải khi sắp mở; tải hỏng thì vẫn tìm được trang", async ({ page }) => {
  // Tiêu đề chữ thường ASCII: tệp JavaScript có thể viết chữ có dấu thành mã.
  const title = DOC_SECTIONS.find((s) => /^[ -~]{18,}$/.test(s.title))!.title
  const carriers: string[] = []
  page.on("response", async (response) => {
    if (!/\.js(\?|$)/.test(response.url())) return
    if ((await response.text().catch(() => "")).includes(title)) carriers.push(response.url())
  })
  await page.goto("/docs")
  await ready(page)
  expect(carriers).toEqual([])
  await page.route(/\.js(\?|$)/, (route) => route.abort())
  await page.keyboard.press("Control+k")
  const box = page.getByRole("combobox", { name: "Tên component hoặc tên khác" })
  await box.fill("button access")
  await expect(page.getByText("Không thấy “button access”.")).toBeVisible()
  await fillIn(box, "hộp thoại")
  await expect(page.getByRole("option", { name: /^Dialog/ })).toBeVisible()
  // Mở lại thì tải lại.
  await page.unroute(/\.js(\?|$)/)
  await page.keyboard.press("Escape")
  await expect(box).toBeHidden()
  await page.keyboard.press("Control+k")
  await box.fill("button access")
  await expect(page.getByRole("option", { name: "Accessibility Button", exact: true })).toBeVisible()
  expect(carriers).toHaveLength(1)
})

// Nút chép trên khối code (CodeBlock): chép đúng nội dung, đổi tên đọc, báo aria-live.
test("CodeBlock: nút Chép code", async ({ page, context }) => {
  await allowCopy(context)
  await page.goto("/docs/components/button")
  await ready(page)
  const section = page.locator('section[aria-labelledby="usage"]')
  const code = (await section.locator("pre").first().textContent()) ?? ""
  await section.getByRole("button", { name: "Chép code" }).first().click()
  // Lời báo chỉ ở lại 2 giây, mà dán là mở thêm một trang: xem lời báo trước.
  await expect(section.getByRole("button", { name: "Đã chép" })).toBeVisible()
  await expect(page.getByRole("status").filter({ hasText: "Đã chép vào bộ nhớ tạm" })).toHaveCount(1)
  expect(await pasted(page)).toBe(code)
})

test("hộp tìm: gõ tên set trong Figma, dòng kết quả ghi trang của nó, Enter mở trang đó", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  await page.keyboard.press("Control+k")
  await page.getByRole("combobox", { name: "Tên component hoặc tên khác" }).fill("nav item")
  const first = page.locator('[role="option"]:not([aria-disabled])').first()
  await expect(first).toContainText("Nav item")
  await expect(first).toContainText("Sidebar")
  await expect(first).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/sidebar$/)
})

test("nhóm Blocks và trang Create tìm được; mũi tên theo thứ tự đang hiện", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  await page.keyboard.press("Control+k")
  const box = page.getByRole("combobox", { name: "Tên component hoặc tên khác" })
  await box.fill("ca")
  const options = page.locator('[role="option"]:not([aria-disabled])')
  for (let i = 0; i < 8; i++) {
    await expect(options.nth(i)).toHaveAttribute("aria-selected", "true")
    await page.keyboard.press("ArrowDown")
  }
  await box.fill("tao theme")
  await expect(page.getByRole("option", { name: /Create/ })).toBeVisible()
  await box.fill("testimonial")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/blocks\/testimonial$/)
})

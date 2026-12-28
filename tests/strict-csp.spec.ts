import { readFileSync } from "node:fs"

import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { eachPopup } from "./open-popups"

// Website cấm thẻ style chèn thêm (Content-Security-Policy, không nonce) vẫn dùng được component. Chính sách ở đây đúng như trang
// Installation khuyên, mục csp; script-src có 'unsafe-inline' vì trang tĩnh của Next.js mang script của chính nó.
const POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src-elem 'self'",
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' blob:",
  "object-src 'none'",
].join("; ")

/** Thẻ style do thư viện khác chèn. Bị chặn thì component vẫn đúng; docs nói rõ từng cái. */
const KNOWN = [
  // next-themes, của website: tắt chuyển động lúc đổi sáng tối.
  "*,*::before,*::after{-webkit-transition:",
  // Base UI: ẩn thanh cuộn thật. Scroll area có class riêng.
  ".base-ui-disable-scrollbar{",
  // sonner: nơi dùng nạp sonner/dist/styles.css.
  "[data-sonner-toaster]",
]

type Seen = { styles: HTMLStyleElement[]; others: string[] }

/** Mọi trang mở sau đó chạy dưới chính sách chặt, ghi lại thẻ style được chèn và những thứ khác bị chặn. */
async function strict(page: Page) {
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback()
    const response = await route.fetch()
    await route.fulfill({
      response,
      headers: { ...response.headers(), "content-security-policy": POLICY },
    })
  })
  await page.addInitScript(() => {
    const seen: Seen = { styles: [], others: [] }
    Object.assign(window, { seen })
    // Safari không cho biết thẻ nào bị chặn (sample luôn trống), nên theo dõi chính các thẻ style được gắn vào trang.
    new MutationObserver((records) => {
      for (const node of records.flatMap((r) => [...r.addedNodes]))
        if (node instanceof HTMLStyleElement) seen.styles.push(node)
    }).observe(document, { childList: true, subtree: true })
    document.addEventListener("securitypolicyviolation", (event) => {
      if (event.effectiveDirective !== "style-src-elem")
        seen.others.push(`${event.effectiveDirective} ${event.blockedURI}`)
    })
  })
}

/** Những gì bị chặn, trừ thẻ style đã biết của thư viện khác. */
async function unexpected(page: Page) {
  const { styles, others } = await page.evaluate(() => {
    const { seen } = window as unknown as { seen: Seen }
    return { ...seen, styles: seen.styles.map((el) => el.textContent) }
  })
  const ours = styles.filter(
    (css) => !KNOWN.some((start) => css.startsWith(start))
  )
  return [...ours.map((css) => css.slice(0, 80)), ...others]
}

test("phép đo thấy được thẻ style do script chèn", async ({ page }) => {
  await strict(page)
  await page.goto("/docs/components/button")
  await ready(page)
  expect(await unexpected(page)).toEqual([])
  await page.evaluate(() => {
    const style = document.createElement("style")
    style.textContent = "body { outline: 9px solid }"
    document.head.append(style)
  })
  await expect.poll(() => unexpected(page)).toHaveLength(1)
  expect(
    await page.evaluate(() => getComputedStyle(document.body).outlineWidth)
  ).not.toBe("9px")
})

for (const name of [
  "color-picker",
  "combobox",
  "date-picker",
  "dialog",
  "drawer",
  "menu",
  "rich-text-editor",
  "select",
]) {
  test(`mở khung nổi, không cần thẻ style chèn thêm: ${name}`, async ({
    page,
  }) => {
    await strict(page)
    await eachPopup(page, name, async () => {})
    expect(await unexpected(page)).toEqual([])
  })
}

for (const path of [
  "/docs/components/carousel",
  "/docs/components/donut-chart",
  "/docs/components/heatmap",
  "/docs/components/line-chart",
  "/docs/components/resizable",
  "/docs/components/slider",
  "/docs/components/video-player",
  "/view/chat-01",
  "/view/dashboard-01",
  "/view/hero-01",
]) {
  test(`không cần thẻ style, script chèn thêm: ${path}`, async ({ page }) => {
    await strict(page)
    await page.goto(path)
    await ready(page)
    expect(await unexpected(page)).toEqual([])
  })
}

test("Rich text editor: dấu cách, chữ dài vẫn đúng khi thẻ style của Tiptap không có mặt", async ({
  page,
}) => {
  await strict(page)
  await page.goto("/docs/components/rich-text-editor")
  await ready(page)
  const area = page.locator(".ProseMirror").first()
  await expect(area).toHaveCSS("position", "relative")
  await expect(area).toHaveCSS("white-space", "break-spaces")
  await expect(area).toHaveCSS("overflow-wrap", "break-word")
})

test("Scroll area: thanh cuộn của trình duyệt vẫn ẩn", async ({ page }) => {
  await strict(page)
  await page.goto("/docs/components/scroll-area")
  await ready(page)
  const view = page.locator("[data-slot=scroll-area-viewport]").first()
  await expect(view).toHaveCSS("scrollbar-width", "none")
  expect(
    await view.evaluate((el: HTMLElement) => el.offsetWidth - el.clientWidth)
  ).toBe(0)
})

test("Toast: nạp tệp CSS của sonner thì toast đứng đúng góc", async ({
  page,
}) => {
  const css = readFileSync("node_modules/sonner/dist/styles.css", "utf8")
  await strict(page)
  await page.route("**/sonner.css", (route) =>
    route.fulfill({ contentType: "text/css", body: css })
  )
  await page.goto("/docs/components/toast")
  await ready(page)
  await page.addStyleTag({ url: "/sonner.css" })
  await page
    .getByRole("region", { name: "Thử" })
    .getByRole("button")
    .first()
    .click()
  const toaster = page.locator("[data-sonner-toaster]")
  await expect(toaster).toHaveCSS("position", "fixed")
  await expect(toaster.locator("[data-sonner-toast]").first()).toBeInViewport()
  expect(await unexpected(page)).toEqual([])
})

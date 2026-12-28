import { expect, test } from "@playwright/test"

import { background } from "./colors"
import { ready } from "./hydrated"

// Accordion (docs/mapping/accordion.md): heading chứa button, mở đóng bằng chuột và Enter, đo padding theo Figma.

const PAGE = "/docs/components/accordion"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("accordion: heading, mở một mục, phím", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await ready(page)
  const s = section(page, "type")
  const first = s.locator("[data-type=divider]")
  await expect(first.getByRole("heading", { level: 3, name: "Bao lâu thì nhận được hàng?" })).toBeVisible()
  const ship = first.getByRole("button", { name: "Bao lâu thì nhận được hàng?" })
  const ret = first.getByRole("button", { name: "Đổi trả thế nào?" })
  await expect(ship).toHaveAttribute("aria-expanded", "true")
  await ret.click()
  await expect(ret).toHaveAttribute("aria-expanded", "true")
  await expect(ship).toHaveAttribute("aria-expanded", "false")
  await expect(first.getByRole("region", { name: "Đổi trả thế nào?" })).toBeVisible()
  await ret.press("Enter")
  await expect(ret).toHaveAttribute("aria-expanded", "false")
  const locked = section(page, "disabled").getByRole("button", { name: "Hoá đơn doanh nghiệp" })
  await expect(locked).toBeDisabled()
})

test("accordion: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const m = await section(page, "size")
    .locator("[data-slot=accordion-item]")
    .evaluateAll((els) =>
      els.filter((_, i) => i % 3 === 1).map((e) => {
        const cs = getComputedStyle(e)
        return [cs.paddingTop, cs.paddingLeft, cs.borderTopLeftRadius, Math.round((e.querySelector("[data-slot=accordion-trigger]") as HTMLElement).getBoundingClientRect().height)]
      })
    )
  expect(m).toEqual([
    ["8px", "16px", "12px", 20],
    ["12px", "16px", "12px", 24],
    ["16px", "20px", "16px", 28],
  ])
  const icon = section(page, "icon")
  const title = await icon.locator("[data-slot=accordion-trigger] span.flex-1").first().boundingBox()
  const body = icon.locator("[data-slot=accordion-content] > div").first()
  const [box, pad] = await Promise.all([body.boundingBox(), body.evaluate((e) => parseFloat(getComputedStyle(e).paddingLeft))])
  expect(Math.round(box!.x + pad)).toBe(Math.round(title!.x))
})

// Khung xếp chỉ cắt nội dung trong lúc trượt. Đứng yên thì không cắt: viền focus của mục sát mép còn nguyên, chữ vẫn sắc như chữ quanh nó.
// Dừng transition ở giữa chừng rồi đo, không dựa vào đồng hồ. Đóng mà không trượt (nhảy thẳng về 0) thì không có số ở giữa.
// Trên máy bận, một khung hình có khi dài hơn cả chuyển động (200 ms): kéo nó dài ra để chắc chắn gặp lúc đang trượt.
const slide = (button: import("@playwright/test").Locator) =>
  button.evaluate(async (el: HTMLElement) => {
    const id = el.getAttribute("aria-controls")
    const long = document.createElement("style")
    long.textContent = '[class*="transition-[height"] { transition-duration: 100s !important }'
    document.head.append(long)
    el.click()
    for (let i = 0; i < 60; i++) {
      await new Promise(requestAnimationFrame)
      const panel = document.getElementById(el.getAttribute("aria-controls") ?? id ?? "")
      const run = (panel?.getAnimations() ?? []) as CSSTransition[]
      if (!panel || !run.some((a) => a.transitionProperty === "height")) continue
      for (const a of run) {
        a.pause()
        a.currentTime = 30_000
      }
      const at = { part: panel.getBoundingClientRect().height / panel.scrollHeight, clip: getComputedStyle(panel).clipPath }
      for (const a of run) a.finish()
      long.remove()
      return at
    }
    return null
  })

for (const [path, scope] of [
  ["/docs/components/accordion", 'section[aria-labelledby="type"] [data-type=divider]'],
  ["/docs/components/collapsible", "[data-slot=collapsible]"],
  ["/view/faq-01", "main, #block"],
  ["/view/faq-02", "main, #block"],
  ["/view/faq-03", "main, #block"],
  ["/view/faq-04", "main, #block"],
]) {
  test(`khung xếp trượt chiều cao, chỉ cắt trong lúc trượt: ${path}`, async ({ page }) => {
    await page.goto(path)
    await ready(page)
    const root = page.locator(scope).first()
    const closed = root.locator("button[aria-expanded=false]").first()
    await closed.evaluate((el) => el.setAttribute("data-test", "xep"))
    const button = root.locator("button[data-test=xep]")
    const middle = { part: expect.any(Number), clip: "inset(-4px)" }

    const open = await slide(button)
    expect(open, "lúc mở").toEqual(middle)
    expect(open!.part).toBeGreaterThan(0.1)
    expect(open!.part).toBeLessThan(0.9)
    await expect(button).toHaveAttribute("aria-expanded", "true")
    const panel = page.locator(`[id="${await button.getAttribute("aria-controls")}"]`)
    await expect(panel).toBeVisible()
    await expect(panel).toHaveCSS("clip-path", "none")
    // Đợi khung đứng yên hẳn: lúc này chiều cao là auto, chỗ dễ làm mất chuyển động đóng nhất.
    await expect.poll(() => panel.evaluate((el) => el.getAnimations().length)).toBe(0)

    const close = await slide(button)
    expect(close, "lúc đóng").toEqual(middle)
    expect(close!.part).toBeGreaterThan(0.1)
    expect(close!.part).toBeLessThan(0.9)
    await expect(button).toHaveAttribute("aria-expanded", "false")
    await expect(panel).toBeHidden()
  })
}

test("accordion: thẻ của mục bị khoá không đổi nền khi trỏ, thẻ mở được thì có đổi", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const type = section(page, "type")
  for (const kind of ["card", "filled"]) {
    const item = type.locator(`[data-type=${kind}] [data-slot=accordion-item]`).last()
    const trigger = item.locator("[data-slot=accordion-trigger]")
    await trigger.scrollIntoViewIfNeeded()
    const rest = await background(item)
    await trigger.hover()
    expect(await background(item), kind).not.toBe(rest)
    // Base UI gắn data-disabled lên nút của mục bị khoá.
    await trigger.evaluate((el) => el.setAttribute("data-disabled", ""))
    expect(await background(item), `${kind}, khoá`).toBe(rest)
  }
})

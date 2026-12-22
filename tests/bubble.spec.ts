import { expect, test } from "@playwright/test"

test("Bubble: góc theo vị trí, cảm xúc bật tắt, đang soạn", async ({ page }) => {
  await page.goto("/docs/components/bubble")
  await page.waitForLoadState("networkidle")
  const group = page.locator("[data-slot=bubble-group]").first()
  const radii = await group.locator("[data-slot=bubble]").evaluateAll((els) =>
    els.map((el) => {
      const body = el.querySelector("[data-slot=bubble-body]") as HTMLElement
      const cs = getComputedStyle(body)
      return { pos: el.getAttribute("data-position"), sent: el.hasAttribute("data-sent"), tl: cs.borderTopLeftRadius, bl: cs.borderBottomLeftRadius, tr: cs.borderTopRightRadius, br: cs.borderBottomRightRadius }
    })
  )
  expect(radii.length).toBeGreaterThan(1)
  for (const r of radii) {
    const near = r.sent ? [r.tr, r.br] : [r.tl, r.bl]
    const far = r.sent ? [r.tl, r.bl] : [r.tr, r.br]
    expect(far).toEqual(["20px", "20px"])
    const want = { single: ["20px", "20px"], first: ["20px", "4px"], middle: ["4px", "4px"], last: ["4px", "20px"] }[r.pos!]
    expect(near).toEqual(want)
  }

  // Giờ canh phải trong bong bóng (Figma Time text-align RIGHT).
  await expect(page.locator("[data-slot=bubble-time]").first()).toHaveCSS("text-align", "right")

  const reaction = page.locator("[data-slot=bubble-reaction]").first()
  const before = await reaction.getAttribute("aria-pressed")
  expect(await reaction.evaluate((el) => el.getBoundingClientRect().height)).toBe(24)
  await reaction.click()
  await expect(reaction).toHaveAttribute("aria-pressed", before === "true" ? "false" : "true")

  await expect(page.getByRole("status", { name: "Đang soạn tin" }).first()).toBeVisible()
})

test("BubbleReactionPicker: toolbar, phím mũi tên, kích thước Figma", async ({ page }) => {
  await page.goto("/docs/components/bubble")
  await page.waitForLoadState("networkidle")
  const bar = page.getByRole("toolbar", { name: "Chọn cảm xúc" })
  const box = await bar.boundingBox()
  expect(box).toMatchObject({ width: 300, height: 48 })
  const items = bar.locator("[data-slot=bubble-reaction-picker-item]")
  expect(await items.first().evaluate((el) => el.getBoundingClientRect().height)).toBe(40)
  await expect(items.nth(1)).toHaveAttribute("aria-pressed", "true")
  await items.first().focus()
  await page.keyboard.press("ArrowRight")
  await expect(items.nth(1)).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(items.nth(1)).toHaveAttribute("aria-pressed", "false")
  await expect(bar.getByRole("button", { name: "Thêm cảm xúc" })).toBeVisible()
})

test("BubbleGroup: tên, avatar đáy chuỗi, trạng thái (Figma Message group)", async ({ page }) => {
  await page.goto("/docs/components/bubble")
  await page.waitForLoadState("networkidle")
  const received = page.getByRole("group", { name: "Minh Tú", exact: true })
  const geo = await received.evaluate((el) => {
    const r = (s: string) => el.querySelector(s)!.getBoundingClientRect()
    const g = el.getBoundingClientRect()
    const av = r("[data-slot=bubble-group-avatar]")
    const msgs = el.querySelectorAll("[data-slot=bubble]")
    const last = msgs[msgs.length - 1].getBoundingClientRect()
    const name = el.querySelector("[data-slot=bubble-group-name]")!
    return { av: av.width, gap: Math.round(r("[data-slot=bubble-group-messages]").left - av.right), avBottom: Math.round(last.bottom - av.bottom), nameInset: parseFloat(getComputedStyle(name).paddingLeft), nameTop: Math.round(r("[data-slot=bubble-group-name]").top - g.top) }
  })
  expect(geo).toEqual({ av: 20, gap: 8, avBottom: 0, nameInset: 32, nameTop: 0 })
  const sent = page.getByRole("group", { name: "Tin của bạn" })
  await expect(sent.locator("[data-slot=bubble-group-status]")).toContainText("Đã xem")
  await expect(sent.locator("[data-slot=bubble-group-avatar]")).toHaveCount(0)
})

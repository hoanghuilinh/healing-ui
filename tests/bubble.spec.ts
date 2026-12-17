import { expect, test } from "@playwright/test"

test("Bubble: góc theo vị trí, cảm xúc bật tắt, đang soạn", async ({ page }) => {
  await page.goto("/docs/components/bubble")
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

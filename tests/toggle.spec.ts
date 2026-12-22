import { expect, test } from "@playwright/test"

// Hành vi Toggle (docs/mapping/toggle.md): aria-pressed, Space bật tắt, tên giữ nguyên; cao 32, 36, 40, 44 như Button;
// chỉ icon thì vuông và có tooltip; bật nền bg-active, icon fg-secondary.

const PAGE = "/docs/components/toggle"

test("toggle: aria-pressed, Space và bấm chuột bật tắt, tên giữ nguyên", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const pin = page.getByRole("button", { name: "Ghim", exact: true })
  await expect(pin).toHaveAttribute("aria-pressed", "false")
  await pin.focus()
  await page.keyboard.press("Space")
  await expect(pin).toHaveAttribute("aria-pressed", "true")
  await expect(pin).toHaveAttribute("data-pressed", "")
  await pin.click()
  await expect(pin).toHaveAttribute("aria-pressed", "false")
})

test("toggle: cao theo size, chỉ icon thì vuông; bật nền bg-active, icon fg-secondary", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const rows = await page.locator('section[aria-labelledby="size"] [data-slot=toggle]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      return [e.getAttribute("data-size"), Math.round(r.width), Math.round(r.height), e.hasAttribute("aria-label") ? 1 : 0]
    })
  )
  const H: Record<string, number> = { xs: 32, sm: 36, md: 40, lg: 44 }
  expect(rows).toHaveLength(16)
  for (const [size, w, h, iconOnly] of rows as [string, number, number, number][]) {
    expect(h).toBe(H[size])
    if (iconOnly) expect(w).toBe(H[size])
  }

  const colors = await page.evaluate(() => {
    const probe = (cls: string) => {
      const d = document.createElement("div")
      d.className = cls
      document.body.append(d)
      const c = getComputedStyle(d)
      const v = [c.backgroundColor, c.color]
      d.remove()
      return v
    }
    const on = document.querySelector<HTMLElement>('[aria-label="In đậm (xs)"]')!
    const icon = on.querySelector("[data-slot=toggle-icon]")!
    return {
      bg: getComputedStyle(on).backgroundColor,
      icon: getComputedStyle(icon).color,
      wantBg: probe("bg-active")[0],
      wantIcon: probe("text-fg-secondary")[1],
    }
  })
  expect(colors.bg).toBe(colors.wantBg)
  expect(colors.icon).toBe(colors.wantIcon)
})

test("toggle: chỉ icon có tooltip chuỗi kèm phím tắt", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "In nghiêng", exact: true }).hover()
  await expect(page.getByRole("tooltip")).toHaveText("In nghiêng (Ctrl I)")
})

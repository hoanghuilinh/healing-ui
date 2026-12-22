import { expect, test } from "@playwright/test"

// Hành vi Toggle group (docs/mapping/toggle-group.md): role group, nút aria-pressed; chọn một thì bật nút này tắt nút kia;
// multiple bật nhiều nút; mũi tên di chuyển focus; size của nhóm truyền xuống mọi nút; khe 4 px.

const PAGE = "/docs/components/toggle-group"

test("toggle group: chọn một, mũi tên di chuyển, Space bật nút mới tắt nút cũ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("group", { name: "Căn lề", exact: true })
  const left = group.getByRole("button", { name: "Căn trái", exact: true })
  const center = group.getByRole("button", { name: "Căn giữa", exact: true })
  await expect(left).toHaveAttribute("aria-pressed", "true")
  await left.focus()
  await page.keyboard.press("ArrowRight")
  await expect(center).toBeFocused()
  await page.keyboard.press("Space")
  await expect(center).toHaveAttribute("aria-pressed", "true")
  await expect(left).toHaveAttribute("aria-pressed", "false")
})

test("toggle group: multiple bật nhiều nút cùng lúc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("group", { name: "Định dạng chữ", exact: true })
  await expect(group.getByRole("button", { name: "In đậm", exact: true })).toHaveAttribute("aria-pressed", "true")
  await expect(group.getByRole("button", { name: "In nghiêng", exact: true })).toHaveAttribute("aria-pressed", "true")
  const u = group.getByRole("button", { name: "Gạch chân", exact: true })
  await u.click()
  await expect(u).toHaveAttribute("aria-pressed", "true")
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(3)
})

test("toggle group: size của nhóm truyền xuống nút; khe 4 px", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const H: Record<string, number> = { xs: 32, sm: 36, md: 40, lg: 44 }
  for (const size of Object.keys(H)) {
    const boxes = await page
      .getByRole("group", { name: `Căn lề (${size})`, exact: true })
      .getByRole("button")
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => [r.left, r.right, r.width, r.height]))
    expect(boxes).toHaveLength(3)
    for (const [, , w, h] of boxes) expect([w, h]).toEqual([H[size], H[size]])
    expect(Math.round(boxes[1][0] - boxes[0][1])).toBe(4)
  }
})

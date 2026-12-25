import { expect, test } from "@playwright/test"

// Chip (docs/mapping/chip.md): cao theo size Figma, bo tròn, chọn có aria-pressed, dấu check, chữ 600;
// nhóm chọn một tắt chip cũ, mũi tên đi giữa các chip.

const PAGE = "/docs/components/chip"

test("chip: cỡ, chọn nhiều, dấu check", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const heights: Record<string, number> = { "3xs": 24, xs: 32, sm: 36, md: 40 }
  for (const [size, h] of Object.entries(heights)) {
    const chip = page.getByRole("group", { name: `Danh mục, cỡ ${size}` }).getByRole("button").first()
    expect((await chip.boundingBox())!.height).toBe(h)
  }

  const group = page.getByRole("group", { name: "Lọc công việc" })
  const mine = group.getByRole("button", { name: "Của tôi" })
  const done = group.getByRole("button", { name: "Đã xong" })
  await expect(mine).toHaveAttribute("aria-pressed", "true")
  await expect(done).toHaveAttribute("aria-pressed", "false")
  expect(await mine.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  expect(await mine.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("9999px")
  await expect(mine.locator("svg").first()).toBeVisible()
  await expect(done.locator("svg")).toHaveCount(1)
  await expect(done.locator("svg").first()).toBeHidden()

  await done.click()
  await expect(done).toHaveAttribute("aria-pressed", "true")
  await expect(mine).toHaveAttribute("aria-pressed", "true")
  await expect(group.getByRole("button", { name: "Lưu trữ" })).toBeDisabled()
})

test("chip: nhóm chọn một, phím", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("group", { name: "Danh mục", exact: true })
  const all = group.getByRole("button", { name: "Tất cả" })
  const ui = group.getByRole("button", { name: "Giao diện" })
  await ui.click()
  await expect(ui).toHaveAttribute("aria-pressed", "true")
  await expect(all).toHaveAttribute("aria-pressed", "false")

  await ui.focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("button", { name: "Trải nghiệm" })).toBeFocused()
})

test("suggestion chip, dropdown chip: button thường, mở menu, chọn, xoá", async ({ page }) => {
  await page.goto("/docs/components/chip")
  await page.waitForLoadState("networkidle")
  const sug = page.getByRole("group", { name: "Gợi ý (xs, gray)" }).getByRole("button", { name: "Tóm tắt tài liệu này" })
  expect(await sug.getAttribute("aria-pressed")).toBeNull()
  await sug.click()
  await expect(page.getByRole("status").filter({ hasText: "Đã điền: Tóm tắt tài liệu này" })).toBeVisible()

  const bar = page.getByRole("group", { name: "Bộ lọc (xs)" })
  const status = bar.getByRole("button", { name: "Trạng thái:" })
  expect((await status.boundingBox())!.height).toBe(32)
  await status.click()
  await page.getByRole("menuitemradio", { name: "Đã xong" }).click()
  await expect(bar.getByRole("button", { name: "Trạng thái: Đã xong" })).toBeVisible()
  await bar.getByRole("button", { name: "Xoá lọc trạng thái" }).click()
  await expect(bar.getByRole("button", { name: "Trạng thái:", exact: true })).toBeVisible()
  await expect(bar.getByRole("button", { name: "Xoá lọc trạng thái" })).toHaveCount(0)
})

test("chip: đã chọn mà khoá bỏ màu brand; icon nút xoá 12", async ({ page }) => {
  await page.goto("/review/chip")
  await page.waitForLoadState("networkidle")
  // Hàng chip-states: chip cuối là gray, đã chọn, khoá. Figma: nền, viền disabled_subtle, chữ disabled.
  const chips = page.locator("#chip-states [data-slot=chip]")
  const off = chips.nth(3)
  const on = chips.nth(7)
  await expect(on).toHaveAttribute("aria-pressed", "true")
  const [a, b] = await Promise.all([off, on].map((c) => c.evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).color].join())))
  expect(b).toBe(a)
  const solidOn = page.locator("#chip-solid-states [data-slot=chip]").nth(5)
  await expect(solidOn).toHaveCSS("background-color", await off.evaluate((e) => getComputedStyle(e).backgroundColor))
  // Nút xoá của Dropdown chip: vùng 24, icon 12 ở mọi size.
  const icons = await page
    .locator("#dropdown [data-slot=dropdown-chip-clear] svg")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(icons).toEqual([12, 12, 12, 12])
})

test("chip group cuộn ngang: bấm chip nằm khuất một phần thì hàng cuộn cho thấy đủ chip đó, có lề hai bên", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const row = page.getByRole("group", { name: "Danh mục, cuộn ngang" })
  await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
  // Chip bị mép phải của hàng cắt ngang.
  const index = await row.evaluate((el) => {
    const right = el.getBoundingClientRect().right
    return [...el.children].findIndex((chip) => {
      const box = chip.getBoundingClientRect()
      return box.left < right && box.right > right
    })
  })
  expect(index).toBeGreaterThan(0)
  const chip = row.getByRole("button").nth(index)
  const box = (await chip.boundingBox())!
  await page.mouse.click(box.x + 6, box.y + box.height / 2)
  await expect(chip).toHaveAttribute("aria-pressed", "true")
  const inset = () =>
    chip.evaluate((el) => {
      const a = el.getBoundingClientRect()
      const b = el.parentElement!.getBoundingClientRect()
      return Math.min(a.left - b.left, b.right - a.right)
    })
  await expect.poll(inset).toBeGreaterThanOrEqual(16)
})

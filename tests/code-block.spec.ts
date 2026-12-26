import { expect, test } from "@playwright/test"
import { openPanel } from "./open-panel"

// Code block (docs/mapping/code-block.md): số dòng aria-hidden, bo góc theo Figma, tô cú pháp, nút chép báo
// trạng thái, tab đổi mã, thu gọn có aria-expanded.

const PAGE = "/docs/components/code-block"

test("code block: horizontal, vertical, tô màu, chép", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const block = page.locator("[data-slot=code-block][data-variant=horizontal]").first()
  await expect(block.locator("[data-slot=code-block-line-numbers]")).toHaveAttribute("aria-hidden", "true")
  await expect(block.locator("[data-line]")).toHaveCount(8)
  expect(await block.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("12px")
  const vertical = page.locator("[data-slot=code-block][data-variant=vertical]").first()
  expect(await vertical.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("20px")

  // Từ khoá và chú thích khác màu chữ thường.
  const keyword = block.locator("pre span", { hasText: /^import$/ }).first()
  const comment = block.locator("pre span", { hasText: "// Tokens màu" }).last()
  await expect(keyword).toBeVisible()
  expect(await keyword.evaluate((el) => getComputedStyle(el).color)).not.toBe(
    await comment.evaluate((el) => getComputedStyle(el).color)
  )

  await block.getByRole("button", { name: "Copy code" }).click()
  await expect(block.getByRole("button", { name: "Copied" })).toBeVisible()
  await expect(block.getByRole("status")).toHaveText("Copied to clipboard")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('label: "Healing UI"')
})

test("code block: tab và thu gọn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const tabs = page.getByRole("tablist", { name: "Lệnh cài Code block" })
  await expect(tabs.getByRole("tab")).toHaveCount(4)
  await tabs.getByRole("tab", { name: "pnpm", exact: true }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(tabs.getByRole("tab", { name: "npm", exact: true })).toHaveAttribute("aria-selected", "true")
  await expect(openPanel(page.locator("[data-slot=code-block-tabs]"))).toContainText("npx shadcn@latest add @healing/code-block")

  const more = page.getByRole("button", { name: "Show more" })
  await expect(more).toHaveAttribute("aria-expanded", "false")
  const content = page.locator("[data-slot=code-block]:has(button[aria-expanded]) [data-slot=code-block-content]")
  expect((await content.boundingBox())!.height).toBe(320)
  await more.click()
  await expect(page.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true")
  expect((await content.boundingBox())!.height).toBeGreaterThan(400)
})

test("code block: số đo theo Figma (nút nổi góc, Show more đè che mờ)", async ({ page }) => {
  await page.goto("/review/code-block")
  await page.waitForLoadState("networkidle")
  const block = page.locator("#horizontal [data-slot=code-block]")
  const b = (await block.boundingBox())!
  const copy = (await block.getByRole("button", { name: "Copy code" }).boundingBox())!
  expect(Math.round(b.x + b.width - (copy.x + copy.width))).toBe(12)
  expect(Math.round(copy.y - b.y)).toBe(12)
  const nums = (await block.locator("[data-slot=code-block-line-numbers]").boundingBox())!
  const line = (await block.locator("[data-slot=code-block-line-content]").first().boundingBox())!
  expect(Math.round(line.x - (nums.x + nums.width))).toBe(20)
  expect(Math.round(line.y - b.y)).toBe(20)

  const v = page.locator("#vertical [data-slot=code-block]").first()
  const vb = (await v.boundingBox())!
  const more = (await v.getByRole("button", { name: "Show more" }).boundingBox())!
  expect(Math.round(vb.y + vb.height - (more.y + more.height))).toBe(32)
  expect(Math.round(vb.height)).toBe(512)
})

test("code block: thẻ mã trong khung có tab còn đủ viền và bóng", async ({ page }) => {
  await page.goto("/review/code-block")
  const card = page.locator("[data-slot=code-block-tabs] [data-slot=code-block-content]").first()
  // Khung cắt gần nhất phải rộng hơn thẻ ở cả bốn cạnh: viền và bóng nằm ngoài thẻ.
  const around = await card.evaluate((el) => {
    let up = el.parentElement!
    while (getComputedStyle(up).overflow === "visible") up = up.parentElement!
    const a = el.getBoundingClientRect()
    const b = up.getBoundingClientRect()
    return { slot: up.dataset.slot, room: [a.left - b.left, b.right - a.right, a.top - b.top, b.bottom - a.bottom].map(Math.round) }
  })
  expect(around.slot).toBe("code-block-tabs")
  expect(Math.min(...around.room)).toBeGreaterThanOrEqual(8)
})

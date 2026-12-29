import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

// Mẫu AI Elements có tương tác: kiểm hành vi của phần ghép (phần component đã có test riêng).

async function open(page: Page, slug: string) {
  await page.goto(`/docs/components/${slug}`)
  await ready(page)
  return page.locator('section[aria-labelledby="examples"]')
}

test("trang mẫu: lệnh cài là các component thành phần, mã khớp demo", async ({
  page,
}) => {
  await open(page, "terminal")
  const install = page.locator('section[aria-labelledby="installation"]')
  await expect(install).toContainText(
    "shadcn@latest add @healing/trace @healing/code-block"
  )
  const usage = page.locator('section[aria-labelledby="usage"]')
  await expect(usage).toContainText('from "@/components/ui/trace"')
  await expect(usage).not.toContainText("@/registry/")
})

test("chat: gửi câu hỏi, dừng câu trả lời", async ({ page }) => {
  const demo = await open(page, "chat")
  await demo.getByRole("textbox").fill("Can I switch later?")
  await page.keyboard.press("Enter")
  await expect(demo.getByText("Can I switch later?")).toBeVisible()
  await expect(demo.getByText(/^You can switch/)).toBeVisible()
  await demo.getByRole("button", { name: /stop/i }).click()
  await expect(demo.getByRole("button", { name: /stop/i })).toHaveCount(0)
})

test("checkpoint: khôi phục rồi hoàn tác, nút giữ focus", async ({ page }) => {
  const demo = await open(page, "checkpoint")
  const later = demo.getByText("Make the sidebar darker too.", { exact: true })
  await demo.getByRole("button", { name: "Restore" }).click()
  await expect(later).toHaveCount(0)
  await expect(demo.getByRole("status")).toHaveText(
    "Restored to this checkpoint"
  )
  const undo = demo.getByRole("button", { name: "Undo" })
  await expect(undo).toBeFocused()
  await undo.click()
  await expect(later).toBeVisible()
})

test("confirmation: thẻ có tên và mô tả, trả lời xong focus sang kết quả", async ({
  page,
}) => {
  const demo = await open(page, "confirmation")
  const card = demo.getByRole("group", { name: "Run rm -rf dist?" })
  await expect(card).toHaveAccessibleDescription(/deletes the build folder/)
  await card.getByRole("button", { name: "Deny" }).click()
  await expect(
    demo.getByText("Denied rm -rf dist", { exact: true })
  ).toBeVisible()
  await expect(demo.locator('[data-slot="trace"]')).toBeFocused()
})

test("context: tên nút có phần trăm, bấm mở chi tiết, Esc trả focus", async ({
  page,
}) => {
  const demo = await open(page, "context")
  const button = demo.getByRole("button", { name: "78% of context used" })
  await button.click()
  const popup = page.getByRole("dialog", { name: "Context" })
  await expect(popup).toContainText("99.5k of 128k")
  await expect(
    popup.getByRole("meter", { name: "Context used" })
  ).toHaveAttribute("aria-valuenow", "78")
  await page.keyboard.press("Escape")
  await expect(popup).toHaveCount(0)
  await expect(button).toBeFocused()
})

test("inline citation: liên kết có tên đủ nghĩa, focus thì xem trước", async ({
  page,
}) => {
  const demo = await open(page, "inline-citation")
  const link = demo.getByRole("link", { name: /Source 1: HTTP caching/ })
  await expect(link).toHaveAttribute("rel", "noreferrer")
  await link.focus()
  await expect(page.getByText(/^Reusing a stored response/)).toBeVisible()
})

test("model selector: chọn xong thì đóng, nút đổi tên", async ({ page }) => {
  const demo = await open(page, "model-selector")
  await demo.getByRole("button", { name: "Model: Healing Medium" }).click()
  await clickItem(page.getByRole("menuitemradio", { name: /Healing Large/ }))
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(
    demo.getByRole("button", { name: "Model: Healing Large" })
  ).toBeVisible()
})

test("queue: xong một việc thì chuyển nhóm", async ({ page }) => {
  const demo = await open(page, "queue")
  await expect(demo.getByRole("button", { name: "3 to do" })).toBeVisible()
  await demo.getByRole("button", { name: "Finish current task" }).click()
  await expect(demo.getByRole("button", { name: "2 to do" })).toBeVisible()
  await expect(demo.getByRole("button", { name: "2 completed" })).toBeVisible()
})

test("reasoning: tự mở khi nghĩ, tự thu khi xong; đã bấm thì giữ", async ({
  page,
}) => {
  const demo = await open(page, "reasoning")
  const again = demo.getByRole("button", { name: "Think again" })
  await again.click()
  const thinking = demo.getByRole("button", { name: "Thinking" })
  await expect(thinking).toHaveAttribute("aria-expanded", "true")
  const done = demo.getByRole("button", { name: "Thought for 4 seconds" })
  await expect(done).toHaveAttribute("aria-expanded", "false")

  await again.click()
  await thinking.click()
  await expect(thinking).toHaveAttribute("aria-expanded", "false")
  await thinking.click()
  await expect(done).toHaveAttribute("aria-expanded", "true")
})

test("test results: mỗi test đọc được trạng thái bằng chữ", async ({
  page,
}) => {
  const demo = await open(page, "test-results")
  await expect(
    demo.getByRole("button", { name: /Failed: applies a coupon twice/ })
  ).toBeVisible()
  await expect(demo.getByText(/^Passed:/)).toHaveCount(2)
  await expect(demo.getByText(/^Skipped:/)).toHaveCount(1)
})

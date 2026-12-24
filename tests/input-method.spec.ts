import { expect, test, type Locator } from "@playwright/test"

// Gõ tiếng Nhật, tiếng Trung: Enter lần đầu là chốt chữ của bộ gõ, chưa phải gửi, lưu, thêm.
// Safari báo phím đó bằng keyCode 229 (isComposing đã là false), nên phải xem cả hai.

const commit = (field: Locator) =>
  field.evaluate((el) => {
    el.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Enter",
        keyCode: 229,
        bubbles: true,
        cancelable: true,
      })
    )
  })

test("prompt input: Enter của bộ gõ chưa gửi", async ({ page }) => {
  await page.goto("/docs/components/prompt-input")
  await page.waitForLoadState("networkidle")
  const chat = page.locator("section[aria-labelledby=chat]")
  const box = chat.getByRole("textbox", { name: "Message" })
  await box.fill("こんにちは")
  await commit(box)
  await expect(box).toHaveValue("こんにちは")
  await box.press("Enter")
  await expect(box).toHaveValue("")
  await expect(
    chat.getByRole("list", { name: "Tin đã gửi" }).getByRole("listitem")
  ).toHaveText(["こんにちは"])
})

test("tag input: Enter của bộ gõ chưa thêm thẻ", async ({ page }) => {
  await page.goto("/docs/components/tag-input")
  await page.waitForLoadState("networkidle")
  const input = page.getByRole("textbox", { name: "Nhãn", exact: true })
  const tags = page
    .locator("[data-slot=field]")
    .first()
    .locator("[data-slot=tag]")
  await expect(tags).toHaveCount(3)
  await input.fill("東京")
  await commit(input)
  await expect(input).toHaveValue("東京")
  await expect(tags).toHaveCount(3)
  await input.press("Enter")
  await expect(tags).toHaveCount(4)
})

test("editable heading: Enter của bộ gõ chưa lưu", async ({ page }) => {
  await page.goto("/docs/components/editable-heading")
  await page.waitForLoadState("networkidle")
  const title = page.getByRole("textbox", { name: "Tên task" })
  await title.click()
  await title.fill("企画書")
  await commit(title)
  await expect(title).toBeFocused()
  await title.press("Enter")
  await expect(title).not.toBeFocused()
  await expect(page.getByTestId("title-note")).toHaveText("Đã lưu: 企画書")
})

test("chat-01: Enter của bộ gõ chưa gửi tin", async ({ page }) => {
  await page.goto("/view/chat-01")
  await page.waitForLoadState("networkidle")
  const box = page.getByRole("textbox", { name: /^Message / })
  await box.fill("了解です")
  await commit(box)
  await expect(box).toHaveValue("了解です")
  await box.press("Enter")
  await expect(box).toHaveValue("")
  await expect(page.getByText("了解です").first()).toBeVisible()
})

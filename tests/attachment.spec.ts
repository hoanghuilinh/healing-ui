import { expect, test } from "@playwright/test"

// Attachment (docs/mapping/attachment.md): đo theo Figma Prompt attachment; danh sách có tên; nút gỡ có tên tệp.

const PAGE = "/docs/components/attachment"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("attachment: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const list = section(page, "type").getByRole("list", { name: "Tệp mẫu" })
  const file = list.locator("[data-type=file]").first()
  expect(Math.round((await file.boundingBox())!.height)).toBe(56)
  await expect(file).toHaveCSS("border-radius", "12px")
  await expect(file).toHaveCSS("padding-left", "8px")
  await expect(file.locator("[data-slot=attachment-name]")).toHaveCSS("font-size", "14px")
  const img = list.locator("[data-type=image]")
  const box = (await img.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([56, 56])
  const rm = (await img.getByRole("button").boundingBox())!
  expect([Math.round(rm.x - box.x), Math.round(rm.y - box.y), Math.round(rm.width)]).toEqual([32, 4, 20])
})

test("attachment: gỡ tệp, focus về ô nhập", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const prompt = section(page, "prompt")
  await expect(prompt.getByRole("list", { name: "Attachments" }).getByRole("listitem")).toHaveCount(3)
  await expect(prompt.getByRole("img", { name: "Ảnh chụp màn hình trang chủ" })).toBeVisible()
  await prompt.getByRole("button", { name: "Remove Bao-cao-quy-4-2026.pdf" }).click()
  await expect(prompt.getByRole("listitem")).toHaveCount(2)
  await expect(prompt.locator("textarea")).toBeFocused()
  // Tệp đã gửi không có nút gỡ.
  await expect(section(page, "type").getByRole("list", { name: "Tệp đã gửi" }).getByRole("button")).toHaveCount(0)
})

test("attachment: icon theo đuôi tệp; tệp đã gửi có href thì cả thẻ là liên kết", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sample = section(page, "type").getByRole("list", { name: "Tệp mẫu" })
  await expect(sample.locator("[data-slot=file-type-icon]")).toContainText("PDF")
  const sent = section(page, "type").getByRole("list", { name: "Tệp đã gửi" })
  await expect(sent.getByRole("link", { name: "Ảnh sản phẩm" })).toHaveAttribute("rel", "noreferrer")
  // Bấm vào icon (ngoài chữ) vẫn mở tệp.
  const icon = sent.locator("[data-slot=attachment-icon]")
  await icon.scrollIntoViewIfNeeded()
  const box = (await icon.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page).toHaveURL(/#Hop-dong\.docx$/)
})

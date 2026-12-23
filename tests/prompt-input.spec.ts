import { expect, test } from "@playwright/test"

test("Prompt input: số đo Figma, Enter gửi, Dừng, nghe", async ({ page }) => {
  await page.goto("/docs/components/prompt-input")
  await page.waitForLoadState("networkidle")
  const chat = page.locator("section[aria-labelledby=chat]")
  const field = chat.locator("[data-slot=prompt-input-field]")
  expect((await field.boundingBox())!.height).toBe(116)
  const box = chat.getByRole("textbox", { name: "Message" })
  const send = chat.getByRole("button", { name: "Send message" })
  await expect(send).toBeDisabled()
  await box.fill("Xin chào")
  await box.press("Shift+Enter")
  await box.pressSequentially("dòng hai")
  await box.press("Enter")
  await expect(chat.getByRole("list", { name: "Tin đã gửi" }).getByRole("listitem")).toHaveText(["Xin chào\ndòng hai"])
  await expect(box).toHaveValue("")
  await chat.getByRole("button", { name: "Stop generating" }).click()
  await expect(chat.getByRole("button", { name: "Send message" })).toBeVisible()
  await chat.getByRole("button", { name: "Voice input" }).click()
  await expect(box).toHaveAttribute("placeholder", "Listening…")
  await expect(chat.getByRole("button", { name: "Stop voice input" })).toBeVisible()

  const layout = page.locator("section[aria-labelledby=layout] [data-slot=prompt-input-field]")
  expect((await layout.nth(0).boundingBox())!.height).toBe(56)
  expect((await layout.nth(1).boundingBox())!.height).toBe(64)
  expect((await layout.nth(2).boundingBox())!.height).toBe(136)
})

test("Prompt input: đang trả lời mà gõ tiếp thì nút Dừng chỉ dừng, chữ còn trong ô", async ({ page }) => {
  await page.goto("/docs/components/prompt-input")
  await page.waitForLoadState("networkidle")
  const chat = page.locator("section[aria-labelledby=chat]")
  const box = chat.getByRole("textbox", { name: "Message" })
  await box.fill("Câu đầu")
  await box.press("Enter")
  await box.fill("Đang gõ dở")
  await chat.getByRole("button", { name: "Stop generating" }).click()
  await expect(chat.getByRole("button", { name: "Send message" })).toBeVisible()
  await expect(box).toHaveValue("Đang gõ dở")
  await expect(chat.getByRole("list", { name: "Tin đã gửi" }).getByRole("listitem")).toHaveText(["Câu đầu"])
})

test("Prompt input inline: gõ nhiều dòng thì khung cao dần, nút nằm ở đáy", async ({ page }) => {
  await page.goto("/docs/components/prompt-input")
  await page.waitForLoadState("networkidle")
  const field = page.locator("section[aria-labelledby=layout] [data-slot=prompt-input-field]").first()
  await field.getByRole("textbox").fill("một\nhai\nba")
  // Ba dòng 24, đệm chữ 6, đệm khung 10.
  await expect.poll(async () => (await field.boundingBox())!.height).toBe(104)
  const box = (await field.boundingBox())!
  const send = (await field.getByRole("button", { name: "Send message" }).boundingBox())!
  expect(box.y + box.height - send.y - send.height).toBe(10)
  await expect(field).toHaveCSS("border-radius", "32px")
})

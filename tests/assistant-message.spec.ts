import { expect, test } from "@playwright/test"

import { hydrated } from "./hydrated"

test("Assistant message: bong bóng, hành động, chuyển phiên bản", async ({ page }) => {
  await page.goto("/docs/components/assistant-message")
  await page.waitForLoadState("networkidle")
  const conv = page.locator("section[aria-labelledby=conversation]").getByRole("log")
  const user = conv.getByRole("article", { name: "You said" })
  const bubble = user.locator("[data-slot=assistant-message-body]")
  expect(await bubble.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("24px")
  expect((await bubble.boundingBox())!.height).toBe(48)
  const answer = conv.getByRole("article", { name: "Assistant said" })
  const good = answer.getByRole("button", { name: "Good response" })
  // Hai loại nút trong một hàng, icon cùng cỡ.
  const icons = answer.getByRole("toolbar").locator("button svg")
  expect(new Set(await icons.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width)))).toEqual(new Set([20]))
  await good.click()
  await expect(good).toHaveAttribute("aria-pressed", "true")
  await answer.getByRole("button", { name: "Regenerate" }).click()
  await expect(conv.getByRole("article", { name: "Assistant said" })).toHaveAttribute("aria-busy", "true")
  const branch = conv.getByRole("group", { name: "Response versions" })
  await expect(branch).toContainText("2/2")
  await expect(branch.getByRole("button", { name: "Next response" })).toBeDisabled()
  await branch.getByRole("button", { name: "Previous response" }).click()
  await expect(branch).toContainText("1/2")

  const states = page.locator("section[aria-labelledby=states]")
  await expect(states.getByRole("alert")).toHaveCount(2)
  await expect(states.getByRole("button", { name: "Retry" })).toHaveCount(2)
})

test("Assistant message: chữ đang chạy thì aria-busy, xong thì thôi", async ({ page }) => {
  await page.goto("/docs/components/chat")
  await hydrated(page)
  const chat = page.getByRole("log").first()
  await chat.scrollIntoViewIfNeeded()
  await page.getByRole("textbox", { name: "Message" }).first().fill("And later?")
  await page.keyboard.press("Enter")
  const answer = chat.getByRole("article", { name: "Assistant said" }).last()
  await expect(answer.getByText("You can switch")).toBeVisible()
  await expect(answer).toHaveAttribute("aria-busy", "true")
  await expect(answer.getByText("you only pay the difference.")).toBeVisible()
  await expect(answer).not.toHaveAttribute("aria-busy", "true")
})

import { expect, test } from "@playwright/test"

// Message scroller: mở ở cuối, nút về cuối hiện khi cuộn lên, neo tin mới gần đỉnh, stream không kéo người đọc.

const URL = "/docs/components/message-scroller"

test("message scroller: mở ở cuối, nút về cuối, scrollToItem", async ({
  page,
}) => {
  await page.goto(URL)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  const atEnd = () =>
    vp.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight <= 2)
  await expect.poll(atEnd).toBe(true)
  const jump = page.getByRole("button", { name: "Scroll to end" })
  await expect(jump).toHaveCount(0)

  await page.getByRole("button", { name: "Jump to first message" }).click()
  await expect.poll(() => vp.evaluate((el) => el.scrollTop)).toBeLessThan(200)
  await expect(jump).toBeVisible()
  await jump.click()
  await expect.poll(atEnd).toBe(true)
})

test("message scroller: tin mới neo gần đỉnh, câu trả lời stream", async ({
  page,
}) => {
  await page.goto(URL)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  await expect(page.getByRole("log")).toBeVisible()
  await page.getByRole("button", { name: "Send a message" }).click()
  const anchor = vp.locator('[data-message-id="m9"]')
  // Tin vừa gửi nằm gần đỉnh: cách đỉnh khung khoảng 64 px (peek).
  await expect
    .poll(async () => {
      const [a, v] = await Promise.all([anchor.boundingBox(), vp.boundingBox()])
      return Math.round(a!.y - v!.y)
    })
    .toBeLessThan(80)
  await expect(
    page.getByRole("button", { name: "Send a message" })
  ).toBeEnabled({ timeout: 10000 })
  await expect(vp.locator('[data-message-id="m10"]')).toContainText(
    "receive focus."
  )
})

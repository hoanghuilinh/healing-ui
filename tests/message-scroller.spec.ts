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

test("message scroller: gửi liên tiếp thì tin nào cũng neo đúng chỗ, đứng yên khi câu trả lời dài ra, nút về cuối không nháy", async ({
  page,
}) => {
  await page.goto(URL)
  await page.waitForLoadState("networkidle")
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  const send = page.getByRole("button", { name: "Send a message" })
  // Ghi lại nút về cuối có lúc nào bật lên không.
  await vp.evaluate((el) => {
    const button = el.parentElement!.querySelector(
      "[data-slot=message-scroller-button]"
    )!
    const seen = ((window as unknown as { seen: string[] }).seen = [
      button.getAttribute("data-active")!,
    ])
    new MutationObserver(() =>
      seen.push(button.getAttribute("data-active")!)
    ).observe(button, { attributeFilter: ["data-active"] })
  })
  // Vị trí tin vừa gửi so với đỉnh khung, ghi từng khung hình: tới nơi rồi thì câu trả lời dài ra cũng không xê dịch.
  const drift = (id: string) =>
    vp.evaluate(async (el, id) => {
      const row = el.querySelector(`[data-message-id="${id}"]`)!
      const seen = new Set<number>()
      const start = performance.now()
      while (performance.now() - start < 1500) {
        await new Promise(requestAnimationFrame)
        seen.add(
          Math.round(
            row.getBoundingClientRect().top - el.getBoundingClientRect().top
          )
        )
      }
      return [...seen]
    }, id)
  for (const id of ["m9", "m11", "m13"]) {
    await send.click()
    const anchor = vp.locator(`[data-message-id="${id}"]`)
    await expect
      .poll(async () => {
        const [a, v] = await Promise.all([
          anchor.boundingBox(),
          vp.boundingBox(),
        ])
        return Math.round(a!.y - v!.y)
      })
      .toBe(64)
    expect(await drift(id)).toEqual([64])
    await expect(send).toBeEnabled({ timeout: 10000 })
  }
  expect(
    await page.evaluate(() => (window as unknown as { seen: string[] }).seen)
  ).toEqual(["false"])
})

test("message scroller: tắt chuyển động thì cuộn nhảy thẳng", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(URL)
  await page.waitForLoadState("networkidle")
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  await vp.scrollIntoViewIfNeeded()
  const top = await vp.evaluate(async (el) => {
    const button = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "Jump to first message"
    )!
    button.click()
    // Vài khung hình đủ để tới nơi khi nhảy thẳng, chưa đủ khi cuộn êm.
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
    return el.scrollTop
  })
  expect(top).toBe(0)
})

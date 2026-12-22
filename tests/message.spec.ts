import { expect, test } from "@playwright/test"

test("Message: số đo Figma, góc vuông phía người gửi, trạng thái, thao tác khi focus", async ({ page }) => {
  await page.goto("/docs/components/message")
  await page.waitForLoadState("networkidle")
  const log = page.getByRole("log", { name: "Kênh thiết kế" })
  const received = log.getByRole("article").first()
  const geo = await received.evaluate((el) => {
    const q = (s: string) => el.querySelector(s) as HTMLElement
    const av = q("[data-slot=message-avatar]").getBoundingClientRect()
    const body = q("[data-slot=message-body]")
    const cs = getComputedStyle(body)
    return {
      av: av.width,
      gap: Math.round(q("[data-slot=message-content]").getBoundingClientRect().left - av.right),
      header: q("[data-slot=message-header]").getBoundingClientRect().height,
      pad: [cs.paddingTop, cs.paddingLeft],
      radius: [cs.borderTopLeftRadius, cs.borderTopRightRadius],
    }
  })
  expect(geo).toEqual({ av: 32, gap: 12, header: 20, pad: ["8px", "12px"], radius: ["0px", "8px"] })

  const sent = log.getByRole("article", { name: "Bạn" })
  expect(await sent.locator("[data-slot=message-body]").evaluate((el) => getComputedStyle(el).borderTopRightRadius)).toBe("0px")
  await expect(sent.getByRole("img", { name: "Đã xem" })).toBeVisible()
  await expect(sent.locator("blockquote")).toContainText("Màn hình thanh toán")
  // Khung trích nền ngược với khung tin: tin gửi (bg-primary) thì trích bg-secondary.
  const bgs = await sent.evaluate((el) => [
    getComputedStyle(el.querySelector("[data-slot=message-body]")!).backgroundColor,
    getComputedStyle(el.querySelector("blockquote")!).backgroundColor,
  ])
  expect(bgs[0]).not.toBe(bgs[1])
  await expect(sent.locator("[data-slot=message-actions]")).toHaveAttribute("data-theme", "dark")

  // Cụm thao tác ẩn, hiện khi focus vào trong tin (bàn phím), cao 32.
  const anchor = sent.locator("[data-slot=message-actions-anchor]")
  await expect(anchor).toHaveCSS("opacity", "0")
  await sent.getByRole("button", { name: "Trả lời" }).focus()
  await expect(anchor).toHaveCSS("opacity", "1")
  expect(await anchor.locator("[data-slot=message-actions]").evaluate((el) => el.getBoundingClientRect().height)).toBe(32)

  await expect(log.getByRole("status", { name: "Đang soạn tin" })).toBeVisible()
})

test("Message: kiểu khung theo type (file, audio, image, link)", async ({ page }) => {
  await page.goto("/docs/components/message")
  await page.waitForLoadState("networkidle")
  const body = (type: string) => page.locator(`[data-slot=message][data-type=${type}] [data-slot=message-body]`).first()
  const style = (type: string) =>
    body(type).evaluate((el) => {
      const cs = getComputedStyle(el)
      return { pad: cs.paddingTop, bg: cs.backgroundColor }
    })
  const file = await style("file")
  const msg = await page.locator("[data-slot=message]:not([data-sent]) [data-slot=message-body]").first().evaluate((el) => getComputedStyle(el).backgroundColor)
  // file: đệm 12, nền bg-primary dù là tin nhận (khác nền bg-secondary của tin chữ).
  expect(file.pad).toBe("12px")
  expect(file.bg).not.toBe(msg)
  expect((await style("image")).pad).toBe("0px")
  expect((await style("link-minimal")).pad).toBe("12px")
  expect(await page.locator("[data-slot=message-file] > span").first().evaluate((el) => el.getBoundingClientRect().width)).toBe(40)

  const play = page.getByRole("button", { name: "Phát tin thoại" })
  expect(await play.evaluate((el) => el.getBoundingClientRect().width)).toBe(32)
  await play.click()
  await expect(play).toHaveAttribute("aria-pressed", "true")
  const ratio = await page.locator("[data-slot=message-image] > div").evaluate((el) => el.getBoundingClientRect().width / el.getBoundingClientRect().height)
  expect(ratio).toBeCloseTo(4 / 3, 2)
})

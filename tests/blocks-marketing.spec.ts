import { expect, test, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"

// Block marketing có hành vi riêng. Promo banner: Figma 1130:89371.

// Giờ người xem cố định để đồng hồ đếm tới nửa đêm cho ra đúng số.
test.use({ timezoneId: "Asia/Ho_Chi_Minh" })

const banners = (page: Page) => page.locator("[data-slot=promo-banner]")
const closeButton = (page: Page, name: string) =>
  page
    .getByRole("region", { name, exact: true })
    .getByRole("button", { name: "Close notification" })

/** Rộng x cao của từng khối quảng bá, theo thứ tự trên trang. */
const sizes = (page: Page) =>
  banners(page).evaluateAll((els) =>
    els.map((el) => {
      const box = el.getBoundingClientRect()
      return `${Math.round(box.width)}x${Math.round(box.height)}`
    })
  )

test("block promo-banner: cỡ như Figma ở máy tính và điện thoại, nút đóng không đè chữ", async ({
  page,
}) => {
  const desktop = {
    "promo-banner-01": 64,
    "promo-banner-02": 64,
    "promo-banner-03": 48,
    "promo-banner-04": 48,
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const [name, height] of Object.entries(desktop)) {
    await page.goto(`/view/${name}`)
    await expect
      .poll(() => sizes(page), name)
      .toEqual([
        `1440x${height}`,
        `1216x${height}`,
        `1440x${height}`,
        `1216x${height}`,
      ])
  }
  // Hai nút thì thêm một hàng 36 và khoảng cách 12; mô tả của khối đếm ngược vừa một dòng ở dải tràn ngang.
  const mobile = {
    "promo-banner-01": [194, 194, 194, 194],
    "promo-banner-02": [194, 242, 194, 194],
    "promo-banner-03": [94, 94, 94, 94],
    "promo-banner-04": [110, 130, 110, 130],
  }
  await page.setViewportSize({ width: 393, height: 900 })
  for (const [name, heights] of Object.entries(mobile)) {
    await page.goto(`/view/${name}`)
    await expect
      .poll(() => sizes(page), name)
      .toEqual(heights.map((h, i) => `${i % 2 ? 361 : 393}x${h}`))
    const covered = await banners(page).evaluateAll((els) =>
      els.map((el) => {
        const close = el.querySelector("[data-slot=close-button]")!
        const box = close.getBoundingClientRect()
        return [...el.querySelectorAll("p")].some((p) => {
          const range = document.createRange()
          range.selectNodeContents(p)
          return [...range.getClientRects()].some(
            (r) => r.right > box.left && r.top < box.bottom - 8
          )
        })
      })
    )
    expect(covered, name).not.toContain(true)
  }
})

test("block promo-banner: đóng bằng bàn phím thì đi tiếp từ phần ngay sau", async ({
  page,
}) => {
  await page.goto("/view/promo-banner-03")
  await page.waitForLoadState("networkidle")
  const title = "We’ve just announced our Series A!"
  await closeButton(page, title).focus()
  await page.keyboard.press("Enter")
  await expect(banners(page)).toHaveCount(3)
  // Focus không rơi về body.
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("DIV")
  await page.keyboard.press("Tab")
  await expect(closeButton(page, "Series A, floating")).toBeFocused()
  // Khối cuối trang: không còn phần nào phía sau, đóng vẫn chạy.
  await closeButton(page, "Series A, brand, floating").click()
  await expect(banners(page)).toHaveCount(2)
})

test("block promo-banner-01: email sai thì chưa gửi, gửi xong lời xác nhận được đọc", async ({
  page,
}) => {
  await page.goto("/view/promo-banner-01")
  await hydrated(page)
  const banner = page.getByRole("region", { name: "Series A, floating" })
  const email = banner.getByRole("textbox", { name: "Email" })
  await email.fill("linh")
  await email.press("Enter")
  await expect(email).toBeVisible()
  await email.fill("linh@example.com")
  await email.press("Enter")
  await expect(
    banner.getByText("Thanks for subscribing. Check your inbox to confirm.")
  ).toBeFocused()
  await expect(email).toHaveCount(0)
})

test("block promo-banner-02: Decline và Allow đều đóng khối hỏi cookie", async ({
  page,
}) => {
  const cookies = page.getByRole("region", { name: "We use cookies" })
  for (const choice of ["Decline", "Allow"]) {
    await page.goto("/view/promo-banner-02")
    await page.waitForLoadState("networkidle")
    await cookies.getByRole("button", { name: choice }).click()
    await expect(cookies).toHaveCount(0)
  }
})

test("block promo-banner-04: đếm từng giây, chỉ đọc các mốc lớn, hết giờ thì báo", async ({
  page,
}) => {
  await page.clock.install({ time: "2026-12-23T15:43:00+07:00" })
  await page.goto("/view/promo-banner-04")
  const banner = page.getByRole("region", { name: "Winter sale, floating" })
  const timer = banner.getByRole("timer")
  const status = banner.getByRole("status")
  const digits = () =>
    timer.evaluate((el) =>
      [...el.children].map((unit) => unit.firstElementChild?.textContent)
    )
  await expect.poll(async () => (await digits())[0]).toBe("8")

  await page.clock.pauseAt("2026-12-23T15:43:36+07:00")
  await expect.poll(digits).toEqual(["8", "16", "24"])
  await page.clock.runFor(1000)
  await expect.poll(digits).toEqual(["8", "16", "23"])
  await expect(timer).toMatchAriaSnapshot(
    `- timer: 8 hours 16 minutes 23 seconds`
  )
  await expect(status).toHaveText("")

  await page.clock.pauseAt("2026-12-23T23:00:00+07:00")
  await expect(status).toHaveText("1 hour left")
  await expect.poll(digits).toEqual(["1", "0", "0"])
  await page.clock.runFor(5000)
  await expect(status).toHaveText("")

  await page.clock.pauseAt("2026-12-23T23:59:59+07:00")
  await expect.poll(digits).toEqual(["0", "0", "1"])
  await page.clock.runFor(1000)
  await expect(status).toHaveText("This offer has ended.")
  await expect(status).toBeInViewport()
  await expect(timer).toHaveCount(0)
})

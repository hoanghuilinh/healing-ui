import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"

// toast.loading, toast.promise (docs/mapping/toast.md): một toast đi theo một việc, thay nội dung tại chỗ.

const toasts = (page: Page) =>
  page
    .getByRole("region", { name: /Notifications/ })
    .locator("[data-slot=toast]")
const press = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click()
/** Bấm nút đúng lúc toast vừa bắt đầu mờ dần: còn 200 ms nữa nó mới rời khỏi trang. */
const pressWhileLeaving = (page: Page, name: string) =>
  page.evaluate((name) => {
    const button = [...document.querySelectorAll("button")].find(
      (el) => el.textContent === name
    )!
    new MutationObserver((_, observer) => {
      if (!document.querySelector("[data-sonner-toast][data-removed=true]"))
        return
      observer.disconnect()
      button.click()
    }).observe(document.body, {
      subtree: true,
      attributeFilter: ["data-removed"],
    })
  }, name)

/**
 * Chỉ còn một toast và nó mang chữ này. Toast cũ mờ dần trong lúc toast mới hiện ra: đợi toast mới đã rồi mới đếm,
 * đếm ngay thì có lúc đếm trúng toast cũ còn đứng một mình.
 */
const only = async (toast: Locator, text: string) => {
  await expect(toast.filter({ hasText: text })).toHaveCount(1)
  await expect(toast).toHaveCount(1)
  await expect(toast).toHaveText(text)
}

test.beforeEach(async ({ page }) => {
  await page.clock.install()
  await page.goto("/review/toast-promise")
  await hydrated(page)
})

test("đang chạy: vòng quay đúng cỡ của icon, không tự ẩn; xong thì đổi ngay trong toast đó rồi mới đếm giờ", async ({
  page,
}) => {
  await press(page, "Save")
  const toast = toasts(page)
  await expect(toast).toHaveText("Saving…")
  await expect(toast).toHaveAttribute("data-loading", "")
  await expect(toast.locator("[data-slot=spinner-graphic]")).toHaveCSS(
    "width",
    "20px"
  )
  await page.clock.fastForward(60_000)
  await expect(toast).toHaveText("Saving…")

  const before = await toast.elementHandle()
  await press(page, "Finish")
  await expect(toast).toHaveText("Saved 3")
  await expect(toast).toHaveAttribute("data-intent", "success")
  await expect(toast).not.toHaveAttribute("data-loading")
  await expect(toast.locator("[data-slot=spinner-graphic]")).toHaveCount(0)
  expect(
    await toast.evaluate((el, old) => el === old, before),
    "vẫn là toast đó"
  ).toBe(true)

  await page.clock.fastForward(4000)
  await expect(toast).toHaveCount(1)
  await page.clock.fastForward(1500)
  await expect(toast).toHaveCount(0)
})

test("hỏng: toast báo lỗi đọc ngay, còn đó tới khi thử lại", async ({
  page,
}) => {
  await press(page, "Save")
  await press(page, "Fail")
  const toast = toasts(page)
  await expect(toast).toContainText("Not saved: offline")
  await expect(toast).toHaveRole("alert")
  await page.clock.fastForward(60_000)
  await expect(toast).toHaveCount(1)

  await toast.getByRole("button", { name: "Retry" }).click()
  await only(toast, "Saving…")
  await press(page, "Finish")
  await expect(toast).toHaveText("Saved 3")
})

test("đóng lúc đang chạy thì kết quả vẫn hiện, bằng toast mới", async ({
  page,
}) => {
  for (const name of ["Save", "Save with one id"]) {
    await press(page, name)
    const toast = toasts(page)
    await toast.getByRole("button", { name: "Close notification" }).click()
    // Xong ngay trong lúc toast cũ còn đang mờ dần.
    await press(page, "Fail")
    await only(toast, "Not saved: offlineRetry")
    await page.clock.fastForward(1000)
    await expect(toast).toHaveCount(1)
    await toast.getByRole("button", { name: "Close notification" }).click()
    await expect(toast).toHaveCount(0)
  }
})

test("id tự đặt dùng lại được ngay khi toast cũ đang đóng, đóng bằng cách nào cũng vậy", async ({
  page,
}) => {
  const toast = toasts(page)
  // Toast cũ và toast mới có lúc mang cùng chữ, mà toast mới hiện ra chậm một khung hình: đánh dấu toast cũ để đợi
  // được đúng lúc toast mới tới và đúng lúc toast cũ rời trang.
  const old = page.locator("[data-old]")
  const fresh = toast.and(page.locator(":not([data-old])"))
  const markOld = () => toast.evaluate((el) => el.setAttribute("data-old", ""))
  const closing: Record<string, () => Promise<void>> = {
    "nút X": () =>
      toast.getByRole("button", { name: "Close notification" }).click(),
    "hết giờ": () => page.clock.fastForward(5000),
    vuốt: async () => {
      // Từ chỗ trống bên phải chữ: kéo chuột trên chữ là bôi đen, sonner không coi là vuốt.
      const box = (await toast.boundingBox())!
      const [x, y] = [box.x + 160, box.y + 12]
      await page.mouse.move(x, y)
      await page.mouse.down()
      // sonner chỉ dời toast từ lúc React vẽ xong hướng vuốt: nhích dần tới khi toast đi theo tay rồi mới vuốt hẳn.
      const frame = page.locator("[data-sonner-toast]")
      let by = 0
      await expect(async () => {
        await page.mouse.move(x + ++by * 4, y)
        await expect(frame).toHaveAttribute("data-swiped", "true", {
          timeout: 50,
        })
      }).toPass({ intervals: [20] })
      await page.mouse.move(x + 200, y, { steps: 4 })
      await page.mouse.up()
    },
    "toast.dismiss(id)": () => press(page, "Dismiss that id"),
    "toast.dismiss()": () => press(page, "Dismiss all"),
  }
  const startsAgain = async (way: string) => {
    await expect(fresh, way).toHaveText("Saving…")
    await expect(old, `${way}: toast cũ rời trang`).toHaveCount(0)
    await page.clock.fastForward(1000)
    await expect(toast, `${way}: toast mới còn đó`).toHaveCount(1)
    await expect(toast, way).toHaveText("Saving…")
  }

  await press(page, "Save with one id")
  for (const [way, close] of Object.entries(closing)) {
    await press(page, "Finish")
    await expect(toast).toHaveText("Saved 3")
    await markOld()
    await page.mouse.move(0, 0)
    await pressWhileLeaving(page, "Save with one id")
    await close()
    await startsAgain(way)
  }
  // Sớm hơn nữa: ngay khung hình kế, toast cũ chưa kịp mờ.
  for (const way of ["Dismiss that id", "Dismiss all"]) {
    await markOld()
    await press(page, `${way}, save again`)
    await startsAgain(`${way}, khung hình kế`)
  }
  await markOld()
  await page.evaluate(() => {
    const again = [...document.querySelectorAll("button")].find(
      (el) => el.textContent === "Save with one id"
    )!
    document
      .querySelector<HTMLElement>(
        "[data-sonner-toast] [data-slot=close-button]"
      )!
      .click()
    requestAnimationFrame(() => again.click())
  })
  await startsAgain("nút X, khung hình kế")
})

test("không có chữ lúc xong: toast chỉ đóng lại; hỏng thì vẫn báo", async ({
  page,
}) => {
  const toast = toasts(page)
  await press(page, "Save quietly")
  await expect(toast).toHaveCount(1)
  await press(page, "Finish")
  await expect(toast).toHaveCount(0)

  await press(page, "Save quietly")
  await press(page, "Fail")
  await expect(toast).toContainText("Not saved: offline")
})

test("mỗi trạng thái có phần riêng: mô tả, intent; kiểu và cỡ dùng chung", async ({
  page,
}) => {
  const toast = toasts(page)
  await press(page, "Save large")
  // Đang chạy thì không tính giờ, dù nơi dùng có đặt duration.
  await page.clock.fastForward(60_000)
  await expect(toast).toHaveText("Saving…About ten seconds left.")
  await press(page, "Finish")
  await expect(toast).toHaveText("SavedEveryone can see it now.")
  await expect(toast).toHaveAttribute("data-variant", "stroke")
  await expect(toast).toHaveAttribute("data-size", "lg")
  // duration của nơi dùng tính từ lúc xong.
  await page.clock.fastForward(8000)
  await expect(toast).toHaveCount(1)
  await page.clock.fastForward(1500)
  await expect(toast).toHaveCount(0)

  await press(page, "Save some")
  await press(page, "Finish")
  await expect(toast).toHaveAttribute("data-intent", "warning")
})

test("tiêu đề là phần tử React, không chỉ là chuỗi", async ({ page }) => {
  const title = toasts(page).locator("[data-slot=toast-title] b")
  await press(page, "Save with elements")
  await expect(title).toHaveText("Saving…")
  await press(page, "Finish")
  await expect(title).toHaveText("Saved")
})

test("việc hỏng ngay từ đầu, hay máy chủ trả 500: đều là hỏng", async ({
  page,
}) => {
  const toast = toasts(page)
  await press(page, "Throw at once")
  await expect(toast).toHaveText("Can't read: no file")
  await expect(toast).toHaveRole("alert")
  await toast.getByRole("button", { name: "Close notification" }).click()
  await expect(toast).toHaveCount(0)

  await press(page, "Server error")
  await expect(toast).toHaveText("Server said 500")
  await expect(toast).toHaveRole("alert")
})

test("await được giá trị, lỗi vẫn tới nơi await; không await thì không có lỗi thả rơi", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  const output = page.locator("output")
  await press(page, "Save and wait")
  await press(page, "Finish")
  await expect(output).toHaveText("value 3")
  await press(page, "Save and wait")
  await press(page, "Fail")
  await expect(output).toHaveText("caught offline")

  await press(page, "Save")
  await press(page, "Fail")
  await press(page, "Throw at once")
  await expect(toasts(page).first()).toHaveText("Can't read: no file")
  expect(errors).toEqual([])
})

test("id mà toast.loading trả về dùng được để đổi nội dung, đóng", async ({
  page,
}) => {
  const toast = toasts(page)
  await press(page, "Plain toast")
  await press(page, "Start by hand")
  await expect(toast).toHaveCount(2)
  await press(page, "End by hand")
  await expect(toast.first()).toHaveText("Uploaded")
  await expect(toast).toHaveCount(2)
  await expect(toast.last()).toHaveText("Copied")

  await page.clock.fastForward(6000)
  await expect(toast).toHaveCount(0)
  await press(page, "Start by hand")
  await expect(toast).toHaveText("Uploading…")
  // Hết giờ thì mờ dần thêm 200 ms: đi quá lúc đó rồi mới nhìn.
  await page.clock.fastForward(60_000)
  await page.clock.fastForward(1000)
  await expect(toast, "đang chạy thì không tự ẩn").toHaveCount(1)
})

test("onDismiss, onAutoClose nhận đúng id mà toast() đã trả về", async ({
  page,
}) => {
  const toast = toasts(page)
  const output = page.locator("output")
  await press(page, "Plain toast")
  await toast.getByRole("button", { name: "Close notification" }).click()
  await expect(output).toHaveText("closed true")
  await expect(toast).toHaveCount(0)
  await press(page, "Plain toast")
  await expect(toast).toHaveCount(1)
  await page.clock.fastForward(5500)
  await expect(output).toHaveText("hidden true")
})

test("ví dụ trong docs: mất mạng thì thử lại, xong thì mở tệp", async ({
  page,
}) => {
  await page.goto("/docs/components/toast")
  await hydrated(page)
  const toast = toasts(page)
  await press(page, "Xuất khi mất mạng")
  await expect(toast).toHaveText("Đang xuất báo cáo…")
  await page.clock.fastForward(2100)
  await expect(toast).toContainText("Mất mạng, chưa xuất được")
  await toast.getByRole("button", { name: "Thử lại" }).click()
  await only(toast, "Đang xuất báo cáo…")
  await page.clock.fastForward(2100)
  await expect(toast).toContainText("Đã xuất bao-cao-thang-12.pdf")
  await expect(toast.getByRole("button", { name: "Mở tệp" })).toBeVisible()
})

test("bốn kiểu, ba cỡ: vòng quay cùng cỡ, cùng màu với icon của intent neutral", async ({
  page,
}) => {
  const views = page.locator('[data-case="views"] [data-slot=toast]')
  await expect(views).toHaveCount(12)
  const seen = await views.evaluateAll((all) =>
    all.map((el) => {
      const svg = el.querySelector("[data-slot=spinner-graphic]")!
      const mark = getComputedStyle(svg.parentElement!)
      const arc = getComputedStyle(svg.querySelector("circle:last-child")!)
      return {
        size: (el as HTMLElement).dataset.size,
        // Đang quay nên khung đo bằng getBoundingClientRect lớn hơn hình.
        width: parseFloat(getComputedStyle(svg).width),
        same: arc.stroke === mark.color,
      }
    })
  )
  for (const { size, width, same } of seen) {
    expect(width, size).toBe(size === "sm" ? 16 : 20)
    expect(same, size).toBe(true)
  }
})

test("icon={false}: lúc đang chạy cũng không có vòng quay", async ({
  page,
}) => {
  const toast = page.locator('[data-case="no icon"] [data-slot=toast]')
  await expect(toast).toHaveText("Saving…")
  await expect(toast.locator("svg")).toHaveCount(0)
  await expect(toast).toHaveAttribute("data-loading", "")
})

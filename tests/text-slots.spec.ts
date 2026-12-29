import { expect, test, type Locator } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Ô chữ của component nhận vài đoạn văn, danh sách và liên kết viết bằng thẻ a trần, như nội dung chép từ shadcn: các đoạn cách
// nhau một cỡ chữ, liên kết nhìn ra là liên kết, class đặt ở nơi dùng luôn thắng.

/** Khoảng cách giữa các đoạn văn, danh sách liền nhau, tính theo cỡ chữ của ô. */
const gaps = (box: Locator) =>
  box.evaluate((el) => {
    const first = [...el.querySelectorAll("p")].find(
      (p) => p.nextElementSibling?.tagName === "P"
    )!
    const parts = [...first.parentElement!.children].filter((part) =>
      /^(P|UL|OL)$/.test(part.tagName)
    )
    const size = parseFloat(getComputedStyle(first).fontSize)
    const boxes = parts.map((part) => part.getBoundingClientRect())
    return boxes
      .slice(1)
      .map((b, i) => Math.round(((b.top - boxes[i].bottom) / size) * 10) / 10)
  })

const underlined = (link: Locator) =>
  link.evaluate((el) =>
    getComputedStyle(el).textDecorationLine.includes("underline")
  )

test("ô chữ nhiều đoạn văn: các đoạn cách nhau một cỡ chữ, liên kết trần có gạch chân", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  await page.goto("/review/text-slots")
  await ready(page)
  for (const name of [
    "accordion",
    "alert",
    "card",
    "empty-state",
    "trace",
    "message",
    "bubble",
    "assistant-message",
  ]) {
    const box = page.locator(`[data-case="${name}"]`)
    expect([name, await gaps(box)]).toEqual([name, [1, 1, 1]])
    // Chi tiết của Trace là vùng chứa (chữ, khối mã, Trace con), không phải câu mô tả.
    if (name === "trace") continue
    const link = box.getByRole("link", { name: "điều khoản" })
    expect([name, await underlined(link)]).toEqual([name, true])
  }
  for (const name of ["gia hạn", "đăng nhập", "hoá đơn"])
    expect([
      name,
      await underlined(page.getByRole("link", { name, exact: true })),
    ]).toEqual([name, true])
  await expect(
    page.locator('[data-case="field"]').getByRole("link", {
      name: "điều khoản",
    })
  ).toHaveCSS("text-decoration-line", "underline")
  // Mô tả của Card, Empty state chứa được thẻ p: HTML từ máy chủ khớp với React.
  expect(errors).toEqual([])
})

test("ô chữ nhiều đoạn văn: class ở nơi dùng luôn thắng, nút là liên kết không bị gạch chân", async ({
  page,
}) => {
  await page.goto("/review/text-slots")
  await ready(page)
  const box = page.locator('[data-case="class ở nơi dùng"]')
  const own = await box
    .getByText("Đoạn này tự đặt khoảng cách 4.")
    .evaluate((el) => getComputedStyle(el).marginTop)
  expect(own).toBe("4px")
  expect(
    await underlined(box.getByRole("link", { name: "Liên kết có class" }))
  ).toBe(false)
  expect(
    await underlined(box.getByRole("link", { name: "nút là liên kết" }))
  ).toBe(false)
  // Ô được nơi dùng xếp bằng flex: chỉ còn gap của họ (4 trên cỡ chữ 14), không cộng thêm.
  expect(await gaps(page.locator('[data-case="tự xếp bằng flex"]'))).toEqual([
    0.3,
  ])
})

test("ô chữ nhiều đoạn văn: thân và mô tả của Dialog", async ({ page }) => {
  await page.goto("/review/text-slots")
  await ready(page)
  await page.getByRole("button", { name: "Mở hộp thoại" }).click()
  const dialog = page.getByRole("dialog")
  await settled(dialog)
  expect(await gaps(dialog.locator("[data-slot=dialog-body]"))).toEqual([
    1, 1, 1,
  ])
  expect(
    await underlined(
      dialog
        .locator("[data-slot=dialog-description]")
        .getByRole("link", { name: "điều khoản" })
    )
  ).toBe(true)
})

import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Editable heading: số đo Figma, Enter lưu, Esc huỷ, không lưu rỗng", async ({ page }) => {
  await page.goto("/docs/components/editable-heading")
  await ready(page)
  const geo = (name: string) =>
    page.getByRole("textbox", { name }).evaluate((el) => {
      const cs = getComputedStyle(el)
      return { h: Math.round(el.getBoundingClientRect().height), fs: cs.fontSize, pad: cs.padding, r: cs.borderRadius }
    })
  expect(await geo("Ví dụ size h1")).toEqual({ h: 46, fs: "30px", pad: "4px 8px", r: "8px" })
  expect(await geo("Ví dụ size h2")).toEqual({ h: 40, fs: "24px", pad: "4px 8px", r: "8px" })
  expect(await geo("Ví dụ size h3")).toEqual({ h: 38, fs: "20px", pad: "4px 8px", r: "8px" })

  const title = page.getByRole("textbox", { name: "Tên task" })
  await expect(page.getByRole("heading", { level: 4 }).filter({ has: title })).toHaveCount(1)
  const note = page.getByTestId("title-note")
  await title.click()
  await title.fill("Tên mới\ncó dòng")
  await expect(title).toHaveValue("Tên mới có dòng")
  await title.press("Enter")
  await expect(title).not.toBeFocused()
  await expect(note).toHaveText("Đã lưu: Tên mới có dòng")

  await title.click()
  await title.fill("Bỏ đi")
  await title.press("Escape")
  await expect(title).toHaveValue("Tên mới có dòng")
  await expect(note).toHaveText("Đã huỷ, giữ tên cũ.")

  await title.click()
  await title.fill("   ")
  await title.blur()
  await expect(title).toHaveValue("Tên mới có dòng")

  // Focus bằng chuột vẫn có viền brand và vòng focus.
  await title.click()
  const ring = await title.evaluate((el) => getComputedStyle(el).boxShadow)
  expect(ring).toContain("inset")
})

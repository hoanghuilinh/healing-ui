import { expect, test } from "@playwright/test"

// Number input (docs/mapping/number-input.md): cỡ như Input, nút tăng giảm, phím, khoá ở min và max,
// controls vertical, trạng thái lỗi, chỉ đọc.

const PAGE = "/docs/components/number-input"

test("number input: nút, phím, giới hạn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const guests = page.getByRole("textbox", { name: "Số khách" }).first()
  await expect(guests).toHaveValue("2")
  const group = page.locator("[data-slot=number-input-group]").first()
  expect((await group.boundingBox())!.height).toBe(40)
  await expect(guests).toHaveCSS("text-align", "center")

  const dec = page.getByRole("button", { name: "Bớt một khách" })
  const inc = page.getByRole("button", { name: "Thêm một khách" })
  await expect(inc).toHaveAttribute("tabindex", "-1")
  expect((await dec.boundingBox())!.width).toBe(40)
  await dec.click()
  await expect(guests).toHaveValue("1")
  await expect(dec).toBeDisabled()

  await guests.focus()
  await page.keyboard.press("ArrowUp")
  await expect(guests).toHaveValue("2")
  await page.keyboard.press("End")
  await expect(guests).toHaveValue("10")
  await expect(inc).toBeDisabled()
  await page.keyboard.press("Home")
  await expect(guests).toHaveValue("1")

  // Focus: viền 2 px border-brand (inset ring) và focus ring.
  await expect(group).toHaveCSS("box-shadow", /rgb.*rgb/)
})

test("number input: cỡ, vertical, lỗi, chỉ đọc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, h] of [
    ["xs", 32],
    ["sm", 36],
    ["md", 40],
    ["lg", 44],
  ] as const) {
    const input = page.getByRole("textbox", { name: `Số lượng, cỡ ${size}` })
    const group = input.locator("xpath=ancestor::*[@data-slot='number-input-group']")
    expect((await group.boundingBox())!.height).toBe(h)
    const v = page.getByRole("textbox", { name: `Số lượng dọc, cỡ ${size}` })
    const stepper = v.locator("xpath=following-sibling::*[@data-slot='number-input-stepper']")
    expect((await stepper.boundingBox())!.width).toBe(size === "lg" ? 30 : 28)
  }

  const minutes = page.getByRole("textbox", { name: "Thời lượng (phút)" })
  await expect(minutes).toHaveCSS("text-align", "start")
  await page.locator("#vertical ~ * [data-slot=number-input-increment], [data-slot=number-input-increment]").nth(1).click()
  await expect(minutes).toHaveValue("35")

  const invalid = page.getByRole("textbox", { name: "Số khách" }).nth(1)
  await expect(invalid).toHaveAttribute("aria-invalid", "true")

  const ro = page.getByRole("textbox", { name: "Chỉ đọc" })
  await expect(ro).toHaveAttribute("readonly", "")
  const roGroup = ro.locator("xpath=ancestor::*[@data-slot='number-input-group']")
  await expect(roGroup).toHaveCSS("box-shadow", /rgb/)
  await expect(page.getByRole("textbox", { name: "Đã khoá" })).toBeDisabled()
})

test("number input: viền cột mũi tên theo Figma (lỗi vẫn border-control, hover đổi cùng khung)", async ({ page }) => {
  await page.goto("/review/number-input")
  await page.waitForLoadState("networkidle")
  const color = (sel: string) =>
    page.locator(sel).first().evaluate((el) => getComputedStyle(el).borderInlineStartColor)
  const base = await color("#v-filled [data-slot=number-input-stepper]")
  expect(await color("#v-filled-invalid [data-slot=number-input-stepper]")).toBe(base)
  const group = page.locator("#v-placeholder [data-slot=number-input-group]").first()
  await group.hover()
  const hovered = await color("#v-placeholder [data-slot=number-input-stepper]")
  expect(hovered).not.toBe(base)
  // Khung có transition box-shadow 100 ms: chờ xong rồi so.
  await expect.poll(() => group.evaluate((el) => getComputedStyle(el).boxShadow)).toContain(hovered)
})

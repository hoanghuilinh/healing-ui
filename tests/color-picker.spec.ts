import { expect, test } from "@playwright/test"

// Hành vi Color picker và Color input: phím trên vùng màu, hue, độ trong; gõ HEX; màu đã lưu; mở picker từ ô màu; lỗi mã sai.

test("color-picker: phím, HEX, màu đã lưu", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const picker = page.locator("[data-slot=color-picker]").first()
  const value = page.getByTestId("color-picker-value")
  const area = picker.getByRole("slider", { name: "Color" })
  await expect(area).toHaveAttribute("aria-valuetext", /^Saturation \d+%, Brightness \d+%$/)
  expect((await picker.boundingBox())?.width).toBe(320)

  const hue = picker.getByRole("slider", { name: "Hue" })
  await hue.focus()
  await page.keyboard.press("Home")
  await expect(hue).toHaveAttribute("aria-valuenow", "0")

  await area.focus()
  await page.keyboard.press("End")
  const hex = picker.getByRole("textbox", { name: "Hex color" })
  await hex.fill("16a34a")
  await page.keyboard.press("Enter")
  await expect(value).toContainText("#16A34A")
  await expect(picker.getByRole("radio", { name: "Green #16A34A" })).toBeChecked()

  const alpha = picker.getByRole("slider", { name: "Opacity" })
  await alpha.focus()
  await page.keyboard.press("Shift+ArrowLeft")
  await expect(alpha).toHaveAttribute("aria-valuetext", "90%")
  await expect(value).toContainText("#16A34AE6")

  await picker.getByRole("radio", { name: "Red #DC2626" }).click()
  await expect(value).toContainText("#DC2626")
})

test("color-picker: kéo trên vùng màu đổi độ sáng", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const area = page.locator("[data-slot=color-picker]").first().getByRole("slider", { name: "Color" })
  await area.scrollIntoViewIfNeeded()
  const box = (await area.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width + 40, box.y + box.height + 40, { steps: 5 })
  await page.mouse.up()
  await expect(area).toHaveAttribute("aria-valuetext", /Brightness 0%/)
  await expect(page.getByTestId("color-picker-value")).toContainText("#000000")
})

test("color-input: mở picker, đổi màu; gõ sai báo lỗi", async ({ page }) => {
  await page.goto("/docs/components/input-group#color-input")
  const input = page.getByRole("textbox", { name: "Màu thương hiệu" })
  await expect(input).toHaveValue("#2970FF")
  await page.getByRole("button", { name: "Open color picker" }).first().click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await dialog.getByRole("radio", { name: "Purple #9333EA" }).click()
  await expect(input).toHaveValue("#9333EA")
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(page.getByRole("button", { name: "Open color picker" }).first()).toBeFocused()

  await input.fill("#12")
  await input.press("Tab")
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(page.getByText("Nhập mã 6 số, ví dụ #2970FF.")).toBeVisible()
  await input.fill("2563eb")
  await input.press("Enter")
  await expect(input).toHaveValue("#2563EB")
  await expect(input).not.toHaveAttribute("aria-invalid")
})

test("color-input: cỡ 32 đến 44, chỉ đọc không mở", async ({ page }) => {
  await page.goto("/docs/components/input-group#color-input")
  for (const [size, h] of [["xs", 32], ["sm", 36], ["md", 40], ["lg", 44]] as const) {
    const group = page.locator("[data-slot=color-input]").filter({ has: page.getByRole("textbox", { name: `Màu cỡ ${size}` }) })
    expect((await group.boundingBox())?.height).toBe(h)
  }
  const ro = page.locator("[data-slot=color-input]").filter({ has: page.getByRole("textbox", { name: "Màu chỉ đọc" }) })
  await ro.getByRole("button", { name: "Open color picker" }).click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("color-picker: đổi định dạng RGB, HSL; gõ kênh đổi màu", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const picker = page.locator("[data-slot=color-picker]").first()
  const hexOf = () => picker.getByRole("textbox", { name: "Hex color" })
  await hexOf().fill("#FF0000")
  await hexOf().press("Enter")

  const format = picker.getByRole("combobox", { name: "Color format" })
  await format.selectOption("rgb")
  await expect(picker.getByRole("textbox", { name: "Red" })).toHaveValue("255")
  await expect(picker.getByRole("textbox", { name: "Green" })).toHaveValue("0")
  const blue = picker.getByRole("textbox", { name: "Blue" })
  await blue.fill("255")
  await blue.press("Enter")
  await blue.press("ArrowDown")
  await expect(blue).toHaveValue("254")

  await format.selectOption("hsl")
  await expect(picker.getByRole("textbox", { name: "Hue" })).toHaveValue("300")
  await expect(picker.getByRole("textbox", { name: "Lightness" })).toHaveValue("50")
  const light = picker.getByRole("textbox", { name: "Lightness" })
  await light.fill("100")
  await light.press("Enter")
  await format.selectOption("hex")
  await expect(hexOf()).toHaveValue("FFFFFF")
})

test("color-picker minimal: không vùng màu, rộng 312, hue và ô HEX vẫn chạy", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const picker = page.locator("[data-slot=color-picker][data-variant=minimal]")
  await expect(picker.getByRole("slider", { name: "Color", exact: true })).toHaveCount(0)
  await expect(picker.getByRole("combobox")).toHaveCount(0)
  expect((await picker.boundingBox())?.width).toBe(312)
  const hue = picker.getByRole("slider", { name: "Hue" })
  await hue.focus()
  await page.keyboard.press("Home")
  await expect(hue).toHaveAttribute("aria-valuenow", "0")
  const hex = picker.getByRole("textbox", { name: "Hex color" })
  await hex.fill("#000000")
  await hex.press("Enter")
  await expect(hex).toHaveValue("000000")
})

test("color-picker Stable: ô định dạng 72 tách riêng cách 12, mã không có #, vòng chọn fg-primary, minimal bo 12", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  const picker = page.locator("[data-slot=color-picker][data-variant=default]").first()
  const format = picker.getByRole("combobox")
  await expect(format).toHaveText(/Hex/)
  const fbox = (await format.boundingBox())!
  const hex = picker.getByRole("textbox", { name: "Hex color" })
  await expect(hex).toHaveValue(/^[0-9A-F]{6}$/)
  expect(fbox.width).toBe(72)
  const group = (await hex.locator("xpath=..").boundingBox())!
  expect(Math.round(group.x - (fbox.x + fbox.width))).toBe(12)
  await picker.getByRole("radio").first().click()
  const ring = await picker.getByRole("radio").first().evaluate((el) => {
    const sw = el.querySelector("[data-slot=color-swatch]")!
    const probe = document.createElement("span")
    probe.className = "text-fg-primary"
    document.body.append(probe)
    const fg = getComputedStyle(probe).color
    probe.remove()
    return { shadow: getComputedStyle(sw).boxShadow, fg }
  })
  expect(ring.shadow).toContain(ring.fg)
  const minimal = page.locator("[data-slot=color-picker][data-variant=minimal]")
  await expect(minimal).toHaveCSS("border-top-left-radius", "12px")
})

test("color-input Stable: ô màu 20 cách mép 12 (xs 8), chữ cách mép 40 (xs 36) như Figma", async ({ page }) => {
  await page.goto("/review/color-input")
  for (const [id, sw, text] of [["xs", 8, 36], ["md", 12, 40]] as const) {
    const group = page.locator(`#${id} [data-slot=color-input]`)
    const g = (await group.boundingBox())!
    const s = (await group.locator("[data-slot=color-swatch]").boundingBox())!
    expect([s.x - g.x, s.width]).toEqual([sw, 20])
    const input = group.locator("input")
    const i = (await input.boundingBox())!
    const pad = await input.evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft))
    expect(i.x - g.x + pad).toBe(text)
  }
})

test("color swatch Stable: hover quầng 4 alpha-black-10, chọn vòng fg-primary, focus vòng sát ô khi chưa chọn", async ({ page }) => {
  await page.goto("/review/color-swatch")
  const sw = (row: string, i: number) => page.locator(`#${row} [data-slot=color-swatch]`).nth(i)
  const shadow = (row: string, i: number) => sw(row, i).evaluate((el) => getComputedStyle(el).boxShadow)
  expect(await shadow("default", 0)).toBe("none")
  expect(await shadow("default", 1)).toContain("0px 0px 0px 4px")
  await page.locator("#default [data-slot=color-swatch-item]").first().hover()
  expect(await shadow("default", 0)).toContain("0px 0px 0px 4px")
  await page.mouse.move(0, 0)
  await page.locator("#default [data-slot=color-swatch-item]").first().focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  const item = page.locator("#default [data-slot=color-swatch-item]").first()
  await expect(item).toBeFocused()
  expect(await shadow("default", 0)).toContain("0px 0px 0px 4px")
})

import { expect, test } from "@playwright/test"

import { background, textColor, token } from "./colors"
import { hydrated } from "./hydrated"
import { settled } from "./settled"

// Hành vi Color picker và Color input: phím trên vùng màu, hue, độ trong; gõ HEX; màu đã lưu; mở picker từ ô màu; lỗi mã sai.

test("color-picker: phím, HEX, màu đã lưu", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
  for (const [size, h] of [["xs", 32], ["sm", 36], ["md", 40], ["lg", 44]] as const) {
    const group = page.locator("[data-slot=color-input]").filter({ has: page.getByRole("textbox", { name: `Màu cỡ ${size}` }) })
    expect((await group.boundingBox())?.height).toBe(h)
  }
  const ro = page.locator("[data-slot=color-input]").filter({ has: page.getByRole("textbox", { name: "Màu chỉ đọc" }) })
  // Ô màu không còn là nút bấm được (không để một nút bấm mà không làm gì); chữ vẫn focus để chọn, chép.
  await expect(ro.getByRole("button", { name: "Open color picker" })).toBeDisabled()
  await ro.getByRole("textbox").click()
  await expect(ro.getByRole("textbox")).toBeFocused()
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("color-picker: đổi định dạng RGB, HSL; gõ kênh đổi màu", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  await hydrated(page)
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
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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

test("nút thêm màu: dấu cộng bằng ô màu cùng size, vùng bấm từ 24, hover, focus theo Figma", async ({ page }) => {
  await page.goto("/review/color-swatch")
  await page.waitForLoadState("networkidle")
  const buttons = page.locator("#action").getByRole("button", { name: "Add color", exact: true })
  await expect(buttons).toHaveCount(4)
  const sizes = await buttons.evaluateAll((els) =>
    els.map((el) => {
      const hit = el.getBoundingClientRect()
      const plus = el.querySelector("svg")!.getBoundingClientRect()
      return [hit.width, hit.height, plus.width, plus.height]
    })
  )
  expect(sizes).toEqual([
    [24, 24, 16, 16],
    [24, 24, 20, 20],
    [24, 24, 24, 24],
    [28, 28, 28, 28],
  ])
  const circle = buttons.nth(1).locator("span")
  expect(await textColor(circle)).toBe(await token(page, "--color-fg-quaternary"))
  expect(await background(circle)).toBe("rgba(0, 0, 0, 0)")
  await buttons.nth(1).hover()
  expect(await textColor(circle)).toBe(await token(page, "--color-fg-quaternary-hover"))
  expect(await background(circle)).toBe(await token(page, "--color-bg-primary-hover"))
  await page.mouse.move(0, 0)
  await buttons.nth(0).focus()
  await page.keyboard.press("Tab")
  await expect(buttons.nth(1)).toBeFocused()
  // Vòng focus bám dấu cộng 20, không bám vùng bấm 24.
  await expect(circle).toHaveCSS("box-shadow", /0px 0px 0px 4px/)
})

test("kiểu preview: dấu cộng đứng cuối hàng ô màu, ngoài nhóm radio, bấm thì lưu màu đang chọn", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  await page.waitForLoadState("networkidle")
  const picker = page.getByRole("group", { name: "Màu chữ, kiểu preview", exact: true })
  const radios = picker.getByRole("radio")
  const add = picker.getByRole("button", { name: "Add color", exact: true })
  await expect(radios).toHaveCount(12)
  await expect(picker.getByRole("radiogroup").getByRole("button")).toHaveCount(0)
  const at = async (el: typeof add) => {
    const box = (await el.boundingBox())!
    return [box.x + box.width / 2, box.y + box.height / 2]
  }
  // Ô thứ 13 của lưới bảy cột, cách nhau 28: thẳng cột với ô thứ 6, thẳng hàng với ô thứ 12.
  const [[x], [lastX, y], [plusX, plusY]] = [await at(radios.nth(5)), await at(radios.nth(11)), await at(add)]
  expect([plusX, plusY]).toEqual([x, y])
  expect(plusX - lastX).toBe(28)
  await picker.getByRole("textbox", { name: "Hex color" }).fill("12B76A")
  await page.keyboard.press("Enter")
  await expect(picker.getByRole("radio", { checked: true })).toHaveCount(0)
  await add.click()
  await expect(radios).toHaveCount(13)
  await expect(radios.last()).toHaveAccessibleName("Màu 17 #12B76A")
  await expect(radios.last()).toBeChecked()
  await expect(add).toBeFocused()
})

test("color-picker: dropdown 5 kiểu nút mở, đo, mở, đổi màu, Esc trả focus", async ({ page }) => {
  // Bảng cao 492: màn cao đủ để bảng thả xuống dưới nút thay vì dạt sang bên.
  await page.setViewportSize({ width: 1280, height: 1400 })
  await page.goto("/docs/components/color-picker")
  await page.waitForLoadState("networkidle")
  const sec = page.locator("#dropdown").locator("xpath=ancestor::section[1]")
  const triggers = sec.locator("[data-slot=color-picker-popover-trigger]")
  await expect(triggers).toHaveCount(5)
  const size = async (i: number) => {
    const b = (await triggers.nth(i).boundingBox())!
    return [Math.round(b.width), Math.round(b.height)]
  }
  expect(await size(0)).toEqual([20, 20])
  expect(await size(1)).toEqual([28, 28])
  expect((await size(2))[1]).toBe(36)
  expect((await size(3))[1]).toBe(20)
  expect(await size(4)).toEqual([320, 36])
  // Tên đọc gồm nhãn và màu; select: nhãn trên ô + giá trị.
  await expect(triggers.nth(2)).toHaveAccessibleName("Màu, #2970FF")
  await expect(triggers.nth(4)).toHaveAccessibleName("Màu chủ đề #2970FF")

  const btn = triggers.nth(2)
  await btn.evaluate((e) => e.scrollIntoView({ block: "start" }))
  await page.mouse.wheel(0, -200)
  await btn.click()
  await expect(btn).toHaveAttribute("aria-expanded", "true")
  const popup = page.locator("[data-slot=color-picker-popover-content]")
  await expect(popup).toBeVisible()
  const bb = (await btn.boundingBox())!
  const pb = (await popup.boundingBox())!
  // Cách nút 8 (dưới, hoặc trên khi thiếu chỗ), mép phải thẳng mép phải nút.
  const below = Math.round(pb.y - (bb.y + bb.height))
  const above = Math.round(bb.y - (pb.y + pb.height))
  expect(below === 8 || above === 8).toBe(true)
  expect(Math.round(pb.x + pb.width)).toBe(Math.round(bb.x + bb.width))
  const hex = popup.getByRole("textbox", { name: "Hex color" })
  await hex.fill("12B76A")
  await hex.press("Enter")
  await expect(sec.getByTestId("color-popover-value")).toContainText("#12B76A")
  await page.keyboard.press("Escape")
  await expect(popup).toBeHidden()
  await expect(btn).toBeFocused()
  await expect(triggers.nth(0)).toHaveAccessibleName("Màu nền, #12B76A")
})

test("bảng màu thả xuống: nút ở giữa màn điện thoại thì cả bảng vẫn nằm trong màn", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 664 })
  for (const [path, opener, content] of [
    ["color-picker", "[data-slot=color-picker-popover-trigger]", "color-picker-popover-content"],
    ["inline-field", "[aria-haspopup=dialog]", "inline-field-color-content"],
    ["input-group", "[data-slot=color-input-trigger]", "color-input-content"],
  ]) {
    await page.goto(`/docs/components/${path}`)
    await page.waitForLoadState("networkidle")
    const trigger = page.locator("section[aria-labelledby=examples]").locator(opener).first()
    await trigger.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
    await trigger.click()
    const popup = page.locator(`[data-slot=${content}]`)
    await settled(popup)
    const box = (await popup.boundingBox())!
    expect(box.height, path).toBeGreaterThan(400)
    expect(box.y, path).toBeGreaterThan(0)
    expect(box.y + box.height, path).toBeLessThan(664)
    // Hiện trọn nên không phải cuộn bên trong.
    const picker = popup.locator("[data-slot=color-picker]")
    expect(await picker.evaluate((el) => el.scrollHeight - el.clientHeight), path).toBeLessThanOrEqual(0)
  }
})

test("color-picker palette: lưới 17 × 11, phím, chọn màu, giữ độ trong", async ({ page }) => {
  await page.goto("/docs/components/color-picker")
  await page.waitForLoadState("networkidle")
  const grid = page.getByRole("grid", { name: "Color palette" })
  const picker = page.locator("[data-slot=color-picker][data-variant=palette]")
  const value = page.getByTestId("color-palette-value")
  expect((await picker.boundingBox())!.width).toBe(380)
  await expect(grid.getByRole("button")).toHaveCount(187)
  const current = grid.getByRole("button", { name: "Indigo 600 #4F39F6" })
  expect((await current.boundingBox())!.width).toBe(20)
  await expect(grid.getByRole("gridcell", { selected: true })).toHaveCount(1)
  // "100" không bị cắt trong ô %.
  expect(
    await picker.getByRole("textbox", { name: "Opacity percent" }).evaluate((el) => el.scrollWidth <= el.clientWidth)
  ).toBe(true)
  await current.focus()
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.press("ArrowUp")
  await expect(grid.getByRole("button", { name: /^Blue 500 / })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(value).toContainText("#2B7FFF")
  await page.keyboard.press("Home")
  await expect(grid.getByRole("button", { name: /^Lime 500 / })).toBeFocused()
  await picker.getByRole("slider", { name: "Opacity" }).focus()
  await page.keyboard.press("Shift+ArrowLeft")
  await grid.getByRole("button", { name: /^Red 600 / }).click()
  await expect(value).toContainText("#E7000BE6")
})

test("color-picker modal: focus ô đang chọn, Esc trả focus, vừa mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 })
  await page.goto("/docs/components/color-picker")
  await page.waitForLoadState("networkidle")
  const open = page.getByRole("button", { name: "Choose color", exact: true })
  await open.click()
  const dialog = page.getByRole("dialog", { name: "Choose a color" })
  await expect(dialog.getByRole("button", { name: /^Indigo 600 / })).toBeFocused()
  // Chờ hiệu ứng mở (scale) xong rồi đo.
  await expect
    .poll(async () => {
      const box = (await dialog.boundingBox())!
      return [Math.round(box.x), Math.round(box.width)]
    })
    .toEqual([16, 343])
  await dialog.getByRole("button", { name: /^Green 600 / }).click()
  await expect(page.getByTestId("color-modal-value")).toContainText("#00A63E")
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()
})

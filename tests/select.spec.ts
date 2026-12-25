import { expect, test } from "@playwright/test"

import { background, token } from "./colors"

// Hành vi Select: tên từ FieldLabel, mở bằng phím, chọn bằng Enter, Esc trả focus, menu dưới ô cách 4 rộng bằng ô,
// cỡ ô 32 đến 44, lỗi theo Field, chỉ đọc không đổi được. Số đo: docs/mapping/select.md.
const PAGE = "/docs/components/select"

test("select: tên từ FieldLabel, mở bằng mũi tên, Enter chọn, focus về ô", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const cb = page.getByRole("combobox", { name: "Trái cây" })
  await expect(cb).toHaveAccessibleDescription(/Chọn một giá trị/)
  await cb.focus()
  await page.keyboard.press("ArrowDown")
  const lb = page.getByRole("listbox")
  await expect(lb).toBeVisible()
  await expect(cb).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(lb).toBeHidden()
  await expect(cb).toHaveText("Chuối")
  await expect(cb).toBeFocused()
})

test("select: menu dưới ô cách 4, rộng bằng ô; dòng đã chọn aria-selected; Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const cb = page.getByRole("combobox", { name: "size md" })
  await cb.click()
  const popup = page.locator("[data-slot=select-content]")
  await expect(popup).toBeVisible()
  // Đo bằng offset (không tính scale của hiệu ứng mở).
  const gap = await popup.evaluate((el) => {
    const trig = document.querySelector('[aria-expanded="true"][data-slot=select-trigger]') as HTMLElement
    const pos = el.parentElement as HTMLElement
    return [pos.getBoundingClientRect().top - trig.getBoundingClientRect().bottom, (el as HTMLElement).offsetWidth, trig.offsetWidth]
  })
  expect(Math.round(gap[0])).toBe(4)
  expect(gap[1]).toBe(gap[2])
  await expect(page.getByRole("option", { name: "Xoài" })).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Escape")
  await expect(popup).toBeHidden()
  await expect(cb).toBeFocused()
})

test("select: 4 cỡ cao 32, 36, 40, 44", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, h] of [["xs", 32], ["sm", 36], ["md", 40], ["lg", 44]] as const) {
    const cb = page.getByRole("combobox", { name: `size ${size}` })
    expect(await cb.evaluate((el) => (el as HTMLElement).offsetHeight)).toBe(h)
  }
})

test("select: Field lỗi thì aria-invalid và hiện icon; chỉ đọc mở xem được, không đổi được", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const invalid = page.getByRole("combobox", { name: "Lỗi" })
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
  await expect(invalid.locator("[data-slot=select-error-icon]")).toBeVisible()
  const ro = page.getByRole("combobox", { name: "Chỉ đọc" })
  await ro.click()
  await page.getByRole("option", { name: "Chuối" }).click()
  await expect(ro).toHaveText("Táo")
})

test("select variant inline, compact: cỡ theo Figma, mở chọn", async ({ page }) => {
  await page.goto("/docs/components/select")
  await page.waitForLoadState("networkidle")
  const inline = page.getByRole("combobox", { name: "Sắp xếp theo: Mới nhất" }).first()
  expect((await inline.boundingBox())!.height).toBe(20)
  expect(await inline.evaluate((el) => getComputedStyle(el).boxShadow)).toBe("none")
  await inline.click()
  await page.getByRole("option", { name: "Phổ biến" }).click()
  await expect(page.getByRole("combobox", { name: "Sắp xếp theo: Phổ biến" })).toBeVisible()

  for (const [size, w, h] of [["xs", 54, 32], ["sm", 60, 36], ["md", 64, 40]] as const) {
    const c = page.getByRole("combobox", { name: `Ngôn ngữ (${size})` })
    const box = (await c.boundingBox())!
    expect([box.width, box.height]).toEqual([w, h])
  }
  const lang = page.getByRole("combobox", { name: "Ngôn ngữ (md)" })
  await expect(lang).toContainText("Tiếng Việt")
  await lang.click()
  await page.getByRole("option", { name: "English" }).click()
  await expect(lang).toContainText("English")
})

test("select inline Stable: chevron 16 (sm) · 20 (md), mở thì chevron quay lên giữ màu, vòng focus góc vuông", async ({ page }) => {
  await page.goto("/docs/components/select")
  await page.waitForLoadState("networkidle")
  const chev = (name: string) => page.getByRole("combobox", { name }).first().locator("[data-slot=select-icon] svg")
  expect((await chev("Sắp xếp theo: Mới nhất").boundingBox())!.width).toBe(16)
  expect((await chev("Doanh thu 30 ngày qua").boundingBox())!.width).toBe(20)
  const inline = page.getByRole("combobox", { name: "Sắp xếp theo: Mới nhất" }).first()
  expect(await inline.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("0px")
  const icon = inline.locator("[data-slot=select-icon]")
  const color = await icon.evaluate((el) => getComputedStyle(el).color)
  await inline.click()
  await expect(page.getByRole("listbox")).toBeVisible()
  await page.mouse.move(0, 0)
  expect(await icon.evaluate((el) => getComputedStyle(el).rotate)).toBe("180deg")
  expect(await icon.evaluate((el) => getComputedStyle(el).color)).toBe(color)
})

test("select compact Stable: đã chọn thì icon fg-primary, mở thì chevron quay lên", async ({ page }) => {
  await page.goto("/docs/components/select")
  await page.waitForLoadState("networkidle")
  const lang = page.getByRole("combobox", { name: "Ngôn ngữ (md)" })
  const icon = lang.locator("> svg")
  const primary = await page.evaluate(() => {
    const d = document.createElement("div")
    d.className = "text-fg-primary"
    document.body.append(d)
    const c = getComputedStyle(d).color
    d.remove()
    return c
  })
  expect(await icon.evaluate((el) => getComputedStyle(el).color)).toBe(primary)
  await lang.click()
  await expect(page.getByRole("listbox")).toBeVisible()
  expect(await lang.locator("[data-slot=select-icon]").evaluate((el) => getComputedStyle(el).rotate)).toBe("180deg")
})

test("select: chữ dài hơn ô kết thúc bằng dấu ba chấm, không cắt ngang chữ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  // text-overflow chỉ vẽ "…" cho khối chữ, không cho hàng flex.
  const value = page.getByRole("combobox", { name: "Trái cây" }).locator("[data-slot=select-value]")
  await expect(value).toHaveCSS("display", "block")
  await expect(value).toHaveCSS("text-overflow", "ellipsis")
  await value.evaluate((el) => (el.textContent = "Một lựa chọn có tên rất dài không vừa bề ngang của ô chọn này ".repeat(4)))
  expect(await value.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
})

test("select: dòng đang chọn giữ nền khi phím mũi tên đã sang dòng khác", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("combobox", { name: "Trái cây" }).focus()
  await page.keyboard.press("ArrowDown")
  const list = page.getByRole("listbox")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(list).toBeHidden()
  await page.keyboard.press("ArrowDown")
  const chosen = list.getByRole("option", { name: "Chuối" })
  await expect(chosen).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("ArrowDown")
  const next = list.locator("[data-highlighted]")
  await expect(next).toHaveAttribute("aria-selected", "false")
  const fill = await token(page, "--color-bg-primary-hover")
  expect(await background(next)).toBe(fill)
  expect(await background(chosen)).toBe(fill)
  const rest = list.locator("[role=option][aria-selected=false]:not([data-highlighted])").first()
  expect(await background(rest)).toBe("rgba(0, 0, 0, 0)")
})

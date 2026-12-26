import { expect, test, type Page } from "@playwright/test"

// Hành vi Textarea (không phụ thuộc điểm ảnh): chiều cao tối thiểu 3 size, cao dần theo chữ, padding 12,
// focus 2px, lỗi và hover lỗi, khoá và chỉ đọc không kéo đổi cỡ, nối với Field. Số đo: docs/mapping/textarea.md.

const style = (page: Page, sel: string, prop: string) =>
  page.locator(sel).first().evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop)

const tokenColor = (page: Page, token: string) =>
  page.evaluate((t) => {
    const p = document.createElement("p")
    p.style.color = `var(${t})`
    document.body.append(p)
    const v = getComputedStyle(p).color
    p.remove()
    return v
  }, token)

const sec = (id: string) => `section[aria-labelledby="${id}"]`

test("textarea: size sm, md, lg cao tối thiểu 112, 128, 144, padding 12, chữ 14 16 16", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  const ta = page.locator(`${sec("size")} [data-slot="textarea"]`)
  const m = await ta.evaluateAll((els) =>
    els.map((e) => {
      const s = getComputedStyle(e)
      return [e.getBoundingClientRect().height, s.paddingTop, s.paddingLeft, s.fontSize, s.resize]
    })
  )
  expect(m).toEqual([
    [112, "12px", "12px", "14px", "vertical"],
    [128, "12px", "12px", "16px", "vertical"],
    [144, "12px", "12px", "16px", "vertical"],
  ])
})

test("textarea: cao dần theo chữ", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  const ta = page.locator(`${sec("field")} textarea`)
  const h0 = await ta.evaluate((e) => e.getBoundingClientRect().height)
  await ta.fill(Array.from({ length: 10 }, (_, i) => `Dòng ${i + 1}`).join("\n"))
  const h1 = await ta.evaluate((e) => e.getBoundingClientRect().height)
  expect(h0).toBe(112)
  expect(h1).toBeGreaterThan(h0)
})

test("textarea: trong Field có tên, mô tả; focus bằng chuột viền 2px border-brand", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  const ta = page.locator(`${sec("field")} textarea`)
  await expect(ta).toHaveAccessibleName(/Mô tả dự án/)
  await expect(ta).toHaveAccessibleDescription("Vài câu ngắn, hiện ở trang tổng quan.")
  await ta.click()
  const brand = await tokenColor(page, "--color-border-brand")
  await expect.poll(() => ta.evaluate((e) => getComputedStyle(e).boxShadow)).toContain(`${brand} 0px 0px 0px 2px inset`)
})

test("textarea: lỗi viền border-error, hover border-error-hover, có mô tả lỗi", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  const sel = `${sec("states")} [data-invalid] textarea`
  const ta = page.locator(sel)
  const err = await tokenColor(page, "--color-border-error")
  const errHover = await tokenColor(page, "--color-border-error-hover")
  expect(await style(page, sel, "box-shadow")).toContain(`${err} 0px 0px 0px 1px inset`)
  await expect(ta).toHaveAttribute("aria-invalid", "true")
  await expect(ta).toHaveAccessibleDescription("Viết ít nhất 20 ký tự.")
  await ta.hover()
  await expect.poll(() => style(page, sel, "box-shadow")).toContain(`${errHover} 0px 0px 0px 1px inset`)
})

test("textarea: khoá mờ 50%, chỉ đọc nền bg-secondary; cả hai không kéo đổi cỡ", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  const all = page.locator(`${sec("states")} textarea`)
  const [dis, ro] = [all.nth(0), all.nth(1)]
  await expect(dis).toBeDisabled()
  expect(await dis.evaluate((e) => [getComputedStyle(e).opacity, getComputedStyle(e).resize])).toEqual(["0.5", "none"])
  const bg = await page.evaluate(() => {
    const p = document.createElement("p")
    p.className = "bg-secondary"
    document.body.append(p)
    const v = getComputedStyle(p).backgroundColor
    p.remove()
    return v
  })
  expect(await ro.evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).resize])).toEqual([bg, "none"])
})

test("textarea: resize-none tắt kéo; bộ đếm đổi theo chữ", async ({ page }) => {
  await page.goto("/docs/components/textarea")
  await page.waitForLoadState("networkidle")
  expect(await style(page, `${sec("no-resize")} textarea`, "resize")).toBe("none")
  const ta = page.locator(`${sec("counter")} textarea`)
  // Máy chậm: React nối vào trang đúng lúc đang điền thì vùng chọn bị bỏ, chữ mới chen vào trước chữ cũ. Điền lại là xong.
  await expect(async () => {
    await ta.fill("Xin chào")
    await expect(page.locator(sec("counter"))).toContainText("8/200", { timeout: 1000 })
  }).toPass()
  // Xoá hết chữ: dòng lỗi thay gợi ý, bộ đếm vẫn hiện trên dòng lỗi và đổi màu lỗi (FieldError aside).
  await ta.fill("")
  await expect(page.locator(`${sec("counter")} [data-slot=field-error]`)).toContainText("Viết vài chữ trước khi gửi.")
  await expect(page.locator(`${sec("counter")} [data-slot=field-description]`)).toHaveCount(0)
  const aside = `${sec("counter")} [data-slot=field-error] [data-slot=field-description-aside]`
  await expect(page.locator(aside)).toHaveText("0/200")
  expect(await style(page, aside, "color")).toBe(await tokenColor(page, "--color-text-error-primary"))
})

test("input: hover khi lỗi viền border-error-hover (cùng Textarea)", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const errHover = await tokenColor(page, "--color-border-error-hover")
  await page.locator("#st-invalid").hover()
  await expect.poll(() => style(page, "#st-invalid", "box-shadow")).toContain(`${errHover} 0px 0px 0px 1px inset`)
})

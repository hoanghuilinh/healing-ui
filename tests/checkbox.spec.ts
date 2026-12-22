import { expect, test, type Locator, type Page } from "@playwright/test"

// Hành vi Checkbox (docs/mapping/checkbox.md mục 1 đến 16): size, màu theo trạng thái, focus chỉ khi dùng phím,
// lỗi, khoá, nhãn bật tắt ô, canh dòng nhãn đầu, chọn tất cả.

const PAGE = "/docs/components/checkbox"
const sec = (page: Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)
const bg = (l: Locator) => l.evaluate((e) => getComputedStyle(e).backgroundColor)
const shadow = (l: Locator) => l.evaluate((e) => getComputedStyle(e).boxShadow)
const cssBg = (page: Page, v: string) =>
  page.evaluate((x) => {
    const p = document.createElement("p")
    p.style.backgroundColor = `var(${x})`
    document.body.append(p)
    const c = getComputedStyle(p).backgroundColor
    p.remove()
    return c
  }, v)

test("checkbox: size sm, md, lg là ô 16, 20, 24 px, icon 12, 14, 16 px", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const boxes = sec(page, "size").locator("[data-slot=checkbox]")
  expect(await boxes.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))).toEqual([16, 20, 24])
  const icons = sec(page, "size").locator("[data-slot=checkbox] svg:visible")
  expect(await icons.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))).toEqual([12, 14, 16])
})

test("checkbox: đã chọn nền bg-brand-control, chọn một phần aria-checked mixed với icon gạch ngang", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const brand = await cssBg(page, "--color-bg-brand-control")
  const checked = page.getByRole("checkbox", { name: "Đã chọn", exact: true })
  await expect(checked).toHaveAttribute("aria-checked", "true")
  expect(await bg(checked)).toBe(brand)
  const mixed = page.getByRole("checkbox", { name: "Chọn một phần", exact: true })
  await expect(mixed).toHaveAttribute("aria-checked", "mixed")
  expect(await bg(mixed)).toBe(brand)
  expect(await mixed.locator("svg:visible").count()).toBe(1)
})

test("checkbox: bấm và Space bật tắt; focus chỉ hiện khi dùng phím", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const box = page.getByRole("checkbox", { name: "Chưa chọn", exact: true })
  await box.click()
  await expect(box).toHaveAttribute("aria-checked", "true")
  expect(await shadow(box)).not.toMatch(/0px 0px 0px 4px/)
  await page.keyboard.press("Space")
  await expect(box).toHaveAttribute("aria-checked", "false")
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(box).toBeFocused()
  await expect.poll(() => shadow(box)).toMatch(/0px 0px 0px 4px/)
})

test("checkbox: bấm nhãn trong Field bật tắt ô", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const box = page.getByRole("checkbox", { name: "Ghi chú", exact: true })
  await expect(box).toHaveAttribute("aria-checked", "false")
  await sec(page, "group").getByText("Ghi chú", { exact: true }).click()
  await expect(box).toHaveAttribute("aria-checked", "true")
})

test("checkbox: lỗi chưa chọn viền border-error, đã chọn nền bg-error-solid", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const err = await cssBg(page, "--color-bg-error-solid")
  const off = page.getByRole("checkbox", { name: "Tôi đồng ý với điều khoản", exact: true })
  await expect(off).toHaveAttribute("aria-invalid", "true")
  const border = await page.evaluate(() => {
    const p = document.createElement("p")
    p.style.color = "var(--color-border-error)"
    document.body.append(p)
    const c = getComputedStyle(p).color
    p.remove()
    return c
  })
  expect(await shadow(off)).toContain(`${border} 0px 0px 0px 1px inset`)
  expect(await bg(page.getByRole("checkbox", { name: "Lỗi, đã chọn", exact: true }))).toBe(err)
})

test("checkbox: khoá thì ô mờ 50%, chưa chọn nền bg-tertiary, nhãn không mờ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const off = page.getByRole("checkbox", { name: "Khoá, chưa chọn", exact: true })
  await expect(off).toHaveAttribute("aria-disabled", "true")
  expect(await off.evaluate((e) => getComputedStyle(e).opacity)).toBe("0.5")
  expect(await bg(off)).toBe(await cssBg(page, "--color-bg-tertiary"))
  const label = page.getByText("Khoá, chưa chọn", { exact: true })
  expect(await label.evaluate((e) => getComputedStyle(e).opacity)).toBe("1")
})

test("checkbox: trong Field có FieldContent, ô canh giữa dòng nhãn đầu ở cả 3 size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const fields = sec(page, "description").locator("[data-slot=field]")
  expect(await fields.count()).toBe(3)
  for (const f of await fields.all()) {
    const box = await f.locator("[data-slot=checkbox]").boundingBox()
    const lh = await f.locator("[data-slot=field-label]").evaluate((e) => {
      const r = e.getBoundingClientRect()
      return { top: r.top, h: parseFloat(getComputedStyle(e).lineHeight) }
    })
    expect(Math.abs(box!.y + box!.height / 2 - (lh.top + lh.h / 2))).toBeLessThanOrEqual(0.5)
  }
})

test("checkbox: chọn tất cả chuyển chưa chọn, một phần, đã chọn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const all = page.getByRole("checkbox", { name: "Chọn tất cả", exact: true })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await all.click()
  for (const n of ["Website", "Ứng dụng iOS", "Ứng dụng Android"])
    await expect(page.getByRole("checkbox", { name: n, exact: true })).toHaveAttribute("aria-checked", "true")
  await expect(all).toHaveAttribute("aria-checked", "true")
  await page.getByRole("checkbox", { name: "Website", exact: true }).click()
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await all.click()
  await expect(all).toHaveAttribute("aria-checked", "true")
  await all.click()
  await expect(page.getByRole("checkbox", { name: "Ứng dụng iOS", exact: true })).toHaveAttribute("aria-checked", "false")
})

test("checkbox: ô cách chữ 8 px ở sm, 12 px ở md, lg; mô tả cùng cỡ chữ với nhãn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const fields = sec(page, "description").locator("[data-slot=field]")
  const got = await fields.evaluateAll((els) =>
    els.map((f) => {
      const box = f.querySelector("[data-slot=checkbox]")!.getBoundingClientRect()
      const txt = f.querySelector("[data-slot=field-content]")!.getBoundingClientRect()
      const label = getComputedStyle(f.querySelector("[data-slot=field-label]")!).fontSize
      const desc = getComputedStyle(f.querySelector("[data-slot=field-description]")!).fontSize
      return [txt.left - box.right, label === desc]
    })
  )
  expect(got).toEqual([
    [8, true],
    [12, true],
    [12, true],
  ])
})

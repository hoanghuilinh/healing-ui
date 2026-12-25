import { expect, test, type Page } from "@playwright/test"

// Hành vi RadioGroup (không phụ thuộc điểm ảnh): role radiogroup có tên và mô tả, mũi tên đổi lựa chọn,
// khoảng cách 12 px dọc, 16 px ngang, size truyền xuống vòng và chữ, chấm 6, 8 px, lỗi và khoá cả nhóm.
// Số đo: docs/mapping/radio-group.md.

const PAGE = "/docs/components/radio-group"
const sec = (page: Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("radio-group: role radiogroup có tên từ legend, mô tả; bấm nhãn chọn; mũi tên đổi lựa chọn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = sec(page, "vertical").getByRole("radiogroup", { name: "Nhận bản tin" })
  await expect(group).toHaveAccessibleDescription("Gửi vào sáng thứ Hai.")
  const week = group.getByRole("radio", { name: "Hằng tuần" })
  const day = group.getByRole("radio", { name: "Hằng ngày" })
  await expect(week).toHaveAttribute("aria-checked", "true")
  await group.getByText("Hằng ngày", { exact: true }).click()
  await expect(day).toHaveAttribute("aria-checked", "true")
  await expect(week).toHaveAttribute("aria-checked", "false")
  await page.keyboard.press("ArrowDown")
  await expect(week).toHaveAttribute("aria-checked", "true")
  await expect(week).toBeFocused()
})

test("radio-group: dọc cách 12 px, ngang cách 16 px và rộng bằng hàng mục", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ys = await sec(page, "vertical")
    .locator("[data-slot=radio-group] > *")
    .evaluateAll((els) => {
      const r = els.map((e) => e.getBoundingClientRect())
      return r.slice(1).map((b, i) => Math.round(b.top - r[i].bottom))
    })
  expect(ys).toEqual([12, 12, 12, 12])
  const g = sec(page, "horizontal").locator("[data-slot=radio-group]")
  const x = await g.evaluate((e) => {
    const r = [...e.querySelectorAll(":scope > [data-slot=field-item]")].map((x) => x.getBoundingClientRect())
    return { gaps: r.slice(1).map((b, i) => Math.round(b.left - r[i].right)), same: r.every((b) => b.top === r[0].top) }
  })
  expect(x).toEqual({ gaps: [16, 16], same: true })
})

test("radio-group: size sm, md vòng 16, 20 px, chấm 6, 8 px; nhãn 14, 16 px; gợi ý 12, 14 px", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const got = await sec(page, "size")
    .locator("[data-slot=radio-group]")
    .evaluateAll((gs) =>
      gs.map((g) => [
        g.querySelector("[data-slot=radio-group-item]")!.getBoundingClientRect().width,
        g.querySelector("[data-slot=radio-group-indicator]")!.getBoundingClientRect().width,
        getComputedStyle(g.querySelector("[data-slot=field-item] [data-slot=field-label]")!).fontSize,
        getComputedStyle(g.querySelector(":scope > [data-slot=field-description]")!).fontSize,
      ])
    )
  expect(got).toEqual([
    [16, 6, "14px", "12px"],
    [20, 8, "16px", "14px"],
  ])
})

test("radio-group: invalid đặt lỗi mọi mục (đã chọn nền đỏ) và hiện FieldError; disabled khoá mọi mục", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const inv = sec(page, "invalid").getByRole("radiogroup").nth(1)
  await expect(inv.getByText("Bản tin hằng ngày đã ngừng, chọn lựa chọn khác.")).toBeVisible()
  for (const r of await inv.locator("[data-slot=radio-group-item]").all()) await expect(r).toHaveAttribute("data-invalid", "")
  const checked = inv.locator("[data-slot=radio-group-item][data-checked]")
  const bg = await checked.evaluate((e) => getComputedStyle(e).backgroundColor)
  const err = await page.evaluate(() => {
    const p = document.createElement("p")
    p.style.color = "var(--color-bg-error-solid)"
    document.body.append(p)
    const v = getComputedStyle(p).color
    p.remove()
    return v
  })
  expect(bg).toBe(err)
  const dis = sec(page, "disabled").getByRole("radio")
  for (const r of await dis.all()) await expect(r).toHaveAttribute("aria-disabled", "true")
  await dis.first().click({ force: true })
  await expect(dis.first()).toHaveAttribute("aria-checked", "false")
})

test("radio-group: mục khoá riêng có lý do; form báo lỗi khi chưa chọn, lưu giá trị", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await expect(sec(page, "description").getByRole("radio", { name: "Hoả tốc" })).toHaveAttribute("aria-disabled", "true")
  const s = sec(page, "form")
  await s.getByRole("button", { name: "Lưu" }).click()
  await expect(s.getByText("Chọn một gói để tiếp tục.", { exact: true })).toBeVisible()
  await s.getByRole("radio", { name: "Pro" }).click()
  await expect(s.getByText("Chọn một gói để tiếp tục.", { exact: true })).toHaveCount(0)
  await s.getByRole("button", { name: "Lưu" }).click()
  await expect(s.getByText("Đã lưu: pro")).toBeVisible()
})

test("radio: vòng cách chữ 8 px ở sm, 12 px ở md, lg (Figma text=true)", async ({ page }) => {
  await page.goto("/review/radio")
  await page.waitForLoadState("networkidle")
  const items = page.locator("#text [data-slot=field-item]")
  for (const [i, gap] of [[0, 8], [1, 12], [2, 12]] as const) {
    const g = await items.nth(i).evaluate((el) => getComputedStyle(el).columnGap)
    expect(g).toBe(`${gap}px`)
  }
})

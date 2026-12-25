import { expect, test, type Page } from "@playwright/test"

// Hành vi CheckboxGroup (không phụ thuộc điểm ảnh): role group có tên và mô tả, giá trị mảng, khoảng cách
// 12 px dọc, 16 px ngang, size truyền xuống ô và chữ, lỗi và khoá cả nhóm, ô Chọn tất cả.
// Số đo: docs/mapping/checkbox-group.md.

const PAGE = "/docs/components/checkbox-group"
const sec = (page: Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("checkbox-group: role group có tên từ legend, mô tả từ FieldDescription; bấm nhãn đổi ô", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = sec(page, "vertical").getByRole("group", { name: "Hiện trên màn hình chính" })
  await expect(group).toHaveAccessibleDescription("Có thể đổi lại trong Cài đặt.")
  const tasks = group.getByRole("checkbox", { name: "Việc cần làm" })
  await expect(tasks).toHaveAttribute("aria-checked", "false")
  await group.getByText("Việc cần làm", { exact: true }).click()
  await expect(tasks).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Tab")
  await page.keyboard.press("Space")
  await expect(group.getByRole("checkbox", { name: "Ghi chú" })).toHaveAttribute("aria-checked", "true")
})

test("checkbox-group: dọc cách 12 px, ngang cách 16 px", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const gaps = (id: string, axis: "x" | "y") =>
    sec(page, id)
      .locator("[data-slot=checkbox-group] > *")
      .evaluateAll(
        (els, a) => {
          const r = els.map((e) => e.getBoundingClientRect())
          return r.slice(1).map((b, i) => Math.round(a === "y" ? b.top - r[i].bottom : b.left - r[i].right))
        },
        axis
      )
  expect(await gaps("vertical", "y")).toEqual([12, 12, 12, 12])
  const items = sec(page, "horizontal").locator("[data-slot=field-item]")
  const x = await items.evaluateAll((els) => {
    const r = els.map((e) => e.getBoundingClientRect())
    return r.slice(1).map((b, i) => [Math.round(b.left - r[i].right), b.top === r[i].top])
  })
  expect(x).toEqual([
    [16, true],
    [16, true],
  ])
})

test("checkbox-group: size sm, md ô 16, 20 px; nhãn 14, 16 px; gợi ý 12, 14 px; mô tả mục cùng cỡ nhãn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const got = await sec(page, "size")
    .locator("[data-slot=checkbox-group]")
    .evaluateAll((gs) =>
      gs.map((g) => [
        g.querySelector("[data-slot=checkbox]")!.getBoundingClientRect().width,
        getComputedStyle(g.querySelector("[data-slot=field-item] [data-slot=field-label]")!).fontSize,
        getComputedStyle(g.querySelector(":scope > [data-slot=field-description]")!).fontSize,
      ])
    )
  expect(got).toEqual([
    [16, "14px", "12px"],
    [20, "16px", "14px"],
  ])
  const item = sec(page, "description").locator("[data-slot=field-item]").first()
  const fs = await item.evaluate((e) =>
    ["field-label", "field-description"].map((s) => getComputedStyle(e.querySelector(`[data-slot=${s}]`)!).fontSize)
  )
  expect(fs).toEqual(["14px", "14px"])
})

test("checkbox-group: invalid đặt lỗi mọi ô và hiện FieldError; disabled khoá mọi ô", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const inv = sec(page, "invalid").getByRole("checkbox")
  await expect(inv).toHaveCount(3)
  for (const b of await inv.all()) await expect(b).toHaveAttribute("aria-invalid", "true")
  await expect(sec(page, "invalid").getByText("Chọn ít nhất một chủ đề.", { exact: true })).toBeVisible()
  const dis = sec(page, "disabled").getByRole("checkbox")
  for (const b of await dis.all()) await expect(b).toHaveAttribute("aria-disabled", "true")
  await dis.first().click({ force: true })
  await expect(dis.first()).toHaveAttribute("aria-checked", "false")
})

test("checkbox-group: Chọn tất cả (parent) chuyển một phần, tất cả, bỏ hết", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const s = sec(page, "select-all")
  const all = s.getByRole("checkbox", { name: "Chọn tất cả" })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await all.click()
  for (const n of ["Website", "Ứng dụng iOS", "Ứng dụng Android"])
    await expect(s.getByRole("checkbox", { name: n })).toHaveAttribute("aria-checked", "true")
  await all.click()
  await expect(s.getByRole("checkbox", { name: "Website" })).toHaveAttribute("aria-checked", "false")
})

test("checkbox-group: trong form báo lỗi khi chưa chọn, lưu giá trị mảng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const s = sec(page, "form")
  await s.getByRole("button", { name: "Lưu" }).click()
  await expect(s.getByText("Chọn ít nhất một chủ đề.", { exact: true })).toBeVisible()
  await s.getByRole("checkbox", { name: "Lập trình" }).click()
  await s.getByRole("checkbox", { name: "Thiết kế" }).click()
  await s.getByRole("button", { name: "Lưu" }).click()
  await expect(s.getByText("Đã lưu: code, design")).toBeVisible()
})

test("checkbox-group: xếp ngang rộng bằng hàng ô (gợi ý không kéo rộng nhóm), như Figma", async ({ page }) => {
  await page.goto("/review/checkbox-group")
  await page.waitForLoadState("networkidle")
  for (const g of await page.locator("#horizontal [data-slot=checkbox-group]").all()) {
    const w = await g.evaluate((e) => {
      const items = [...e.querySelectorAll(":scope > [data-slot=field-item]")].map((x) => x.getBoundingClientRect())
      return { group: e.getBoundingClientRect().width, row: items[items.length - 1].right - items[0].left }
    })
    expect(Math.abs(w.group - w.row)).toBeLessThan(1)
  }
})

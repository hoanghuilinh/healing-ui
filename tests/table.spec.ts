import { expect, test } from "@playwright/test"

// Table (docs/mapping/table.md): cao ô theo size Figma, tiêu đề th scope col, sắp xếp có aria-sort, chọn hàng có
// aria-selected và nền bg-selected, chọn tất cả lưng chừng, khung cuộn có tên.

const PAGE = "/docs/components/table"

test("table: cỡ, tiêu đề, khung cuộn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const heights: Record<string, [number, number]> = { xs: [32, 48], sm: [40, 64], md: [44, 72] }
  for (const [size, [head, cell]] of Object.entries(heights)) {
    const table = page.getByRole("table", { name: `Hoá đơn, cỡ ${size}` })
    expect((await table.getByRole("columnheader").first().boundingBox())!.height).toBe(head)
    expect((await table.getByRole("cell").first().boundingBox())!.height).toBe(cell)
    // Ô hai dòng chữ (tên và dòng phụ) vẫn đúng chiều cao đó.
    const name = table.getByRole("rowheader").first()
    await name.evaluate((el) => el.append(document.createElement("br"), "Dòng phụ"))
    expect((await name.boundingBox())!.height).toBe(cell)
  }
  await expect(page.getByRole("table", { name: "Hoá đơn", exact: true }).getByRole("columnheader").first()).toHaveAttribute(
    "scope",
    "col"
  )
  await expect(page.getByRole("region", { name: "Hoá đơn", exact: true })).toHaveAttribute("tabindex", "0")
  const radius = await page
    .getByRole("region", { name: "Hoá đơn", exact: true })
    .evaluate((el) => getComputedStyle(el.parentElement!).borderRadius)
  expect(radius).toBe("12px")
})

test("table: chọn hàng và sắp xếp", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const table = page.getByRole("table", { name: "Thành viên nhóm" })
  const all = table.getByRole("checkbox", { name: "Chọn tất cả" })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  const chi = table.getByRole("row").filter({ hasText: "Lê Chi" })
  await expect(chi).toHaveAttribute("aria-selected", "true")
  const bg = await chi.evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(bg).not.toBe("rgba(0, 0, 0, 0)")

  await all.click()
  await expect(all).toHaveAttribute("aria-checked", "true")
  await expect(table.locator("tbody tr[aria-selected=true]")).toHaveCount(4)

  const head = table.getByRole("columnheader", { name: "Số việc" })
  await expect(head).toHaveAttribute("aria-sort", "none")
  await head.getByRole("button").click()
  await expect(head).toHaveAttribute("aria-sort", "descending")
  await expect(table.locator("tbody tr").first()).toContainText("Lê Chi")
  await head.getByRole("button").click()
  await expect(head).toHaveAttribute("aria-sort", "ascending")
  await expect(table.locator("tbody tr").first()).toContainText("Trần Bình")
})

test("table: số đo theo Figma (checkbox 20 cách chữ 12, kẻ dưới phía trong, nền tiêu đề divider)", async ({ page }) => {
  await page.goto("/review/table")
  await page.waitForLoadState("networkidle")
  const row = page.locator("#text tr").last()
  const box = await row.locator("[role=checkbox]").boundingBox()
  expect(box!.width).toBe(20)
  const text = await row.getByText("Text", { exact: true }).boundingBox()
  expect(Math.round(text!.x - (box!.x + box!.width))).toBe(12)
  expect((await row.boundingBox())!.height).toBe(72)
  const shadow = await row.locator("td").last().evaluate((el) => getComputedStyle(el).boxShadow)
  expect(shadow).toContain("inset")

  await page.goto("/review/table-head")
  await page.waitForLoadState("networkidle")
  const th = page.locator("#h-check th").last()
  expect((await th.boundingBox())!.height).toBe(44)

  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const head = page.getByRole("table", { name: "Hoá đơn", exact: true }).getByRole("columnheader").first()
  const bg = await head.evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(bg).not.toBe("rgba(0, 0, 0, 0)")
})

test("table: lead action radio md 20 (chọn một hàng), Switch sm 36 × 20", async ({ page }) => {
  await page.goto("/docs/components/table")
  await page.waitForLoadState("networkidle")
  const table = page.getByRole("table", { name: "Gói dịch vụ" })
  const radios = page.getByRole("radio", { name: /Chọn gói/ })
  const box = await radios.first().boundingBox()
  expect([box!.width, box!.height]).toEqual([20, 20])
  const sw = await table.getByRole("switch").first().boundingBox()
  expect([sw!.width, sw!.height]).toEqual([36, 20])
  await page.getByRole("radio", { name: "Chọn gói Doanh nghiệp" }).click()
  await expect(page.getByRole("radio", { name: "Chọn gói Doanh nghiệp" })).toBeChecked()
  await expect(page.getByRole("radio", { name: "Chọn gói Nhóm" })).not.toBeChecked()
})

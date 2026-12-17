import { expect, test } from "@playwright/test"

// List (docs/mapping/list.md): cao dòng theo Figma; ul role list; liên kết có tên gồm giá trị; selected; disabled.

const PAGE = "/docs/components/list"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("list: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  const rows = await section(page, "basic")
    .locator("[data-slot=list-item-row]")
    .evaluateAll((els) => els.map((e) => [Math.round(e.getBoundingClientRect().height), getComputedStyle(e).paddingLeft]))
  expect(rows[0]).toEqual([40, "10px"])
  // Hai dòng: sm 50, md 62.
  const two = await section(page, "size")
    .locator("[data-slot=list] > li:first-child [data-slot=list-item-row]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(two).toEqual([50, 62])
  const icon = await section(page, "size")
    .locator("[data-slot=list-item-media] svg")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(icon).toEqual([16, 16, 20, 20])
})

test("list: vai trò, tên, selected, disabled", async ({ page }) => {
  await page.goto(PAGE)
  const basic = section(page, "basic")
  await expect(basic.getByRole("list")).toBeVisible()
  await expect(basic.getByRole("listitem")).toHaveCount(4)
  const lang = basic.getByRole("link", { name: "Ngôn ngữ Tiếng Việt" })
  await expect(lang).toHaveAttribute("aria-current", "true")
  await expect(lang.locator("[data-slot=list-item-title]")).toHaveCSS("font-weight", "600")
  const sso = section(page, "size").getByRole("button", { name: /Đăng nhập một lần \(sm\)/ })
  await expect(sso).toHaveAttribute("aria-disabled", "true")
  // Dòng có hành động: không bấm cả dòng, nút riêng có tên.
  await expect(section(page, "actions").getByRole("button", { name: "Sửa Hoàng Linh" })).toBeVisible()
  await expect(section(page, "actions").locator("[data-slot=list-item-row]").first()).not.toHaveAttribute("role", /.+/)
})

test("list: cell (iOS) đo theo Figma, ListGroup nối tên", async ({ page }) => {
  await page.goto(PAGE)
  const cell = section(page, "cell")
  const list = cell.getByRole("list", { name: "Chung" })
  await expect(list).toHaveAccessibleDescription("Thông báo đẩy cần bật quyền trong cài đặt của máy.")
  await expect(list).toHaveCSS("border-radius", "12px")
  const rows = await cell
    .locator("[data-slot=list-item-row]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(rows).toEqual([44, 62, 44])
  const tile = cell.locator("[data-slot=list-item-media]").first()
  expect(await tile.evaluate((e) => [e.getBoundingClientRect().width, e.querySelector("svg")!.getBoundingClientRect().width])).toEqual([30, 18])
  // Kẻ dưới bắt đầu sau ô icon (12 + 30 + 10); dòng cuối không kẻ.
  const after = await cell
    .locator("[data-slot=list-item-row]")
    .evaluateAll((els) => els.map((e) => [getComputedStyle(e, "::after").left, getComputedStyle(e, "::after").display]))
  expect(after[0]).toEqual(["52px", "block"])
  expect(after[2][1]).toBe("none")
  await expect(cell.locator("[data-slot=list-item-title]").first()).toHaveCSS("font-weight", "400")
})

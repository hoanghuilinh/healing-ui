import { expect, test } from "@playwright/test"

// Tabs (docs/mapping/tabs.md): role tablist, mũi tên đổi tab và panel, bỏ qua tab tắt; đo theo Figma
// (cao theo size, line gạch 2 px, line-filled cao 44, track rãnh padding 4), dọc dùng mũi tên xuống.

const PAGE = "/docs/components/tabs"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("tabs: đo size và type", async ({ page }) => {
  await page.goto(PAGE)
  const heights = await section(page, "size")
    .getByRole("tablist")
    .evaluateAll((els) => els.map((e) => (e.querySelector("[role=tab]") as HTMLElement).offsetHeight))
  expect(heights).toEqual([32, 36, 40])
  const type = section(page, "type")
  const m = await type.getByRole("tablist").evaluateAll((els) =>
    els.map((l) => {
      const tab = l.querySelector("[role=tab][aria-selected=true]") as HTMLElement
      return { h: tab.offsetHeight, under: getComputedStyle(tab).borderBottomWidth, pad: getComputedStyle(l).paddingTop }
    })
  )
  // pill-brand, pill-gray, line, line-filled-brand, line-filled-gray, line-outline, track, track-compact
  expect(m.map((x) => x.h)).toEqual([36, 36, 36, 44, 44, 44, 36, 36])
  expect(m[2].under).toBe("2px")
  expect(m[6].pad).toBe("4px")
})

test("tabs: phím, panel, tab tắt, dọc", async ({ page }) => {
  await page.goto(PAGE)
  const basic = section(page, "basic")
  await basic.getByRole("tab", { name: "Tổng quan" }).focus()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await expect(basic.getByRole("tab", { name: "Thành viên" })).toHaveAttribute("aria-selected", "true")
  await expect(basic.getByRole("tabpanel")).toHaveText("8 người có quyền chỉnh sửa dự án.")

  const dis = section(page, "disabled")
  await expect(dis.getByRole("tab", { name: "Thanh toán" })).toHaveAttribute("aria-disabled", "true")

  const vertical = section(page, "vertical").getByRole("tablist").first()
  await expect(vertical).toHaveAttribute("aria-orientation", "vertical")
  await vertical.getByRole("tab", { name: "Hồ sơ" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(vertical.getByRole("tab", { name: "Bảo mật" })).toBeFocused()
})

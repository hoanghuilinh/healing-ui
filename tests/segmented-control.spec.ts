import { expect, test } from "@playwright/test"

// Segmented control (docs/mapping/segmented-control.md): đo theo Figma (thanh 32 đến 44, mục tối thiểu 80, padding 2),
// role radiogroup, mũi tên đổi lựa chọn, mục tắt bị bỏ qua, chia đều khi w-full.

const PAGE = "/docs/components/segmented-control"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("segmented control: cao theo size, mục tối thiểu 80, chọn có chữ đậm", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const groups = section(page, "size").getByRole("radiogroup")
  await expect(groups).toHaveCount(4)
  const m = await groups.evaluateAll((els) =>
    els.map((g) => {
      const items = [...g.querySelectorAll("[data-slot=segmented-control-item]")] as HTMLElement[]
      return {
        h: (g as HTMLElement).offsetHeight,
        pad: getComputedStyle(g).paddingTop,
        minW: Math.min(...items.map((i) => i.offsetWidth)),
        weights: items.map((i) => getComputedStyle(i).fontWeight),
      }
    })
  )
  expect(m.map((x) => x.h)).toEqual([32, 36, 40, 44])
  expect(m[0].pad).toBe("2px")
  expect(m[0].minW).toBeGreaterThanOrEqual(80)
  expect(m[0].weights).toEqual(["600", "500", "500"])
  const icon = section(page, "icon").getByRole("radio", { name: "Lưới" }).last()
  expect(await icon.evaluate((e) => [(e as HTMLElement).offsetWidth, (e as HTMLElement).offsetHeight])).toEqual([34, 34])
})

test("segmented control: mũi tên đổi lựa chọn, bỏ qua mục tắt, chia đều", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = section(page, "disabled").getByRole("radiogroup")
  await group.getByRole("radio", { name: "Ngày" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "Tuần" })).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "Ngày" })).toHaveAttribute("aria-checked", "true")
  await expect(group.getByRole("radio", { name: "Năm" })).toHaveAttribute("aria-disabled", "true")

  const fill = section(page, "fill").locator("[data-slot=segmented-control-item]")
  const widths = await fill.evaluateAll((els) => els.map((e) => Math.round((e as HTMLElement).getBoundingClientRect().width)))
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1)
  expect(widths[0]).toBeGreaterThan(150)
})

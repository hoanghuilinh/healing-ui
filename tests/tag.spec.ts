import { expect, test } from "@playwright/test"

// Tag (docs/mapping/tag.md): cao, bo, padding theo size Figma; nút X có tên, xoá chuyển focus; nhóm là list.

const PAGE = "/docs/components/tag"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("tag: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "size")
    .locator("[data-slot=tag]")
    .evaluateAll((els) =>
      els.map((e) => {
        const cs = getComputedStyle(e)
        return [Math.round(e.getBoundingClientRect().height), cs.borderTopLeftRadius, cs.paddingLeft, cs.paddingRight, cs.fontSize]
      })
    )
  expect(m).toEqual([
    [20, "6px", "6px", "6px", "12px"],
    [20, "6px", "6px", "2px", "12px"],
    [24, "8px", "8px", "8px", "14px"],
    [24, "8px", "8px", "4px", "14px"],
    [28, "10px", "10px", "10px", "14px"],
    [28, "10px", "10px", "4px", "14px"],
  ])
  const avatarTag = section(page, "leading").locator("[data-slot=tag]").nth(2)
  await expect(avatarTag).toHaveCSS("padding-left", "4px")
})

test("tag: xoá, focus, nhóm", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = section(page, "removable").getByRole("list", { name: "Kỹ năng đã chọn" })
  await expect(group.getByRole("listitem")).toHaveCount(6)
  const figma = group.getByRole("button", { name: "Remove Figma" })
  await figma.focus()
  await page.keyboard.press("Delete")
  await expect(group.getByRole("listitem")).toHaveCount(5)
  // Focus sang thẻ kế tiếp (Hệ thống thiết kế).
  await expect(group.getByRole("button", { name: "Remove Hệ thống thiết kế" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(group.getByRole("listitem")).toHaveCount(4)
  await expect(section(page, "state").getByRole("button")).toHaveCount(0)
  await expect(section(page, "state").locator("[data-invalid] svg").first()).toBeVisible()
})

test("tag: icon cảnh báo invalid 12 ở sm, md, 16 ở lg", async ({ page }) => {
  await page.goto("/review/tag")
  await page.waitForLoadState("networkidle")
  const sizes = await page
    .locator("#states [data-invalid] svg")
    .evaluateAll((els) => els.filter((e) => !e.closest("button")).map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(sizes).toEqual([12, 12, 16])
})

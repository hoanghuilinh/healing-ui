import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { standOn } from "./stand-on"

// Tag (docs/mapping/tag.md): cao, bo, padding theo size Figma; nút X có tên, xoá chuyển focus; nhóm là list.

const PAGE = "/docs/components/tag"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("tag: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const m = await section(page, "size")
    .locator("[data-slot=tag]")
    .evaluateAll((els) =>
      els.map((e) => {
        const cs = getComputedStyle(e)
        // Đệm của Figma tính từ mép ngoài, đã gồm viền 1 px.
        const pad = (side: "Left" | "Right") => parseFloat(cs[`padding${side}`]) + parseFloat(cs[`border${side}Width`])
        return [Math.round(e.getBoundingClientRect().height), cs.borderTopLeftRadius, pad("Left"), pad("Right"), cs.fontSize]
      })
    )
  expect(m).toEqual([
    [20, "6px", 6, 6, "12px"],
    [20, "6px", 6, 2, "12px"],
    [24, "8px", 8, 8, "14px"],
    [24, "8px", 8, 4, "14px"],
    [28, "10px", 10, 10, "14px"],
    [28, "10px", 10, 4, "14px"],
  ])
  const avatarTag = section(page, "leading").locator("[data-slot=tag]").nth(2)
  await expect(avatarTag).toHaveCSS("padding-left", "3px")
})

test("tag: xoá, focus, nhóm", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const group = section(page, "removable").getByRole("list", { name: "Kỹ năng đã chọn" })
  await expect(group.getByRole("listitem")).toHaveCount(6)
  const figma = group.getByRole("button", { name: "Remove Figma" })
  await standOn(figma)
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
  await ready(page)
  const sizes = await page
    .locator("#states [data-invalid] svg")
    .evaluateAll((els) => els.filter((e) => !e.closest("button")).map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(sizes).toEqual([12, 12, 16])
})

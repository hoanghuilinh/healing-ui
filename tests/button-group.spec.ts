import { expect, test } from "@playwright/test"

// Button group (docs/mapping/button-group.md): đo theo Figma (sm 36, md 40, viền nhóm, đường chia giữa mục, chỉ icon 40),
// stepper tắt nút trừ ở giá trị nhỏ nhất, pressed là aria-pressed, nút tách mở Menu.

const PAGE = "/docs/components/button-group"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("button group: đo size, đường chia, chỉ icon", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const groups = section(page, "size").locator("[data-slot=button-group]")
  await expect(groups).toHaveCount(2)
  const m = await groups.evaluateAll((els) =>
    els.map((g) => {
      const items = [...g.querySelectorAll("[data-slot=button-group-item]")] as HTMLElement[]
      return {
        role: g.getAttribute("role"),
        h: items[0].offsetHeight,
        pad: getComputedStyle(items[0]).paddingLeft,
        radius: getComputedStyle(g).borderTopLeftRadius,
        borders: items.map((i) => getComputedStyle(i, "::after").width),
      }
    })
  )
  expect(m[0]).toEqual({ role: "group", h: 36, pad: "12px", radius: "8px", borders: ["1px", "1px", "auto"] })
  expect(m[1].h).toBe(40)
  expect(m[1].pad).toBe("16px")
  const icon = section(page, "icon-only").locator("[data-slot=button-group-item]").first()
  expect(await icon.evaluate((e) => [(e as HTMLElement).offsetWidth, (e as HTMLElement).offsetHeight])).toEqual([40, 36])
})

test("button group: stepper, pressed, nút tách", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const stepper = section(page, "stepper")
  const minus = stepper.getByRole("button", { name: "Giảm" })
  await expect(minus).toBeDisabled()
  await stepper.getByRole("button", { name: "Tăng" }).click()
  await expect(stepper.locator("[data-slot=button-group-text]")).toHaveText("2")
  await expect(minus).toBeEnabled()

  const bold = section(page, "pressed").getByRole("button", { name: "In đậm" })
  await expect(bold).toHaveAttribute("aria-pressed", "true")
  await bold.click()
  await expect(bold).toHaveAttribute("aria-pressed", "false")

  await section(page, "split").getByRole("button", { name: "Định dạng khác" }).click()
  await expect(page.getByRole("menuitem", { name: "Xuất Excel" })).toBeVisible()
})

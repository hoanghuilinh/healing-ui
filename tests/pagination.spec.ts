import { expect, test } from "@playwright/test"

// Pagination (docs/mapping/pagination.md): cỡ ô theo Figma, aria-current, đổi trang, nút khoá ở trang đầu, cuối, bản mobile.

const PAGE = "/docs/components/pagination"

test("pagination: cỡ ô, trang hiện tại, đổi trang", async ({ page }) => {
  await page.goto(PAGE)
  const nav = page.getByRole("navigation", { name: "Pagination", exact: true })
  const one = nav.getByRole("button", { name: "Page 1", exact: true })
  await expect(one).toHaveAttribute("aria-current", "page")
  await expect(one).toHaveCSS("height", "32px")
  await expect(one).toHaveCSS("border-radius", "8px")
  await expect(one).toHaveCSS("font-weight", "600")
  await expect(nav.getByRole("button", { name: "Previous" })).toBeDisabled()

  await nav.getByRole("button", { name: "Next" }).click()
  await expect(nav.getByRole("button", { name: "Page 2", exact: true })).toHaveAttribute("aria-current", "page")
  await expect(one).not.toHaveAttribute("aria-current", "page")
  await expect(nav.getByRole("button", { name: "Previous" })).toBeEnabled()

  const card = page.getByRole("navigation", { name: "Pagination (thẻ)" })
  await expect(card.getByRole("button", { name: "Page 4", exact: true })).toHaveCSS("height", "36px")
  const compact = page.getByRole("navigation", { name: "Pagination (gọn, số trang)" })
  await expect(compact.getByRole("button", { name: "Page 1", exact: true })).toHaveCSS("height", "28px")
  await compact.getByRole("button", { name: "Last page" }).click()
  await expect(compact.getByRole("button", { name: "Page 10", exact: true })).toHaveAttribute("aria-current", "page")
  await expect(compact.getByRole("button", { name: "Next page" })).toBeDisabled()
})

test("pagination: bản gọn range, mobile", async ({ page }) => {
  await page.goto(PAGE)
  const range = page.getByRole("navigation", { name: "Pagination (gọn, phạm vi)" })
  await expect(range.locator("[data-slot=pagination-details]")).toHaveText("1–50 of 100")
  await range.getByRole("button", { name: "Next page" }).click()
  await expect(range.locator("[data-slot=pagination-details]")).toHaveText("51–100 of 100")

  await page.setViewportSize({ width: 375, height: 800 })
  const nav = page.getByRole("navigation", { name: "Pagination", exact: true })
  await expect(nav.getByText("Page 1 of 10")).toBeVisible()
  await expect(nav.getByRole("list")).toBeHidden()
  await nav.getByRole("button", { name: "Next page" }).click()
  await expect(nav.getByText("Page 2 of 10")).toBeVisible()
})

import { expect, test } from "@playwright/test"

// Pagination (docs/mapping/pagination.md): cỡ ô theo Figma, aria-current, đổi trang, nút khoá ở trang đầu, cuối, bản mobile.

const PAGE = "/docs/components/pagination"

test("pagination: cỡ ô, trang hiện tại, đổi trang", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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
  // Figma card-default: ô số xs (32), nút Button sm.
  await expect(card.getByRole("button", { name: "Page 4", exact: true })).toHaveCSS("height", "32px")
  const compact = page.getByRole("navigation", { name: "Pagination (gọn, số trang)" })
  await expect(compact.getByRole("button", { name: "Page 1", exact: true })).toHaveCSS("height", "28px")
  await compact.getByRole("button", { name: "Last page" }).click()
  await expect(compact.getByRole("button", { name: "Page 10", exact: true })).toHaveAttribute("aria-current", "page")
  await expect(compact.getByRole("button", { name: "Next page" })).toBeDisabled()
})

test("pagination: bản gọn range, mobile", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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

test("pagination: nhóm nút liền, nâng cao", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("navigation", { name: "Pagination (nhóm nút)" })
  const content = group.locator("[data-slot=pagination-content]")
  await expect(content).toHaveAttribute("data-variant", "group")
  const prev = group.getByRole("button", { name: "Previous" })
  // Figma .Pagination button group base: cao 36, khoá thì mờ 50%, chữ có lề 2 như Button (Previous rộng 111 ở Figma).
  await expect(prev).toHaveCSS("height", "36px")
  await expect(prev).toHaveAttribute("aria-disabled", "true")
  await expect(prev).toHaveCSS("opacity", "0.5")
  const one = group.getByRole("button", { name: "Page 1", exact: true })
  await expect(one).toHaveCSS("width", "36px")
  await group.getByRole("button", { name: "Next" }).click()
  await expect(group.getByRole("button", { name: "Page 2", exact: true })).toHaveAttribute("aria-current", "page")
  await expect(prev).not.toHaveAttribute("aria-disabled", "true")

  const adv = page.getByRole("navigation", { name: "Pagination (nâng cao)" })
  // Ô số xs (32), nút icon sm (36).
  await expect(adv.getByRole("button", { name: "Page 1", exact: true })).toHaveCSS("height", "32px")
  await expect(adv.getByRole("button", { name: "Last page" })).toHaveCSS("height", "36px")
  const input = adv.getByRole("textbox", { name: "Page number" })
  await input.fill("7")
  await input.press("Enter")
  await expect(adv.getByRole("button", { name: "Page 7", exact: true })).toHaveAttribute("aria-current", "page")
})

test("pagination: hover ô hiện tại, chữ phạm vi Regular", async ({ page }) => {
  await page.goto("/review/pagination")
  await page.waitForLoadState("networkidle")
  // Chữ phạm vi bản gọn: Regular (Figma Text sm/Regular).
  await expect(page.locator("#compact [data-slot=pagination-details]").first()).toHaveCSS("font-weight", "400")
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const brand = page.getByRole("navigation", { name: "Pagination (brand)" }).getByRole("button", { name: "Page 1", exact: true })
  const before = await brand.evaluate((e) => getComputedStyle(e).backgroundColor)
  await brand.hover()
  await expect.poll(() => brand.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe(before)
})

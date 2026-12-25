import { expect, test } from "@playwright/test"

// Hành vi Rating: tên đọc câu đầy đủ, tô theo phần trăm; RatingInput: radiogroup, mũi tên đổi giá trị, field lỗi.
const PAGE = "/docs/components/rating"

test("rating: tên đọc và phần tô lẻ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const r = page.getByRole("img", { name: "Rated 4.3 out of 5, 2,184 reviews" })
  await expect(r).toBeVisible()
  const width = await r.locator("[data-slot=rating-fill]").evaluate((el) => el.style.width)
  expect(width).toBe("86%")
  // Sao md 20 px.
  expect((await r.locator("svg").first().boundingBox())?.width).toBe(20)
})

test("rating input: radio, mũi tên, vùng bấm 24", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("radiogroup", { name: "Rate this product (md)" })
  await expect(group.getByRole("radio", { name: "3 stars" })).toBeChecked()
  expect((await group.getByRole("radio", { name: "1 star" }).boundingBox())?.width).toBe(24)
  await group.getByRole("radio", { name: "3 stars" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "4 stars" })).toBeChecked()
  await group.getByRole("radio", { name: "2 stars" }).click()
  await expect(group.getByRole("radio", { name: "2 stars" })).toBeChecked()
  await expect(page.getByRole("radiogroup", { name: "Rate this product (invalid)" })).toHaveAttribute("aria-invalid", "true")
})

test("rating field: nhãn, chữ diễn giải, lỗi mất khi chấm", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const groups = page.getByRole("radiogroup", { name: "Product quality" })
  await expect(groups).toHaveCount(2)
  const invalid = groups.nth(1)
  await expect(page.getByText("Pick at least 1 star to submit your review.", { exact: true })).toBeVisible()
  await invalid.getByRole("radio", { name: "5 stars" }).click()
  await expect(page.getByText("Pick at least 1 star to submit your review.", { exact: true })).toHaveCount(0)
  await expect(page.locator("[data-slot=field]").nth(1).getByText("Excellent")).toBeVisible()
})

test("rating scale: radio, mũi tên, chữ hai đầu, tên mặt cảm xúc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nps = page.getByRole("radiogroup", { name: "How likely are you to recommend Healing UI to a colleague?" })
  await expect(nps.getByRole("radio")).toHaveCount(11)
  await expect(nps.getByRole("radio", { name: "8" })).toBeChecked()
  await expect(nps).toHaveAccessibleDescription(/Not at all likely/)
  expect((await nps.getByRole("radio", { name: "0", exact: true }).boundingBox())?.width).toBe(28)
  await nps.getByRole("radio", { name: "8" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(nps.getByRole("radio", { name: "9" })).toBeChecked()
  const faces = page.getByRole("radiogroup", { name: "How was your experience today?" })
  await expect(faces.getByRole("radio", { name: "Good" })).toBeChecked()
  await faces.getByRole("radio", { name: "Amazing" }).click()
  await expect(faces.getByRole("radio", { name: "Amazing" })).toBeChecked()
})

test("rating: sao rỗng viền fg-quaternary, mặt cảm xúc cách 8 (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const r = page.getByRole("img", { name: "Rated 4.3 out of 5, 2,184 reviews" })
  const emptyPath = r.locator("svg path").first()
  expect(await emptyPath.evaluate((el) => getComputedStyle(el).strokeWidth)).toBe("1px")
  expect(await emptyPath.evaluate((el) => getComputedStyle(el).stroke)).not.toBe("none")
  // Lớp rỗng cắt bỏ phần đã tô.
  expect(await r.locator("svg").first().evaluate((el) => (el.parentElement as HTMLElement).style.clipPath)).toBe(
    "inset(0px 0px 0px 86%)"
  )
  const faces = page.getByRole("radiogroup", { name: "How was your experience today?" })
  const a = await faces.getByRole("radio", { name: "Terrible" }).boundingBox()
  const b = await faces.getByRole("radio", { name: "Bad", exact: true }).boundingBox()
  expect(Math.round(b!.x - (a!.x + a!.width))).toBe(8)
})

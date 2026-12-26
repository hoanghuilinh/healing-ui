import { expect, test } from "@playwright/test"

// Hành vi Tour: mở thì focus vào Next, đi tới lui, neo cạnh đích, Esc trả focus về đích, Done gọi onFinish.
const PAGE = "/docs/components/tour"

test("tour: focus vào Next, đi tới lui, khung 320 neo dưới đích", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Bắt đầu tour" }).click()
  const tour = page.getByRole("dialog", { name: "Tìm nhanh" })
  await expect(tour).toBeVisible()
  await expect(tour).toHaveAccessibleDescription(/Gõ tên đơn/)
  await expect(tour.getByRole("button", { name: "Next" })).toBeFocused()
  await expect(tour).toContainText("1 of 3")
  await expect(tour.getByRole("button", { name: "Back" })).toHaveCount(0)
  await expect.poll(async () => (await tour.boundingBox())?.width).toBe(320)
  const target = await page.locator("#tour-search").boundingBox()
  const box = await tour.boundingBox()
  expect(box!.y).toBeGreaterThan(target!.y + target!.height)

  await page.keyboard.press("Enter")
  const step2 = page.getByRole("dialog", { name: "Bộ lọc" })
  await expect(step2).toContainText("2 of 3")
  await expect(step2.getByRole("button", { name: "Next" })).toBeFocused()
  await step2.getByRole("button", { name: "Back" }).click()
  await expect(page.getByRole("dialog", { name: "Tìm nhanh" })).toBeVisible()
  await expect(page.getByRole("button", { name: "Next" })).toBeFocused()
})

test("tour: Esc kết thúc, focus về phần tử đích; bấm ra ngoài không đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Bắt đầu tour" }).click()
  const tour = page.locator("[data-slot=tour]")
  await page.getByRole("button", { name: "Next" }).click()
  await page.mouse.click(5, 5)
  await expect(tour).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tour).toBeHidden()
  await expect(page.locator("#tour-filter")).toBeFocused()
})

test("tour: đích chỉ là chữ thì đóng xong focus về nút đã mở tour", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const opener = page.getByRole("button", { name: "side left" })
  await opener.focus()
  await page.keyboard.press("Enter")
  const tour = page.locator("[data-slot=tour]")
  await expect(tour.getByRole("button", { name: "Done" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(tour).toBeHidden()
  await expect(opener).toBeFocused()
})

test("tour: Done ở bước cuối gọi onFinish, Skip ẩn ở bước cuối", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Bắt đầu tour" }).click()
  await page.getByRole("button", { name: "Next" }).click()
  await page.getByRole("button", { name: "Next" }).click()
  const tour = page.getByRole("dialog", { name: "Xuất dữ liệu" })
  await expect(tour.getByRole("button", { name: "Skip" })).toHaveCount(0)
  await tour.getByRole("button", { name: "Done" }).click()
  await expect(tour).toBeHidden()
  await expect(page.getByText("Đã xem hết tour.", { exact: true })).toBeVisible()
})

test("tour: side left đặt khung bên trái đích", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "side left" }).click()
  const tour = page.locator("[data-slot=tour]")
  await expect(tour).toBeVisible()
  await expect(tour.locator("[data-slot=tour-arrow]")).toHaveAttribute("data-side", "left")
  const target = await page.locator("#tour-side-target").boundingBox()
  const box = await tour.boundingBox()
  expect(box!.x + box!.width).toBeLessThanOrEqual(target!.x)
})

test("tour spotlight: lớp phủ khoét sáng theo phần tử đích, không chặn chuột", async ({ page }) => {
  await page.goto("/docs/components/tour")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Xem với spotlight" }).click()
  const spot = page.locator("[data-slot=tour-spotlight]")
  await expect(spot).toBeVisible()
  await expect(spot).toHaveAttribute("aria-hidden", "true")
  const box = async (sel: string) => (await page.locator(sel).boundingBox())!
  await expect.poll(async () => Math.round((await box("[data-slot=tour-spotlight]")).x - (await box("#spot-search")).x)).toBe(-4)
  expect(await spot.evaluate((e) => getComputedStyle(e).pointerEvents)).toBe("none")
  await page.getByRole("button", { name: "Next" }).click()
  await expect.poll(async () => Math.round((await box("[data-slot=tour-spotlight]")).x - (await box("#spot-filter")).x)).toBe(-4)
  // Khung đổi neo theo bước: mũi tên chỉ vào giữa phần tử đích bước 2 (lỗi cũ: vẫn neo bước 1).
  await expect
    .poll(async () => {
      const arrow = await box("[data-slot=tour-arrow]")
      const target = await box("#spot-filter")
      return Math.abs(arrow.x + arrow.width / 2 - (target.x + target.width / 2)) < 4
    })
    .toBe(true)
  await page.keyboard.press("Escape")
  await expect(spot).toHaveCount(0)
})

test("tour Stable: mũi tên 12 xoay 45°, viền border-secondary, tâm nằm trên mép khung (Figma CS-121)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Bắt đầu tour" }).click()
  const tour = page.locator("[data-slot=tour]")
  const arrow = tour.locator("[data-slot=tour-arrow]")
  await expect(arrow).toHaveAttribute("data-side", "bottom")
  const css = await arrow.evaluate((el) => {
    const s = getComputedStyle(el)
    return { w: s.width, top: s.borderTopWidth, left: s.borderLeftWidth, color: s.borderTopColor, rotate: s.rotate }
  })
  expect(css).toMatchObject({ w: "12px", top: "1px", left: "1px", rotate: "45deg" })
  const ref = await page.evaluate(() => {
    const el = document.createElement("div")
    el.className = "border border-secondary"
    document.body.append(el)
    const c = getComputedStyle(el).borderTopColor
    el.remove()
    return c
  })
  expect(css.color).toBe(ref)
  const a = (await arrow.boundingBox())!
  const box = (await tour.boundingBox())!
  // Hình vuông 12 xoay 45° có hộp bao 16.97: tâm trên mép trên khung, nhô ra 8.5.
  expect(Math.abs(a.y + a.height / 2 - box.y)).toBeLessThanOrEqual(1)
})

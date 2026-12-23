import { expect, test } from "@playwright/test"

test("Wheel picker: spinbutton, phím, bấm hàng lân cận", async ({ page }) => {
  await page.goto("/docs/components/wheel-picker")
  await page.waitForLoadState("networkidle")
  const time = page.getByRole("group", { name: "Time" })
  expect((await time.boundingBox())!.height).toBe(176)
  const hour = time.getByRole("spinbutton", { name: "Hour" })
  await expect(hour).toHaveAttribute("aria-valuetext", "10")
  await hour.focus()
  await page.keyboard.press("ArrowDown")
  await expect(hour).toHaveAttribute("aria-valuetext", "11")
  await page.keyboard.press("PageUp")
  await expect(hour).toHaveAttribute("aria-valuetext", "6")
  await page.keyboard.press("End")
  await expect(hour).toHaveAttribute("aria-valuetext", "12")
  const minute = time.getByRole("spinbutton", { name: "Minute" })
  const box = (await minute.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + 16)
  await expect(minute).toHaveAttribute("aria-valuetext", "28")
  await expect(page.getByText("Đã chọn 12:28 AM")).toBeVisible()
  const period = time.getByRole("spinbutton", { name: "Period" })
  await period.focus()
  await page.keyboard.press("ArrowDown")
  await expect(period).toHaveAttribute("aria-valuetext", "PM")
})

test("Wheel picker: lăn chuột đổi từng nấc, trang không cuộn theo; chỉ kéo bằng nút chính", async ({ page }) => {
  await page.goto("/docs/components/wheel-picker")
  await page.waitForLoadState("networkidle")
  const hour = page.getByRole("group", { name: "Time" }).getByRole("spinbutton", { name: "Hour" })
  await hour.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
  const scrollY = await page.evaluate(() => window.scrollY)
  const box = (await hour.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.wheel(0, 40)
  await expect(hour).toHaveAttribute("aria-valuetext", "11")
  await page.mouse.wheel(0, -40)
  await expect(hour).toHaveAttribute("aria-valuetext", "10")
  // Ở đầu cột vẫn không cuộn trang.
  await hour.focus()
  await page.keyboard.press("Home")
  await page.mouse.wheel(0, -120)
  await page.waitForTimeout(400)
  await expect(hour).toHaveAttribute("aria-valuetext", "1")
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)

  await page.mouse.down({ button: "right" })
  await page.mouse.move(x, y - 64, { steps: 4 })
  await page.mouse.up({ button: "right" })
  await expect(hour).toHaveAttribute("aria-valuetext", "1")
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 64, { steps: 4 })
  await page.mouse.up()
  await expect(hour).toHaveAttribute("aria-valuetext", "3")
})

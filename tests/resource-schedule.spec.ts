import { expect, test } from "@playwright/test"

// Resource schedule: kích thước Figma (header 40, hàng 64, cột tên 200 / 64), sự kiện theo giờ, chọn, cột hôm nay.

test("resource schedule: theo giờ, kích thước và chọn sự kiện", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto("/docs/components/resource-schedule")
  const rs = page.locator('[data-slot="resource-schedule"]').first()
  const table = rs.getByRole("table")
  await expect(table.getByRole("columnheader")).toHaveCount(9)
  await expect(table.getByRole("columnheader").nth(1)).toHaveText("9 AM")
  const head = await table.getByRole("columnheader").first().boundingBox()
  expect(head?.height).toBe(40)
  expect(head?.width).toBe(200)
  const ava = table.getByRole("rowheader").first()
  await expect(ava).toContainText("Ava Wright")
  expect((await ava.boundingBox())?.height).toBe(64)

  // Wireframe review 9:00 tới 10:30 trong 8 giờ: lệch trái 4, rộng 1.5 cột trừ 7.
  const ev = rs.getByRole("button", { name: /Wireframe review Ava Wright,/ })
  const cell = await table.getByRole("cell").first().boundingBox()
  const box = await ev.boundingBox()
  expect(Math.round(box!.x - cell!.x)).toBe(4)
  expect(Math.round(box!.width)).toBe(Math.round((cell!.width * 1.5) / 8 - 7))
  await expect(rs.locator('[data-slot="resource-schedule-now"]')).toBeAttached()

  await expect(async () => {
    await ev.click()
    await expect(ev).toHaveAttribute("aria-pressed", "true", { timeout: 1000 })
  }).toPass()
  await expect(
    rs.getByRole("button", { name: /Sprint planning Noah Kim,/ })
  ).toHaveAttribute("aria-pressed", "false")
})

test("resource schedule: theo ngày và mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto("/docs/components/resource-schedule")
  const rs = page.locator('[data-slot="resource-schedule"]').nth(1)
  const table = rs.getByRole("table")
  const today = table.locator('[role="columnheader"][aria-current="date"]')
  await expect(today).toHaveCount(1)
  await expect(today).toContainText("Thursday, October 8")
  const label = await table.getByRole("rowheader").first().boundingBox()
  expect(label?.width).toBe(64)
  await expect(table.getByRole("rowheader").first()).toContainText("Ava")
  // Bảng rộng hơn khung: cuộn ngang được.
  expect(await rs.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  await expect(
    rs.getByRole("button", { name: /Release week Noah Kim,/ })
  ).toBeVisible()
})

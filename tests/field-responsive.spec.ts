import { expect, test } from "@playwright/test"

// orientation="responsive": dọc dưới 768 px (tablet), ngang từ 768. Trước 16/12/2026 dùng sm: (không có trong theme) nên luôn dọc.
for (const slug of ["radio-group", "checkbox-group"]) {
  test(`${slug}: responsive dọc ở 375, ngang ở 1280`, async ({ page }) => {
    const dir = async () =>
      page
        .locator("#responsive")
        .locator("xpath=ancestor::section[1]")
        .locator("[data-slot=field-set], [role=radiogroup], [role=group]")
        .first()
        .evaluate((e) => getComputedStyle(e).flexDirection)
    await page.setViewportSize({ width: 375, height: 800 })
    await page.goto(`/docs/components/${slug}`)
    expect(await dir()).toBe("column")
    await page.setViewportSize({ width: 1280, height: 800 })
    await expect.poll(dir).toBe("row")
  })
}

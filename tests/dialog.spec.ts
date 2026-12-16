import { expect, test } from "@playwright/test"

// Hành vi Dialog (docs/mapping/dialog.md): role dialog có tên, focus vào ô đầu, Tab giữ trong hộp thoại, Esc đóng và trả focus;
// rộng theo size; khung kính padding 4, bo 20, bên trong bo 16; nút X Close button 24 px cách góc 16.

const PAGE = "/docs/components/dialog"

test("dialog: mở có tên, focus vào ô đầu, Esc đóng và trả focus về nút", async ({ page }) => {
  await page.goto(PAGE)
  const trigger = page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Đổi tên dự án" })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription("Tên mới hiện cho mọi thành viên của dự án.")
  await expect(dialog.getByRole("textbox", { name: "Tên dự án" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("dialog: Tab chỉ đi trong hộp thoại; nút Huỷ và nút X đóng", async ({ page }) => {
  await page.goto(PAGE)
  const trigger = page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Đổi tên dự án" })
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab")
    // Base UI đưa focus từ chốt chặn (focus guard) về đầu hộp thoại sau một nhịp: đợi bằng poll.
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))).toBe(true)
  }
  await dialog.getByRole("button", { name: "Huỷ" }).click()
  await expect(dialog).toBeHidden()
  await trigger.click()
  await dialog.getByRole("button", { name: "Close" }).click()
  await expect(dialog).toBeHidden()
})

test("dialog: rộng theo size, khung kính và nút X theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  const W: Record<string, number> = { sm: 384, md: 448, lg: 576, xl: 768 }
  for (const size of ["sm", "md", "lg", "xl"]) {
    await page.locator('section[aria-labelledby="size"]').getByRole("button", { name: new RegExp(`^${size} `) }).click()
    const content = page.locator(`[data-slot=dialog-content][data-size=${size}]`)
    await expect(content).toBeVisible()
    // Đo bằng offset và style tính được: lúc mở có hiệu ứng scale 95% nên getBoundingClientRect chưa đúng cỡ thật.
    const m = await content.evaluate((el) => {
      const e = el as HTMLElement
      const cs = getComputedStyle(e)
      const inner = e.querySelector("[data-slot=dialog-container]") as HTMLElement
      const x = inner.querySelector("[data-slot=dialog-close][aria-label]") as HTMLElement
      const xs = getComputedStyle(x)
      return [e.offsetWidth, cs.paddingTop, cs.borderTopLeftRadius, getComputedStyle(inner).borderTopLeftRadius, x.offsetWidth, xs.right, xs.top]
    })
    expect(m).toEqual([W[size], "4px", "20px", "16px", 24, "16px", "16px"])
    await page.keyboard.press("Escape")
    await expect(content).toBeHidden()
  }
})

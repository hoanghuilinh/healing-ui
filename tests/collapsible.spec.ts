import { expect, test } from "@playwright/test"

// Collapsible (docs/mapping/collapsible.md): aria-expanded, mở đóng bằng chuột và phím, disabled.

const PAGE = "/docs/components/collapsible"

test("collapsible: mở đóng, aria, disabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Điều khoản thanh toán" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(page.getByText(/^Hoá đơn gửi ngày 1/)).toBeHidden()
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText(/^Hoá đơn gửi ngày 1/)).toBeVisible()
  await trigger.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")

  const files = page.getByRole("button", { name: "Tệp" })
  await expect(files).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText("hop-dong.pdf", { exact: true })).toBeVisible()

  const locked = page.getByRole("button", { name: "Tuỳ chọn nâng cao" })
  await locked.click({ force: true })
  await expect(locked).toHaveAttribute("aria-expanded", "false")
})

test("collapsible: aria-controls, trượt chiều cao", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Điều khoản thanh toán" })
  await trigger.click()
  const id = await trigger.getAttribute("aria-controls")
  expect(id).toBeTruthy()
  const panel = page.locator(`[id="${id}"]`)
  await expect(panel).toHaveAttribute("data-slot", "collapsible-content")
  // Xong trượt: cao bằng nội dung, có transition 200 ms.
  await expect(panel).toHaveCSS("transition-duration", "0.2s")
  await expect.poll(() => panel.evaluate((e) => Math.abs(e.getBoundingClientRect().height - e.scrollHeight))).toBeLessThan(1)
})

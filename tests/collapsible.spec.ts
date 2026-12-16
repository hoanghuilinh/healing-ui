import { expect, test } from "@playwright/test"

// Collapsible (docs/mapping/collapsible.md): aria-expanded, mở đóng bằng chuột và phím, disabled.

const PAGE = "/docs/components/collapsible"

test("collapsible: mở đóng, aria, disabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  const trigger = page.getByRole("button", { name: "Điều khoản thanh toán" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(page.getByText("Hoá đơn gửi ngày 1")).toBeHidden()
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText("Hoá đơn gửi ngày 1")).toBeVisible()
  await trigger.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")

  const files = page.getByRole("button", { name: "Tệp" })
  await expect(files).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText("hop-dong.pdf")).toBeVisible()

  const locked = page.getByRole("button", { name: "Tuỳ chọn nâng cao" })
  await locked.click({ force: true })
  await expect(locked).toHaveAttribute("aria-expanded", "false")
})

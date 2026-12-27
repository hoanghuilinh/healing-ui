import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Image upload: số đo Figma, chọn tệp, lỗi, gỡ ảnh", async ({ page }) => {
  await page.goto("/docs/components/image-upload")
  await ready(page)
  const status = page.locator("section[aria-labelledby=status] [data-slot=image-upload]")
  const first = status.first()
  const avatar = (await first.locator("[data-slot=avatar]").boundingBox())!
  const title = (await first.getByText("Title", { exact: true }).boundingBox())!
  expect(avatar.width).toBe(64)
  expect(Math.round(title.x - avatar.x - avatar.width)).toBe(20)
  await expect(status.nth(1).getByRole("button", { name: "Uploading..." })).toBeDisabled()
  await expect(status.nth(2).getByRole("button", { name: "Remove" })).toBeVisible()
  await expect(status.nth(3).getByRole("button", { name: "Upload" })).toHaveAccessibleDescription(
    "Image must be under 2 MB. Choose a smaller file.",
  )

  const profile = page.locator("section[aria-labelledby=profile-photo]")
  const chooser = page.waitForEvent("filechooser")
  await profile.getByRole("button", { name: "Upload" }).click()
  await (await chooser).setFiles({ name: "big.png", mimeType: "image/png", buffer: Buffer.alloc(3 * 1024 * 1024) })
  await expect(profile.getByRole("alert")).toHaveText("Ảnh phải nhỏ hơn 2 MB. Chọn ảnh khác.")
  await profile.getByRole("button", { name: "Remove" }).click()
  await expect(profile.getByRole("button", { name: "Remove" })).toHaveCount(0)
})

import { expect, test } from "@playwright/test"

// File upload (docs/mapping/file-upload.md): vùng thả là button mở hộp chọn tệp, cao theo size; chọn tệp thêm dòng;
// dòng lỗi có role alert, nút có tên kèm tên tệp.

const PAGE = "/docs/components/file-upload"

test("file upload: vùng thả, chọn tệp", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const drop = page.getByRole("button", { name: /Attachments Click to upload/ })
  await expect(drop).toBeVisible()
  expect((await drop.boundingBox())!.height).toBe(124)
  expect(await drop.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("dashed")
  const small = page.locator("#size").locator("xpath=following::button[@data-size='sm'][1]")
  expect((await small.boundingBox())!.height).toBe(64)

  const chooser = page.waitForEvent("filechooser")
  await drop.click()
  const fc = await chooser
  await fc.setFiles([{ name: "ghi-chu.txt", mimeType: "text/plain", buffer: Buffer.from("xin chào") }])
  const list = page.getByRole("list", { name: "Selected files" }).first()
  const row = list.getByRole("listitem").filter({ hasText: "ghi-chu.txt" })
  await expect(row).toBeVisible()
  await expect(row.getByRole("button", { name: "Cancel upload of ghi-chu.txt" }).or(row.getByRole("button", { name: "Remove ghi-chu.txt" }))).toBeVisible()

  await expect(page.locator("[data-invalid][data-slot=file-upload-dropzone]")).toHaveCount(1)
  await expect(page.locator("[data-slot=file-upload-dropzone]:disabled")).toHaveCount(1)
})

test("file upload: dòng tệp, lỗi, thử lại, xoá", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const list = page.getByRole("list", { name: "Selected files" }).first()
  const err = list.getByRole("listitem").filter({ hasText: "contract.docx" })
  // Nhiều tệp cùng tải: lời báo đọc riêng một mình vẫn nói được tệp nào.
  await expect(err.getByRole("alert")).toHaveText("contract.docx: Upload failed")
  await err.getByRole("button", { name: "Try again" }).click()
  await expect(err.getByRole("progressbar", { name: "Uploading contract.docx" })).toBeVisible()
  await err.getByRole("button", { name: "Cancel upload of contract.docx" }).click()
  await expect(list.getByRole("listitem").filter({ hasText: "contract.docx" })).toHaveCount(0)

  const statusList = page.getByRole("list", { name: "File statuses" })
  const errRow = statusList.getByRole("listitem").nth(2)
  expect(await errRow.evaluate((el) => getComputedStyle(el, "::after").boxShadow)).toContain("inset")
})

test("file upload: số đo dòng tệp theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const statusList = page.getByRole("list", { name: "File statuses" })
  const row = statusList.locator("[data-slot=file-upload-item][data-status=uploading]").first()
  // Icon cách chữ 8px (Figma Content gap 8); thanh tiến độ md cao 8; nhãn % cao 20.
  expect(await row.evaluate((el) => getComputedStyle(el).columnGap)).toBe("8px")
  await expect(row.locator("[data-slot=progress-track]")).toHaveCSS("height", "8px")
  const pct = row.locator("[data-slot=progress-value]").locator("xpath=..")
  expect((await pct.boundingBox())!.height).toBe(20)
  // Lỗi: icon tệp đỏ.
  const err = statusList.locator("[data-slot=file-upload-item][data-status=error]").first()
  const iconColor = await err.locator("svg").first().evaluate((el) => getComputedStyle(el).color)
  const okColor = await row.locator("svg").first().evaluate((el) => getComputedStyle(el).color)
  expect(iconColor).not.toBe(okColor)
})

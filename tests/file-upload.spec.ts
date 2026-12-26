import { expect, test, type Locator } from "@playwright/test"

import { hydrated } from "./hydrated"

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

test("file upload: nút thay tệp mở hộp chọn tệp, nhận tệp mới, chọn lại đúng tệp vừa rồi vẫn báo", async ({ page }) => {
  await page.goto(PAGE)
  await hydrated(page)
  const section = page.locator("section[aria-labelledby=replace]")
  const row = section.locator("[data-slot=file-upload-item]")
  const button = (name: string) => row.getByRole("button", { name, exact: true })
  const replace = button("Replace contract-v1.pdf")
  // Figma showReplace: nút 28 đứng trước nút xoá, cách nhau 4, cách nội dung 12.
  const [a, b, text] = [
    (await replace.boundingBox())!,
    (await button("Remove contract-v1.pdf").boundingBox())!,
    (await row.locator("> span").nth(-2).boundingBox())!,
  ]
  expect([a.width, a.height, b.width, b.height]).toEqual([28, 28, 28, 28])
  expect(b.x - (a.x + a.width)).toBe(4)
  expect(a.x - (text.x + text.width)).toBe(12)

  const pick = async (from: Locator, name: string) => {
    const chooser = page.waitForEvent("filechooser")
    await from.focus()
    await page.keyboard.press("Enter")
    const dialog = await chooser
    expect(dialog.isMultiple()).toBe(false)
    await expect(section.locator("input[type=file]")).toHaveAttribute("accept", ".pdf")
    await dialog.setFiles([{ name, mimeType: "application/pdf", buffer: Buffer.from("pdf") }])
  }
  /** Ô chọn tệp phải trống lại: còn giữ tên cũ thì trình duyệt không báo khi chọn đúng tệp đó lần nữa. */
  const empty = () => expect(row.locator("input[type=file]")).toHaveJSProperty("value", "")
  await pick(replace, "contract-v2.pdf")
  await expect(row).toHaveCount(1)
  await expect(row.getByRole("progressbar", { name: "Uploading contract-v2.pdf" })).toBeVisible()
  await empty()
  // Đang tải vẫn thay được; nút không mất focus.
  await expect(button("Replace contract-v2.pdf")).toBeFocused()
  await expect(button("Cancel upload of contract-v2.pdf")).toBeVisible()
  await expect(row.getByText("Complete")).toBeVisible()
  await pick(button("Replace contract-v2.pdf"), "contract-v2.pdf")
  await expect(row.getByRole("progressbar", { name: "Uploading contract-v2.pdf" })).toBeVisible()

  // Xoá thì vùng thả thế chỗ, chọn tệp thì dòng tệp thế chỗ: focus đi theo, không rơi về đầu trang.
  await button("Cancel upload of contract-v2.pdf").focus()
  await page.keyboard.press("Enter")
  // Tên của ô là tên nhóm: đứng ở vùng thả hay dòng tệp, trình đọc màn hình đều đọc "Signed contract".
  const drop = section.getByRole("group", { name: "Signed contract" }).getByRole("button", { name: /^Click to upload/ })
  await expect(drop).toBeFocused()
  await pick(drop, "contract-v3.pdf")
  await expect(button("Replace contract-v3.pdf")).toBeFocused()

  // replaceLabel thay cả tên nút.
  await page.goto("/review/long-text")
  const named = page.locator("[data-slot=file-upload-item]").first().getByRole("button", { name: "Đổi tệp", exact: true })
  await expect(named).toBeVisible()

  // Không có nút nào thì chữ rộng tới đệm 16 của dòng, không chừa chỗ trống cho nút.
  const bare = page.locator("[data-slot=file-upload-item]").nth(1)
  await expect(bare.getByRole("button")).toHaveCount(0)
  const [frame, inner] = [(await bare.boundingBox())!, (await bare.locator("> span").nth(1).boundingBox())!]
  expect(frame.x + frame.width - (inner.x + inner.width)).toBe(16)
})

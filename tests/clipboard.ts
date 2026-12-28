import type { BrowserContext, Page } from "@playwright/test"

// Bộ nhớ tạm trong test: đọc, ghi bằng phím ở một trang trống mở cạnh trang đang thử, như người dùng dán sang chỗ khác. Hỏi thẳng
// navigator.clipboard.readText thì chỉ chạy trên Chrome: Safari, Firefox hiện nút "Dán" chờ người dùng bấm.

/** Chrome chạy test không hỏi quyền được nên từ chối ghi; Safari, Firefox cho ghi ngay lúc bấm nút, không có quyền này. */
export async function allowCopy(context: BrowserContext) {
  if (context.browser()?.browserType().name() === "chromium")
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
}

async function onPad<T>(page: Page, work: (pad: Page) => Promise<T>) {
  const pad = await page.context().newPage()
  await pad.setContent("<textarea></textarea>")
  await pad.locator("textarea").focus()
  const result = await work(pad)
  await pad.close()
  return result
}

/** Chữ dán ra được từ bộ nhớ tạm. */
export const pasted = (page: Page) =>
  onPad(page, async (pad) => {
    await pad.keyboard.press("ControlOrMeta+v")
    return pad.locator("textarea").inputValue()
  })

/** Đưa chữ vào bộ nhớ tạm. */
export const copyText = (page: Page, text: string) =>
  onPad(page, async (pad) => {
    await pad.locator("textarea").fill(text)
    await pad.locator("textarea").selectText()
    await pad.keyboard.press("ControlOrMeta+c")
  })

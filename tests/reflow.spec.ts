import { expect, test } from "@playwright/test"

import { brokenWords, cutControls, cutText, touchScreen, typedText } from "./cut-text"
import { ready } from "./hydrated"
import { eachPopup, POPUP_PAGES } from "./open-popups"
import { PAGES } from "./pages"

// WCAG 1.4.10 Reflow: không trang nào phải cuộn ngang, từ điện thoại 320 px (cũng là màn 1280 phóng to 400%) tới 1280 px.
// Phần tử tự cuộn trong khung của nó (bảng, khối code, hàng tab) thì được. 1024 là mốc hay vỡ nhất: bố cục desktop của
// Figma vẽ ở 1440, bề rộng cột chép nguyên sang sẽ tràn. Mỗi trang mở một lần rồi đổi bề ngang.
// Section có overflow-hidden thì trang không cuộn nhưng chữ bị cắt mất: kiểm thêm chữ nào lòi khỏi khung cắt.
// Từ 375 px thì không từ nào bị bẻ đôi; ở 320 px bẻ địa chỉ email, tên tệp dài là đúng ý.
const WIDTHS = [320, 375, 768, 1024, 1280]
// Cuối cùng đổi sang máy cảm ứng, dọc và ngang: chữ trong ô nhập lớn lên thành 16 px mà vẫn phải vừa ô, vừa trang.
const TOUCH_WIDTHS = [320, 390, 844]

for (const path of PAGES) {
  test(`không cuộn ngang, không cắt chữ: ${path}`, async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.setViewportSize({ width: WIDTHS[0], height: 900 })
    await page.goto(path)
    await ready(page)
    await page.evaluate(() => document.fonts.ready)
    const errors: string[] = []
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      const cut = await cutText(page)
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (extra > 0) errors.push(`${width} px: tràn ${extra} px`)
      errors.push(...cut.map((c) => `${width} px: ${c}`))
      if (width > 320) errors.push(...(await brokenWords(page)).map((w) => `${width} px: ${w}`))
    }
    // Trang đang mở mà đổi sang máy cảm ứng thì chỉ Chrome làm được (CDP).
    if (browserName === "chromium") await touchScreen(page)
    for (const width of browserName === "chromium" ? TOUCH_WIDTHS : []) {
      await page.setViewportSize({ width, height: 900 })
      const cut = [...(await cutText(page)), ...(await typedText(page))]
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (extra > 0) errors.push(`cảm ứng ${width} px: tràn ${extra} px`)
      errors.push(...cut.map((c) => `cảm ứng ${width} px: ${c}`))
    }
    expect(errors).toEqual([])
  })
}

// Khung nổi không làm trang cuộn ngang, nên phần lòi ra ngoài hoặc bị khung cắt thì ngón tay không với tới được.
// Màn hẹp thì Event calendar và Pagination đổi sang bản gọn, không còn menu nào để mở.
for (const name of POPUP_PAGES.filter((name) => !["event-calendar", "pagination"].includes(name))) {
  test(`khung nổi nằm trọn trong màn 320 px: ${name}`, async ({ page }) => {
    test.slow()
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.setViewportSize({ width: 320, height: 900 })
    await eachPopup(page, name, async (popup, label) => {
      const box = (await popup.boundingBox())!
      expect(box.x, label).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width, label).toBeLessThanOrEqual(320)
      expect([...(await cutText(page, "[data-scan]")), ...(await cutControls(popup))], label).toEqual([])
    })
  })
}

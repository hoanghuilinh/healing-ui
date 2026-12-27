import type { Page } from "@playwright/test"

/**
 * Chờ React nối xong vào trang rồi mới gõ chữ. Trang tải xong (networkidle) chưa chắc đã chạy: trên máy chậm, chữ gõ trước lúc
 * đó không tới được component, hay chen vào trước chữ có sẵn vì React đặt lại vùng chọn của ô nhập.
 */
export async function hydrated(page: Page, parts = "[data-slot]") {
  await page.waitForFunction((parts) => {
    const all = [...document.querySelectorAll(parts)]
    return (
      all.length > 0 &&
      all.every((el) =>
        Object.keys(el).some((key) => key.startsWith("__reactFiber"))
      )
    )
  }, parts)
  await page.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTimeout(done, 100))
        )
      )
  )
}

/**
 * Chờ trang tải xong và React nối xong vào mọi phần của nó: gọi sau page.goto, trước khi bấm, gõ, rê chuột hay đọc thuộc tính.
 * Chỉ chờ mạng yên thì máy chậm vẫn có lúc bấm vào trang chưa chạy.
 */
export async function ready(page: Page) {
  await page.waitForLoadState("networkidle")
  await hydrated(page)
}

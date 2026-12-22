import { expect, type Locator } from "@playwright/test"

/**
 * Chờ React gắn xong phần tử (HTML tĩnh có sẵn nhưng chưa có handler). Dùng trước khi rê chuột, gõ chữ một lần ngay sau
 * goto: thao tác sớm hơn hydrate sẽ mất và test đỏ ngẫu nhiên khi máy bận.
 */
export async function hydrated(locator: Locator) {
  await expect
    .poll(() => locator.evaluate((el) => Object.keys(el).some((k) => k.startsWith("__reactProps$"))), {
      timeout: 15_000,
    })
    .toBe(true)
  return locator
}

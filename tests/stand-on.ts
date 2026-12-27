import { expect, type Locator } from "@playwright/test"

/**
 * Đứng vào một phần tử như người dùng bàn phím: đưa focus tới rồi chờ trang cuộn xong mới bấm phím. Safari cuộn tới phần tử ở
 * lượt sau, không ngay trong lúc focus(): bấm phím liền thì phần tử còn nằm ngoài màn hình, người thật không bao giờ gặp.
 */
export async function standOn(target: Locator) {
  await target.focus()
  await expect(target).toBeInViewport()
}

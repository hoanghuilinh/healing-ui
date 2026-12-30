import type { Page } from "@playwright/test"

/**
 * Trang tự đổi sau một lúc (dữ liệu tới trễ, dòng tự mất, cột đang trôi) mà máy chậm thì bài thử tới xem lúc đã đổi xong. Mở trang qua
 * hàm này thì giờ của trang đứng yên, chỉ trôi khi bài thử gọi `page.clock.runFor(ms)`: setTimeout, requestAnimationFrame,
 * performance.now, giờ của sự kiện chuột và phím. Chuyển động CSS và phim vẫn chạy theo giờ thật.
 */
export async function holdClock<T>(page: Page, open: () => Promise<T>) {
  await page.clock.install()
  const opened = await open()
  await page.clock.pauseAt(Date.now() + 60_000)
  return opened
}

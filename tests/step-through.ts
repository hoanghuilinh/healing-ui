import type { Page } from "@playwright/test"

declare global {
  interface Window {
    /** Đọc `read` khi mọi chuyển động của `el` đứng ở mười một chỗ cách đều, từ đầu tới sát cuối, rồi cho chúng kết thúc. */
    stepThrough: <T>(el: Element, read: () => T) => T[]
  }
}

/**
 * Xem một chuyển động từ đầu tới cuối mà không trông vào đồng hồ: máy CI có lúc đứng hình vài giây, đếm từng khung hình thì chỉ thấy chỗ
 * đầu và chỗ cuối. Gọi trước `page.goto`, rồi dùng `window.stepThrough` trong `evaluate`.
 */
export const stepThrough = (page: Page) =>
  page.addInitScript(() => {
    window.stepThrough = (el, read) => {
      const moves = el.getAnimations()
      for (const move of moves) move.pause()
      const seen = Array.from({ length: 11 }, (_, i) => {
        for (const move of moves) {
          const { delay, duration } = move.effect!.getComputedTiming()
          // Đúng điểm cuối thì trình duyệt coi như đã xong và bỏ chuyển động đi.
          move.currentTime = delay! + Number(duration) * Math.min(i / 10, 0.999)
        }
        return read()
      })
      for (const move of moves) move.finish()
      return seen
    }
  })

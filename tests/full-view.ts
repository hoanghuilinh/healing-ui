import { expect, type Locator } from "@playwright/test"

/**
 * Phần tử hiện trọn trong khung nhìn và trong mọi khung cuộn quanh nó. Cho hụt 1 px: WebKit bỏ phần lẻ của vị trí cuộn, nên cuộn hết
 * cỡ vẫn thiếu tới 1 px và toBeInViewport({ ratio: 1 }) đỏ; hạ ratio thì khung lớn bị che cả chục px vẫn qua.
 */
export async function inFullView(target: Locator) {
  await expect
    .poll(() =>
      target.evaluate(
        (el) =>
          new Promise<number>((done) => {
            const observer = new IntersectionObserver(([entry]) => {
              observer.disconnect()
              const { boundingClientRect: box, intersectionRect: seen } = entry!
              done(Math.max(box.width - seen.width, box.height - seen.height))
            })
            observer.observe(el)
          })
      )
    )
    .toBeLessThanOrEqual(1.5)
}

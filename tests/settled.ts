import { expect, type Locator } from "@playwright/test"

/**
 * Chờ khung nổi (popover, menu, hộp chọn) được đặt chỗ và đứng yên rồi mới bấm vào trong. Vài khung hình đầu, khung còn nằm ở
 * đầu trang với opacity 0: bấm ngay thì Playwright cuộn trang tới đó, khung dời đi giữa lúc nhấn và nhả nên cú bấm trượt.
 */
export async function settled(popup: Locator) {
  await expect
    .poll(() =>
      popup.evaluate(
        (el) =>
          el.checkVisibility({ opacityProperty: true }) &&
          el.getAnimations().every((a) => a.playState !== "running")
      )
    )
    .toBe(true)
}

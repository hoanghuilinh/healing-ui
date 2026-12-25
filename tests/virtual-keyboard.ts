import { expect, type Locator, type Page } from "@playwright/test"

// Chromium trong test không có bàn phím ảo: giả bằng visualViewport như iPhone và Android báo. Bàn phím mở thì trang và
// `position: fixed` không đổi cỡ, chỉ visualViewport thấp đi.

type Keyboard = {
  height: number
  /** iPhone đẩy cả màn hình lên để lộ ô đang gõ. */
  pan: number
  scale: number
}

declare global {
  interface Window {
    keyboard: (state: Keyboard) => void
  }
}

export const KEYBOARD = 336

/** Điện thoại dùng cho mọi test bàn phím ảo: `test.use(PHONE)`. */
export const PHONE = {
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
}

/** Gọi trước khi mở trang. */
export const fakeKeyboard = (page: Page) =>
  page.addInitScript(() => {
    const viewport = Object.assign(new EventTarget(), {
      width: window.innerWidth,
      height: window.innerHeight,
      offsetTop: 0,
      offsetLeft: 0,
      pageTop: 0,
      pageLeft: 0,
      scale: 1,
    })
    Object.defineProperty(window, "visualViewport", { value: viewport })
    window.keyboard = ({ height, pan, scale }) => {
      const resized = (window.innerHeight - height) / scale !== viewport.height
      viewport.scale = scale
      viewport.width = window.innerWidth / scale
      viewport.height = (window.innerHeight - height) / scale
      viewport.offsetTop = pan
      if (resized) viewport.dispatchEvent(new Event("resize"))
      viewport.dispatchEvent(new Event("scroll"))
    }
  })

/** Mở bàn phím cao `height` px; 0 là đóng. */
export const showKeyboard = (
  page: Page,
  height = KEYBOARD,
  { pan = 0, scale = 1 } = {}
) => page.evaluate((state) => window.keyboard(state), { height, pan, scale })

/** Nằm trọn trong khoảng màn hình còn thấy và không bị phần tử khác đè lên. */
export async function expectVisible(target: Locator) {
  await expect
    .poll(() =>
      target.evaluate((element) => {
        const { offsetTop, height } = window.visualViewport!
        const box = element.getBoundingClientRect()
        const at = (y: number) => {
          const hit = document.elementFromPoint(box.x + box.width / 2, y)
          return element === hit || element.contains(hit)
        }
        return (
          box.top >= offsetTop &&
          box.bottom <= offsetTop + height &&
          at(box.top + 2) &&
          at(box.bottom - 2)
        )
      })
    )
    .toBe(true)
}

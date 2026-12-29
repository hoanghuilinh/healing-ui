import { expect, type Locator } from "@playwright/test"

/**
 * Chờ khung nổi (popover, menu, hộp chọn, tấm trượt) được đặt chỗ và đứng yên rồi mới bấm vào trong. Vài khung hình đầu, khung
 * còn nằm ở đầu trang với opacity 0: bấm ngay thì Playwright cuộn trang tới đó, khung dời đi giữa lúc nhấn và nhả nên cú bấm
 * trượt. Tấm trượt thì luôn rõ hình: lúc chuyển động chưa bắt đầu (data-starting-style) trông y như đã đứng yên, nên phải
 * chờ hết trạng thái đó và hai lần đo liền nhau cùng một chỗ. Đo ở đầu một khung hình: giữa hai khung, WebKit báo chuyển động đã
 * xong trong khi hình vẫn ở khung trước, khung nổi còn thu nhỏ vài phần nghìn.
 */
export async function settled(popup: Locator) {
  let last = ""
  await expect
    .poll(
      async () => {
        const now = await popup.evaluate(async (el) => {
          await new Promise(requestAnimationFrame)
          // Tính cả phần bọc ngoài: đưa vào một mục của menu thì khung chứa nó mới là thứ đang chuyển động.
          const running: Animation[] = []
          for (let at: Element | null = el; at; at = at.parentElement)
            running.push(
              ...at.getAnimations().filter((a) => a.playState === "running")
            )
          const still =
            el.checkVisibility({ opacityProperty: true }) &&
            !el.closest("[data-starting-style]") &&
            running.length === 0
          const { x, y, width, height } = el.getBoundingClientRect()
          return still ? [x, y, width, height].join(" ") : ""
        })
        const same = now !== "" && now === last
        last = now
        return same
      },
      { intervals: [50, 50, 50, 100, 100, 250] }
    )
    .toBe(true)
}

/** Bấm một mục của menu, danh sách tìm thẳng từ trang: chờ khung chứa nó đứng yên rồi mới bấm. */
export async function clickItem(item: Locator) {
  await settled(item)
  await item.click()
}

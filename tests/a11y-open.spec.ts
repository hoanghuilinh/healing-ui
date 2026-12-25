import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { eachPopup, POPUP_PAGES } from "./open-popups"
import { settled } from "./settled"

// a11y.spec.ts quét trang lúc chưa mở gì, nên không thấy lỗi nằm trong hộp thoại, ngăn kéo, menu. Ở đây mở từng khung nổi
// trong phần Examples rồi quét axe riêng khung đó, sáng và tối.
// Chỉ quét trong khung: danh sách của Combobox đang mở thì Base UI đặt aria-hidden cho phần còn lại của trang, axe báo
// aria-hidden-focus nhưng không ai Tab tới đó được (phím Tab đóng danh sách trước, xem tests/combobox.spec.ts).
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]

for (const name of POPUP_PAGES) {
  test(`axe khi mở khung nổi: ${name}`, async ({ page }) => {
    test.slow()
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" })
    await eachPopup(page, name, async (popup, label) => {
      const scan = () => new AxeBuilder({ page }).include("[data-scan]")
      const light = await scan().withTags(TAGS).analyze()
      expect(light.violations, label).toEqual([])
      await page.emulateMedia({ colorScheme: "dark" })
      await settled(popup)
      const dark = await scan().withRules(["color-contrast"]).analyze()
      expect(dark.violations, `${label}, tối`).toEqual([])
      await page.emulateMedia({ colorScheme: "light" })
    })
  })
}

import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Nút nhỏ ở cuối thẻ, vùng bấm phủ cả thẻ (lib/hit-area.ts, /review/hit-area). Người bấm chuột giữ khoảng một phần mười giây: danh sách
// hiện ra khi chuột còn đang nhấn, nên chỗ nhả nằm trên lớp chặn trang chứ không còn trên nút. page.mouse.click nhả tức thì, không thấy lỗi này.

const CASES = [
  { name: "menu", role: "menu", other: "select" },
  { name: "select", role: "listbox", other: "combobox" },
  { name: "combobox", role: "listbox", other: "menu" },
] as const

async function open(page: Page, name: string) {
  await page.goto("/review/hit-area")
  await ready(page)
  const card = page.locator(`[data-case="${name}"]`)
  return { card, box: (await card.boundingBox())! }
}

for (const { name, role, other } of CASES) {
  test(`${name}: nhấn rồi nhả ở đầu kia của thẻ thì danh sách ở lại`, async ({
    page,
  }) => {
    const { card, box } = await open(page, name)
    const list = page.getByRole(role)
    // Bốn góc và giữa thẻ, cách mép 4 px.
    for (const [x, y] of [
      [4, 4],
      [4, box.height - 4],
      [box.width / 2, box.height / 2],
      [box.width - 4, 4],
      [box.width - 4, box.height - 4],
    ] as const) {
      await page.mouse.move(box.x + x, box.y + y)
      await page.mouse.down()
      await expect(list).toBeVisible()
      await page.mouse.up()
      await settled(list)
      await expect(list, `${x}, ${y}`).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(list).toHaveCount(0)
    }
    await expect(card).toHaveAttribute(
      "data-changes",
      Array(5).fill("open escape-key").join(" ")
    )
  })

  test(`${name}: nhấn vào thẻ rồi kéo ra ngoài, hay sang thẻ khác, mới nhả thì huỷ`, async ({
    page,
  }) => {
    for (const to of ["ngoài", "thẻ khác"]) {
      const { card, box } = await open(page, name)
      const list = page.getByRole(role)
      const next = (await page.locator(`[data-case="${other}"]`).boundingBox())!
      await page.mouse.move(box.x + 8, box.y + 8)
      await page.mouse.down()
      await expect(list).toBeVisible()
      await page.mouse.move(
        to === "ngoài" ? box.x + box.width + 200 : next.x + 8,
        to === "ngoài" ? box.y - 20 : next.y + 8,
        { steps: 4 }
      )
      await page.mouse.up()
      await expect(list, to).toHaveCount(0)
      await expect(card).toHaveAttribute("data-changes", "open cancel-open")
    }
  })
}

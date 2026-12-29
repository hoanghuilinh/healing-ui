import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Khung bọc nghe cú bấm, phím của phần bên trong. Khung nổi mở từ trong khung bọc nằm nơi khác trên trang nhưng trong cây React
// vẫn là con, nên sự kiện của nó cũng tới khung bọc: khung bọc phải để yên. Phần bên trong đã dùng phím thì khung bọc cũng để yên.
async function open(page: Page) {
  await page.goto("/review/nested-events")
  await ready(page)
}

// InputGroupAddon và FieldLabel đưa focus về ô khi bấm vào chỗ trống. Giật focus khỏi khung giải thích thì trên điện thoại bàn phím
// ảo bật lên giữa lúc đang đọc.
for (const title of ["Referral code", "Tax number", "Country"]) {
  test(`bấm trong khung giải thích của ${title}: focus không nhảy về ô nhập`, async ({
    page,
  }) => {
    await open(page)
    await page.getByRole("button", { name: `Help: ${title}` }).click()
    const popup = page.getByRole("dialog", { name: title })
    await settled(popup)
    await popup.getByText("Six characters").click()
    await expect(popup).toBeVisible()
    await expect(popup).toBeFocused()
  })
}

test("bấm vào chữ của tooltip mở từ phần cuối ô nhập: ô không nhận focus", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Clear email" }).hover()
  const tip = page.locator("[data-slot=tooltip-content]", {
    hasText: "Clear email",
  })
  await settled(tip)
  await tip.click()
  await expect(page.getByRole("textbox", { name: "Email" })).not.toBeFocused()
})

test("bấm trong khung tự dựng bằng createPortal từ phần cuối ô nhập: ô không nhận focus", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Email rules" }).click()
  await page.getByText("Work email only").click()
  await expect(page.getByRole("textbox", { name: "Email" })).not.toBeFocused()
})

test("Checkbox trong phần đầu ô nhập: bấm hay Space đều giữ focus ở Checkbox", async ({
  page,
}) => {
  await open(page)
  const box = page.getByRole("checkbox", { name: "Notify me" })
  await box.click()
  await expect(box).toBeChecked()
  await expect(box).toBeFocused()
  await page.keyboard.press("Space")
  await expect(box).not.toBeChecked()
  await expect(box).toBeFocused()
})

test("carousel: Tabs, Menu, Tree view trong slide dùng phím mũi tên thì slide đứng yên", async ({
  page,
}) => {
  await open(page)
  const slides = page.getByRole("region", { name: "Plans" })
  const content = slides.locator("[data-slot=carousel-content]")
  const scrolled = () => content.evaluate((el) => Math.round(el.scrollLeft))
  // Slide trượt đi rồi bị focus kéo về vẫn là lỗi: đếm mọi lần cuộn, không chỉ nhìn vị trí cuối.
  const moves = await content.evaluateHandle((el) => {
    const seen = { times: 0 }
    el.addEventListener("scroll", () => seen.times++)
    return seen
  })
  await slides.getByRole("tab", { name: "Monthly" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(slides.getByRole("tab", { name: "Annual" })).toBeFocused()

  // Tree view mở nhánh mà focus ở nguyên chỗ: không có gì kéo slide về, nhận phím sai thứ tự là slide trượt đi thật.
  const docs = slides.getByRole("treeitem", { name: "Docs" })
  await docs.focus()
  await page.keyboard.press("ArrowRight")
  await expect(docs).toHaveAttribute("aria-expanded", "true")
  await page.waitForTimeout(500)
  expect(await moves.evaluate((seen) => seen.times)).toBe(0)

  const options = slides.getByRole("button", { name: "Options" })
  await options.click()
  await expect(page.getByRole("menu")).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: "Edit" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await page.waitForTimeout(500)
  expect(await moves.evaluate((seen) => seen.times)).toBe(0)

  // Nút thường không dùng mũi tên: slide vẫn chuyển như trước.
  await page.keyboard.press("Escape")
  await expect(options).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect.poll(scrolled).toBeGreaterThan(200)
})

test("questionnaire: gõ số trong khung giải thích thì không chọn đáp án", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Help: Which one?" }).click()
  const popup = page.getByRole("dialog", { name: "Which one?" })
  await expect(popup).toBeFocused()
  await page.keyboard.press("2")
  await expect(page.getByRole("radio", { name: "A blog" })).not.toBeChecked()
  await page.keyboard.press("Escape")
  await expect(popup).toHaveCount(0)
  await page.keyboard.press("2")
  await expect(page.getByRole("radio", { name: "A blog" })).toBeChecked()
})

test("message: bấm chuột vào tin không giữ cụm thao tác lại, rời chuột là ẩn", async ({
  page,
}) => {
  await open(page)
  const lan = page.getByRole("article", { name: "Lan" })
  const panel = lan.locator("[data-slot=message-actions-anchor]")
  await lan.getByText("Is the checkout ready?").click()
  await expect(panel).toHaveCSS("opacity", "1")
  await page.mouse.move(0, 0)
  await expect(panel).toHaveCSS("opacity", "0")
})

test("list: kéo chuột trong menu mở từ dòng thì dòng không trượt", async ({
  page,
}) => {
  await open(page)
  const row = page.getByRole("list", { name: "Files" }).getByRole("listitem")
  await row.getByRole("button", { name: "Options" }).click()
  const item = page.getByRole("menuitem", { name: "Edit" })
  await expect(item).toBeVisible()
  const box = (await item.boundingBox())!
  await page.mouse.move(box.x + box.width - 8, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + 8, box.y + box.height / 2, { steps: 6 })
  await expect(row).not.toHaveAttribute("data-swipe", /.+/)
  await page.mouse.up()
})

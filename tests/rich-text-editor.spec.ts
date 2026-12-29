import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Rich text editor: số đo Figma, nối Field, định dạng, liên kết, thanh nổi, bàn phím, form, khoá.

const open = async (page: Page, width = 1440) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/docs/components/rich-text-editor")
  await ready(page)
  await expect(page.getByRole("textbox", { name: "Description" })).toBeVisible()
}
const editorOf = (page: Page, name: string) => {
  const box = page.getByRole("textbox", { name, exact: true })
  return {
    box,
    root: page.locator("[data-slot=rich-text-editor]").filter({ has: box }),
  }
}

test("rich text editor: số đo Figma, nhãn và gợi ý của Field", async ({
  page,
}) => {
  await open(page)
  const { box, root } = editorOf(page, "Description")
  const frame = root.locator("[data-slot=rich-text-editor-content]")
  await expect(frame).toHaveCSS("height", "352px")
  await expect(frame).toHaveCSS("border-radius", "8px")
  await expect(box).toHaveCSS("padding-top", "16px")
  await expect(box).toHaveCSS("font-size", "14px")
  await expect(box).toHaveAccessibleDescription(
    "Supports headings, lists and links."
  )
  await expect(box).toHaveAttribute("aria-multiline", "true")
  const bar = root.getByRole("toolbar", { name: "Formatting" })
  expect((await bar.boundingBox())!.height).toBe(32)

  const md = editorOf(page, "Release notes")
  await expect(
    md.root.locator("[data-slot=rich-text-editor-content]")
  ).toHaveCSS("height", "424px")
  await expect(md.box).toHaveCSS("font-size", "16px")
  expect((await md.root.getByRole("toolbar").boundingBox())!.height).toBe(36)

  // Bấm nhãn thì vào ô soạn.
  await page.getByText("Description", { exact: true }).last().click()
  await expect(box).toBeFocused()
})

test("rich text editor: định dạng bằng nút, phím tắt, kiểu chữ và màu", async ({
  page,
}) => {
  await open(page)
  const { box, root } = editorOf(page, "Release notes")
  await box.locator("p").first().click({ clickCount: 3 })
  const italic = root.getByRole("button", { name: "Italic" })
  await italic.click()
  await expect(italic).toHaveAttribute("aria-pressed", "true")
  await expect(box.locator("p em").first()).toBeVisible()
  await expect(box).toBeFocused()
  await page.keyboard.press("ControlOrMeta+i")
  await expect(italic).toHaveAttribute("aria-pressed", "false")

  await root.getByRole("combobox", { name: "Text style" }).click()
  await clickItem(page.getByRole("option", { name: "Heading 1" }))
  await expect(box.getByRole("heading", { level: 1 })).toContainText(
    "We shipped"
  )
  await expect(box).toBeFocused()

  await root.getByRole("button", { name: "Text color, Default" }).click()
  await clickItem(page.getByRole("menuitemradio", { name: "Red" }))
  await expect(
    root.getByRole("button", { name: "Text color, Red" })
  ).toBeVisible()
  await expect(
    box.locator('span[style*="--color-text-error-primary"]').first()
  ).toBeVisible()
  await expect(box).toBeFocused()
})

test("rich text editor: liên kết chỉ nhận địa chỉ an toàn", async ({
  page,
}) => {
  await open(page)
  const { box, root } = editorOf(page, "Release notes")
  await box.locator("li").first().click({ clickCount: 3 })
  await root.getByRole("button", { name: "Insert link" }).click()
  const input = page.getByRole("textbox", { name: "Link URL" })
  await expect(input).toBeFocused()
  // Bấm lúc khung còn đang mở thì Playwright bấm lại kèm cuộn trang, khung dời chỗ đúng lúc nhấn.
  await settled(page.getByRole("dialog", { name: "Link" }))
  await input.fill("javascript:alert(1)")
  await page.getByRole("button", { name: "Apply" }).click()
  await expect(
    page.getByRole("dialog", { name: "Link" }).getByText("Enter a valid URL.")
  ).toBeVisible()
  await input.fill("example.com/search")
  await input.press("Enter")
  await expect(box.locator("li a").first()).toHaveAttribute(
    "href",
    "https://example.com/search"
  )
  await expect(box).toBeFocused()
  await root.getByRole("button", { name: "Edit link" }).click()
  await expect(input).toHaveValue("https://example.com/search")
  await settled(page.getByRole("dialog", { name: "Link" }))
  await page.getByRole("button", { name: "Remove link" }).click()
  await expect(box.locator("li a")).toHaveCount(0)
})

test("rich text editor: chèn ảnh và nút riêng", async ({ page }) => {
  await open(page)
  const { box, root } = editorOf(page, "Release notes")
  await box.locator("li").last().click()
  await root.locator('input[type="file"]').setInputFiles({
    name: "dashboard.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64"
    ),
  })
  await expect(box.getByRole("img", { name: "dashboard" })).toBeAttached()
  await root.getByRole("button", { name: "Generate text" }).click()
  await expect(box).toContainText("Thanks to everyone who sent feedback.")
})

test("rich text editor: thanh nổi hiện khi bôi chọn, đi bằng bàn phím", async ({
  page,
}) => {
  await open(page)
  const { box, root } = editorOf(page, "Notes")
  const bar = page.locator('[data-toolbar="floating"]').getByRole("toolbar")
  await expect(bar).toHaveCount(0)
  await box.locator("p").first().click({ clickCount: 3 })
  // Thanh nổi dựng lại một lần lúc vừa hiện.
  await settled(bar)
  expect((await bar.boundingBox())!.height).toBe(44)
  await page.keyboard.press("Alt+F10")
  await expect(root.getByRole("button", { name: "Bold" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(root.getByRole("button", { name: "Italic" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(box.locator("p em").first()).toBeVisible()
  await page.keyboard.press("Alt+F10")
  // Esc đầu đóng tooltip của nút, Esc sau về ô soạn. Tooltip của nút vừa rời có thể còn đang khép.
  const tooltip = page.locator("[data-slot=tooltip-content][data-open]")
  await expect(tooltip).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tooltip).toHaveCount(0)
  await page.keyboard.press("Escape")
  await expect(box).toBeFocused()
  await box.press("ArrowRight")
  await expect(bar).toHaveCount(0)
})

test("rich text editor: Esc trong thanh nổi về ô soạn ngay, phím mũi tên bấm liền sau không mất", async ({
  page,
}) => {
  await open(page)
  const { box } = editorOf(page, "Notes")
  const bar = page.locator('[data-toolbar="floating"]').getByRole("toolbar")
  await box.locator("p").first().click({ clickCount: 3 })
  await settled(bar)
  await page.keyboard.press("Alt+F10")
  const bold = bar.getByRole("button", { name: "Bold" })
  await expect(bold).toBeFocused()
  await expect(page.getByRole("tooltip")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("tooltip")).toBeHidden()
  const result = await bold.evaluate(async (button) => {
    button.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      })
    )
    const focused = document.activeElement?.getAttribute("role")
    // Việc trình duyệt tự làm khi bấm → : vùng chọn gọn lại thành con trỏ.
    getSelection()!.modify("move", "right", "character")
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
    return { focused, collapsed: getSelection()!.isCollapsed }
  })
  expect(result).toEqual({ focused: "textbox", collapsed: true })
  await expect(bar).toHaveCount(0)
})

test("rich text editor: lỗi khi trống, gửi HTML trong form", async ({
  page,
}) => {
  await open(page)
  const { box } = editorOf(page, "Message")
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(
    page.getByText("Enter a message.", { exact: true })
  ).toBeVisible()
  await expect(box).toHaveAttribute("aria-invalid", "true")
  await box.click()
  await page.keyboard.type("Hello team")
  await expect(page.getByText("Enter a message.", { exact: true })).toBeHidden()
  await expect(box).not.toHaveAttribute("aria-invalid", "true")
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(page.locator("form output p")).toHaveText("Hello team")
})

test("rich text editor: chỉ đọc, khoá và khung hẹp", async ({ page }) => {
  await open(page, 375)
  const read = editorOf(page, "Read only")
  await expect(read.box).toHaveAttribute("contenteditable", "false")
  await expect(read.box).toHaveAttribute("aria-readonly", "true")
  await expect(read.root.getByRole("button", { name: "Bold" })).toBeDisabled()
  await expect(editorOf(page, "Disabled").box).toHaveAttribute(
    "aria-disabled",
    "true"
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true)
})

for (const theme of ["light", "dark"] as const)
  test(`rich text editor: con trỏ đứng trước tấm ảnh thấy được, không đẩy ảnh xuống: ${theme}`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
    await open(page)
    const { box } = editorOf(page, "Description")
    await box.evaluate((el) => {
      const { editor } = el as unknown as {
        editor: {
          commands: Record<"setContent" | "focus", (value: string) => void>
        }
      }
      // Lấy commands lại từ đầu mỗi lần: mỗi bộ gắn với nội dung lúc lấy ra.
      editor.commands.setContent(
        '<img src="/images/avatar-01.png"><p>Hello</p>'
      )
      editor.commands.focus("end")
    })
    const image = box.locator("img").first()
    const top = async () => (await image.boundingBox())!.y
    await expect(box).toBeFocused()
    const before = await top()
    // Trước ảnh không có chỗ gõ chữ: trình soạn thảo vẽ một gạch ngang thay cho con trỏ của trình duyệt.
    const cursor = box.locator(".ProseMirror-gapcursor")
    await expect(async () => {
      await page.keyboard.press("ArrowUp")
      await expect(cursor).toHaveCount(1, { timeout: 200 })
    }).toPass()
    const [line, text] = await cursor.evaluate((el) => {
      const s = getComputedStyle(el, "::after")
      return [
        `${s.borderTopWidth} ${s.borderTopColor} ${s.width}`,
        `1px ${getComputedStyle(el.parentElement!).color} 20px`,
      ]
    })
    expect(line, "gạch cùng màu với chữ").toBe(text)
    expect(await top()).toBe(before)
    // CSS của trình soạn thảo nằm trong class: website đặt chính sách bảo mật chặt không chặn được.
    await expect(page.locator("style[data-tiptap-style]")).toHaveCount(0)
  })

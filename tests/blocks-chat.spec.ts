import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

import { allowCopy, pasted } from "./clipboard"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Block trò chuyện dựng từ các set Message call (18388:4079), Message media grid (18388:4099), Message action (9206:602532),
// Conversation item (18390:4738), Assistant welcome (18369:1971).

const open = async (page: Page, name: string, width = 1280, height = 900) => {
  await page.setViewportSize({ width, height })
  await page.goto(`/view/${name}`)
  await ready(page)
}

const expectNoViolations = async (page: Page) => {
  // Khung còn đang hiện dần thì chữ nhạt hơn thật, axe báo nhầm độ tương phản. Vòng quay chờ chạy mãi thì không đợi. Hỏi ở đầu
  // một khung hình, như settled().
  await expect
    .poll(() =>
      page.evaluate(async () => {
        await new Promise(requestAnimationFrame)
        return (
          document.querySelectorAll("[data-starting-style]").length +
          document
            .getAnimations()
            .filter(
              (a) =>
                a.playState === "running" &&
                a.effect?.getComputedTiming().endTime !== Infinity
            ).length
        )
      })
    )
    .toBe(0)
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.html)])).toEqual([])
}

const conversations = (page: Page) =>
  page.getByRole("navigation", { name: "Conversations" }).getByRole("link")

test("chat-01: mở một cuộc trò chuyện thì hết chưa đọc, giữ focus ở dòng vừa bấm", async ({
  page,
}) => {
  await open(page, "chat-01")
  await expect(conversations(page)).toHaveCount(8)
  const mai = page.getByRole("link", {
    name: "Mai Tran, 2 unread messages, Are we still on for 3 PM?, 10:42",
    exact: true,
  })
  await mai.focus()
  await page.keyboard.press("Enter")
  const read = page.getByRole("link", {
    name: "Mai Tran, Are we still on for 3 PM?, 10:42",
    exact: true,
  })
  await expect(read).toHaveAttribute("aria-current", "page")
  await expect(read).toBeFocused()
  await expect(
    page.getByRole("region", { name: "Mai Tran", exact: true })
  ).toBeVisible()
  await expect(page.getByRole("button", { name: "Unread 1" })).toBeVisible()
  // Đánh dấu lại là chưa đọc.
  await page.getByRole("button", { name: "Mark as unread" }).click()
  await expect(
    page.getByRole("link", { name: /^Mai Tran, 1 unread message,/ })
  ).toBeVisible()
})

test("chat-01: lọc Unread vẫn giữ dòng vừa mở, tìm không ra thì có nút quay lại", async ({
  page,
}) => {
  await open(page, "chat-01")
  await page.getByRole("button", { name: "Unread 2" }).click()
  await expect(conversations(page)).toHaveCount(2)
  await page.getByRole("link", { name: /^Demi Wilkinson/ }).click()
  await expect(conversations(page)).toHaveCount(2)
  await page.getByRole("button", { name: "All", exact: true }).click()
  await page.getByRole("searchbox", { name: "Search messages" }).fill("diggs")
  await expect(conversations(page)).toHaveCount(1)
  await expect(page.getByText("1 conversation found")).toBeAttached()
  await page.getByRole("searchbox", { name: "Search messages" }).fill("zzz")
  await expect(conversations(page)).toHaveCount(0)
  await page.getByRole("button", { name: "Show all messages" }).click()
  await expect(conversations(page)).toHaveCount(8)
  await expect(
    page.getByRole("searchbox", { name: "Search messages" })
  ).toBeFocused()
})

test("chat-01: Enter gửi, Shift Enter xuống dòng, nháp giữ riêng từng cuộc trò chuyện", async ({
  page,
}) => {
  await open(page, "chat-01")
  const composer = page.getByRole("textbox", { name: "Message Phoenix" })
  await expect(
    page.getByRole("button", { name: "Send", exact: true })
  ).toBeDisabled()
  await composer.fill("First line")
  await composer.press("Shift+Enter")
  await composer.pressSequentially("second line")
  await expect(composer).toHaveValue("First line\nsecond line")

  // Sang người khác rồi quay lại: nháp còn nguyên.
  await page.getByRole("link", { name: /^Natali Craig/ }).click()
  await expect(
    page.getByRole("textbox", { name: "Message Natali" })
  ).toHaveValue("")
  await page.getByRole("link", { name: /^Phoenix Baker/ }).click()
  await expect(composer).toHaveValue("First line\nsecond line")

  await composer.press("Enter")
  await expect(composer).toHaveValue("")
  await expect(composer).toBeFocused()
  const log = page.getByRole("log")
  await expect(log.getByText("First line second line")).toBeInViewport()
  await expect(log.getByText(/· Sent$/)).toBeVisible()
  // Cuộc trò chuyện vừa có tin mới lên đầu danh sách.
  await expect(conversations(page).first()).toHaveAccessibleName(
    /^Phoenix Baker, You: First line/
  )
})

test("chat-01: quá 500 ký tự thì báo và khoá Send", async ({ page }) => {
  await open(page, "chat-01")
  const composer = page.getByRole("textbox", { name: "Message Phoenix" })
  const send = page.getByRole("button", { name: "Send", exact: true })
  await composer.fill("a".repeat(400))
  await expect(page.getByText("/500")).toHaveCount(0)
  await composer.fill("a".repeat(480))
  await expect(page.getByText("480/500")).toBeVisible()
  await expect(send).toBeEnabled()
  await composer.fill("a".repeat(501))
  await expect(
    page.getByRole("status").getByText("Over the 500 character limit")
  ).toBeAttached()
  await expect(composer).toHaveAttribute("aria-invalid", "true")
  await expect(send).toBeDisabled()
  await composer.press("Enter")
  await expect(composer).toHaveValue("a".repeat(501))
})

test("chat-01: ảnh, video đi thành một lưới, tệp thành thẻ, gỡ được trước khi gửi", async ({
  page,
}) => {
  await open(page, "chat-01")
  await page
    .locator("input[type=file]")
    .setInputFiles([
      "public/examples/landscape.svg",
      "public/examples/avatar-1.svg",
      "package.json",
    ])
  const send = page.getByRole("button", { name: "Send", exact: true })
  await expect(send).toBeEnabled()
  // Icon tệp trong ô soạn giữ cỡ 40, không bị InputGroup ép về 20.
  const icon = page.locator("[data-slot=attachment-icon] svg")
  await expect.poll(async () => (await icon.boundingBox())?.width).toBe(40)
  await page.getByRole("button", { name: "Remove avatar-1.svg" }).click()
  await expect(
    page.getByRole("textbox", { name: "Message Phoenix" })
  ).toBeFocused()
  await send.click()
  const log = page.getByRole("log")
  await expect(
    log.getByRole("group", { name: "1 photo", exact: true })
  ).toBeInViewport()
  await expect(log.getByRole("link", { name: "package.json" })).toHaveAttribute(
    "download",
    "package.json"
  )
  await expect(page.getByRole("button", { name: /^Remove / })).toHaveCount(0)
})

test("chat-01: bấm ô +3 mở trình xem đúng ảnh thứ tư, đóng thì trả focus", async ({
  page,
}) => {
  await open(page, "chat-01")
  const more = page.getByRole("button", { name: "Show 3 more items" })
  await more.click()
  const dialog = page.getByRole("dialog", { name: "Shared by Phoenix Baker" })
  await expect(
    dialog.getByText("Product demo table with four phones")
  ).toBeVisible()
  await expect(
    dialog.getByRole("img", { name: "Product demo table with four phones" })
  ).toBeInViewport()
  await settled(dialog)
  await expectNoViolations(page)
  await dialog.getByRole("button", { name: "Next slide" }).click()
  await expect(dialog.getByText("Audience during the questions")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(more).toBeFocused()
})

test("chat-01: nhắn cho người mới từ danh bạ, focus vào ô soạn", async ({
  page,
}) => {
  await open(page, "chat-01")
  await page.getByRole("button", { name: "New message" }).click()
  await expectNoViolations(page)
  await clickItem(page.getByRole("menuitem", { name: "Ava Wright" }))
  await expect(
    page.getByRole("heading", { name: "Say hello to Ava Wright" })
  ).toBeVisible()
  const composer = page.getByRole("textbox", { name: "Message Ava" })
  await expect(composer).toBeFocused()
  await composer.fill("Hi Ava")
  await composer.press("Enter")
  await expect(page.getByRole("log").getByText("Hi Ava")).toBeVisible()
  await expect(composer).toBeFocused()
  // Đã có cuộc trò chuyện thì không còn trong danh sách người mới.
  await page.getByRole("button", { name: "New message" }).click()
  await expect(page.getByRole("menuitem")).toHaveCount(2)
})

test("chat-01: gọi, vào cuộc gọi đang diễn ra", async ({ page }) => {
  await open(page, "chat-01")
  await page.getByRole("button", { name: "Call back Phoenix Baker" }).click()
  await expect(
    page.getByRole("group", { name: "Audio call to Phoenix Baker, No answer" })
  ).toBeInViewport()
  await page.getByRole("link", { name: /^Design team/ }).click()
  await expect(page.getByText("Lana, Demi and you")).toBeVisible()
  const join = page.getByRole("button", { name: "Join call" })
  await join.click()
  await expect(
    page.getByRole("status").getByText("You're in the video call")
  ).toBeAttached()
  await page.getByRole("button", { name: "Leave call" }).click()
  await expect(join).toBeVisible()
})

test("chat-01: điện thoại xem danh sách rồi hội thoại, focus đi theo", async ({
  page,
}) => {
  await open(page, "chat-01", 375, 700)
  await expect(page.getByRole("log")).toBeHidden()
  await page.getByRole("link", { name: /^Demi Wilkinson/ }).click()
  await expect(conversations(page).first()).toBeHidden()
  await expect(
    page.getByRole("heading", { name: "Demi Wilkinson" })
  ).toBeFocused()
  await expectNoViolations(page)
  await page.getByRole("button", { name: "Back to messages" }).click()
  await expect(
    page.getByRole("link", { name: /^Demi Wilkinson/ })
  ).toBeFocused()
})

test("chat-02: mở sẵn không lấy focus, bấm câu gợi ý là gửi, bấm ra ngoài khung vẫn mở", async ({
  page,
}) => {
  await open(page, "chat-02")
  const chat = page.getByRole("dialog", { name: "Support" })
  await expect(chat).toBeVisible()
  await expect(page.locator("body")).toBeFocused()
  // Khung nổi đứng yên theo màn hình khi trang cuộn.
  await expect(chat.locator("..")).toHaveCSS("position", "fixed")

  await settled(chat)
  await chat.getByRole("button", { name: "Where is my order?" }).click()
  await expect(
    chat.getByRole("group", { name: "Suggested questions" })
  ).toHaveCount(0)
  await expect(
    chat.getByRole("textbox", { name: "Message support" })
  ).toBeFocused()
  await expect(
    chat.getByText("Your latest order left our warehouse this morning.")
  ).toBeInViewport()
  await expectNoViolations(page)
  await page.mouse.click(100, 100)
  await expect(chat).toBeVisible()
})

test("chat-02: có trả lời lúc khung đang đóng thì nút báo số tin mới, mở ra thì hết", async ({
  page,
}) => {
  await open(page, "chat-02")
  const chat = page.getByRole("dialog", { name: "Support" })
  const composer = chat.getByRole("textbox", { name: "Message support" })
  await composer.fill("Do you ship to Japan?")
  await composer.press("Enter")
  await expect(composer).toHaveValue("")
  await expect(composer).toBeFocused()
  await settled(chat)
  await chat.getByRole("button", { name: "Close support chat" }).click()
  await expect(chat).toHaveCount(0)

  const trigger = page.getByRole("button", { name: /^Support chat/ })
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAccessibleName("Support chat, 1 new message")
  await expect(
    page.getByRole("status").getByText("New message from support")
  ).toBeAttached()
  await page.keyboard.press("Enter")
  await expect(chat).toBeVisible()
  await expect(composer).toBeFocused()
  await expect(trigger).toHaveAccessibleName("Support chat")
  await page.keyboard.press("Escape")
  await expect(chat).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test("chat-03: trích tin, chèn câu trả lời mẫu, đổi người gửi, Ctrl Enter gửi", async ({
  page,
}) => {
  await open(page, "chat-03")
  const composer = page.getByRole("textbox", { name: "Reply to Phoenix" })
  const question = page.getByRole("article", { name: "Phoenix Baker" }).last()
  await question.hover()
  await question.getByRole("button", { name: "Reply", exact: true }).click()
  await expect(composer).toBeFocused()
  await expect(page.getByText("Replying to Phoenix Baker")).toBeVisible()

  await composer.pressSequentially("Done!")
  await page.getByRole("button", { name: "Shortcuts" }).click()
  await settled(page.getByRole("menu"))
  await expectNoViolations(page)
  await clickItem(page.getByRole("menuitem", { name: /^Invoice corrected/ }))
  await expect(composer).toBeFocused()
  await page.keyboard.type(" Anything else?")
  const text =
    "Done! We've corrected the invoice and sent a new copy to your billing email. Anything else?"
  await expect(composer).toHaveValue(text)

  await page.getByRole("button", { name: "Reply as Lana Steiner" }).click()
  await clickItem(page.getByRole("menuitemradio", { name: "Support team" }))
  await expect(
    page.getByRole("button", { name: "Reply as Support team" })
  ).toBeFocused()
  await composer.press("Control+Enter")
  const sent = page.getByRole("article", { name: "Support team" })
  await expect(sent).toContainText(text)
  await expect(sent).toContainText("It's Baker & Sons Studio Ltd.")
  await expect(page.getByText("Replying to Phoenix Baker")).toHaveCount(0)
  await expect(composer).toHaveValue("")
  await expect(composer).toBeFocused()
})

test("chat-03: thả tim, sao chép, đánh dấu đã xong", async ({
  page,
  context,
}) => {
  await allowCopy(context)
  await open(page, "chat-03")
  const message = page.getByRole("article", { name: "Phoenix Baker" }).last()
  const actions = message.getByRole("toolbar")
  const like = actions.getByRole("button", { name: "Thumbs up" })
  await expect(like).toHaveAttribute("aria-pressed", "false")
  await message.hover()
  await like.click()
  await expect(like).toHaveAttribute("aria-pressed", "true")
  await expect(
    message.getByRole("button", { name: "Thumbs up, 1" })
  ).toBeVisible()

  await actions.getByRole("button", { name: "Copy text" }).click()
  await expect(page.getByText("Copied", { exact: true })).toBeAttached()
  expect(await pasted(page)).toBe(
    "It's Baker & Sons Studio Ltd. The address stays the same."
  )

  await page.getByRole("button", { name: "Mark as solved" }).click()
  await expect(page.getByRole("status").getByText("Solved")).toBeVisible()
  await expect(page.getByRole("button", { name: "Reopen" })).toBeFocused()
})

test("assistant-01: gợi ý điền sẵn phần mở đầu, gửi thì thành hội thoại, focus vẫn ở ô lời nhắc", async ({
  page,
}) => {
  await open(page, "assistant-01")
  const prompt = page.getByRole("textbox")
  await expect(
    page.getByRole("heading", { level: 1, name: "How can I help you today?" })
  ).toBeVisible()
  await page.getByRole("button", { name: "Help me write" }).click()
  await expect(prompt).toBeFocused()
  await page.keyboard.type("a launch note")
  await expect(prompt).toHaveValue("Help me write a launch note")
  await page.keyboard.press("Enter")

  await expect(
    page.getByRole("heading", { level: 1, name: "Help me write a launch note" })
  ).toBeVisible()
  await expect(prompt).toHaveValue("")
  await expect(prompt).toBeFocused()
  // Chữ chạy từng từ không được đọc lên, xong thì báo một câu.
  const answer = page.getByRole("article", { name: "Assistant said" })
  await expect(answer).toHaveAttribute("aria-busy", "true")
  await expect(answer.getByRole("toolbar")).toHaveCount(0)
  await expect(
    page.getByRole("status").getByText("Answer ready")
  ).toBeAttached()
  await expect(answer).not.toHaveAttribute("aria-busy", "true")
  await expect(answer.getByRole("toolbar")).toBeVisible()
  await expectNoViolations(page)

  await page.getByRole("button", { name: "New chat" }).click()
  await expect(
    page.getByRole("heading", { level: 1, name: "How can I help you today?" })
  ).toBeVisible()
  await expect(prompt).toBeFocused()
})

test("assistant-01: đang trả lời thì Enter chưa gửi, bấm Stop vẫn giữ chữ đang gõ", async ({
  page,
}) => {
  await open(page, "assistant-01")
  const prompt = page.getByRole("textbox")
  await prompt.fill("Explain design tokens")
  await prompt.press("Enter")
  await expect(page.getByText("Let's start with")).toBeVisible()
  await prompt.fill("And in code?")
  await prompt.press("Enter")
  await expect(prompt).toHaveValue("And in code?")
  await page.getByRole("button", { name: "Stop" }).click()
  await expect(page.getByText("You stopped this answer.")).toBeVisible()
  await expect(prompt).toHaveValue("And in code?")
  await expect(prompt).toBeFocused()
  await expect(page.getByRole("article", { name: "You said" })).toHaveCount(1)
  await prompt.press("Enter")
  await expect(page.getByRole("article", { name: "You said" })).toHaveCount(2)
})

test("assistant-01: mất mạng thì báo lỗi, Retry trả lời lại và giữ focus ở lượt đó", async ({
  page,
  context,
}) => {
  await open(page, "assistant-01")
  const prompt = page.getByRole("textbox")
  // Có sẵn một lượt trước đó: focus phải về lượt vừa bấm, không phải lượt đầu.
  await prompt.fill("Explain design tokens")
  await prompt.press("Enter")
  await expect(page.getByText("Let's start with")).toBeVisible()
  await page.getByRole("button", { name: "Stop" }).click()
  await context.setOffline(true)
  await prompt.fill("Summarize my notes")
  await prompt.press("Enter")
  const answers = page.getByRole("article", { name: "Assistant said" })
  await expect(answers).toHaveCount(2)
  const answer = answers.last()
  await expect(answer.getByRole("alert")).toBeVisible()
  await context.setOffline(false)
  await answer.getByRole("button", { name: "Retry" }).click()
  await expect(answer).toBeFocused()
  await expect(answer.getByText("Paste the text here")).toBeVisible()
})

test("assistant-01: chọn ảnh từ gợi ý thì đính kèm và điền câu hỏi", async ({
  page,
}) => {
  await open(page, "assistant-01")
  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    page.getByRole("button", { name: "Analyze image" }).click(),
  ])
  await chooser.setFiles("public/examples/landscape.svg")
  const prompt = page.getByRole("textbox")
  await expect(prompt).toHaveValue("What can you tell me about this image?")
  await expect(prompt).toBeFocused()
  await expect(
    page.getByRole("button", { name: "Remove landscape.svg" })
  ).toBeVisible()
  await prompt.press("Enter")
  await expect(
    page
      .getByRole("article", { name: "You said" })
      .getByRole("link", { name: /landscape\.svg/ })
  ).toBeVisible()
  await expect(prompt).toBeFocused()
})

test("assistant-02: gợi ý gửi luôn, đóng bảng rồi mở lại hội thoại và chữ đang gõ còn nguyên", async ({
  page,
}) => {
  await open(page, "assistant-02")
  const panel = page.getByRole("complementary", { name: "Assistant" })
  const prompt = panel.getByRole("textbox")
  const toggle = page.getByRole("button", { name: "Ask AI" })
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  await expect(page.locator("body")).toBeFocused()
  await panel.getByRole("button", { name: "List open questions" }).click()
  await expect(prompt).toBeFocused()
  await expect(
    panel.getByText("1. Who answers support messages in the first week?")
  ).toBeVisible()
  await expect(
    page.getByRole("status").getByText("Answer ready")
  ).toBeAttached()
  await expectNoViolations(page)

  await prompt.fill("Half a question")
  await panel.getByRole("button", { name: "Close assistant" }).click()
  await expect(panel).toHaveCount(0)
  await expect(toggle).toBeFocused()
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await page.keyboard.press("Enter")
  await expect(prompt).toBeFocused()
  await expect(prompt).toHaveValue("Half a question")
  await expect(panel.getByRole("article")).toHaveCount(2)

  // Màn hình hẹp lại: cùng hội thoại đó nằm trong ngăn kéo.
  await page.setViewportSize({ width: 800, height: 900 })
  await expect(panel).toHaveCount(0)
  await toggle.click()
  const drawer = page.getByRole("dialog", { name: "Assistant" })
  await expect(drawer.getByRole("article")).toHaveCount(2)
  await expect(drawer.getByRole("textbox")).toHaveValue("Half a question")
  await expect(drawer.getByRole("textbox")).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(drawer).toHaveCount(0)
  await expect(toggle).toBeFocused()
})

test.describe("màn cảm ứng", () => {
  // Đặt cỡ màn ngay từ đầu: trang đã giả làm điện thoại (isMobile) mà đổi cỡ thì Playwright chờ Firefox mãi.
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 393, height: 760 },
  })

  test("chat-02: chạm câu gợi ý thì không vào ô nhập, bàn phím không che câu trả lời", async ({
    page,
  }) => {
    await page.goto("/view/chat-02")
    await ready(page)
    await page.getByRole("button", { name: "Where is my order?" }).tap()
    await expect(
      page.getByRole("region", { name: "Conversation with support" })
    ).toBeFocused()
  })

  test("assistant-02: ngăn kéo mở ra không vào ô nhập, chạm gợi ý thì focus về câu trả lời", async ({
    page,
  }) => {
    await page.goto("/view/assistant-02")
    await ready(page)
    await expect(
      page.getByRole("complementary", { name: "Assistant" })
    ).toHaveCount(0)
    await page.getByRole("button", { name: "Ask AI" }).tap()
    const drawer = page.getByRole("dialog", { name: "Assistant" })
    await expect(drawer).toBeVisible()
    await expect(drawer.getByRole("textbox")).not.toBeFocused()
    await expectNoViolations(page)
    await settled(drawer)
    await drawer.getByRole("button", { name: "Draft a team update" }).tap()
    await expect(
      drawer.getByRole("article", { name: "Assistant said" })
    ).toBeFocused()
    await expect(drawer.getByText("Hi everyone,")).toBeVisible()
  })
})

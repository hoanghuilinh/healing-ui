import { expect, test } from "@playwright/test"

import { seconds } from "./hard-mode"
import { ready } from "./hydrated"
import { watchRenders } from "./renders"

// Hội thoại dài vẫn nhẹ: gõ một phím, chạy thêm một chữ thì các tin cũ không bị vẽ lại. Không canh thì chậm dần theo số tin mà nhìn
// ở hội thoại mẫu không thấy gì.

const SLOT = "message-scroller-item"

/** Câu trả lời mẫu chạy từng chữ khoảng 4 giây; máy CI đang bận kéo dài tới hơn 10 giây. Bài thử canh số lần vẽ lại, không canh tốc độ. */
const ANSWERED = seconds(30)

test("assistant-01: chữ đang chạy chỉ vẽ lại lượt cuối, gõ câu kế cũng vậy", async ({
  page,
}) => {
  test.setTimeout(seconds(120))
  const renders = await watchRenders(page, SLOT)
  await page.goto("/view/assistant-01")
  await ready(page)
  const prompt = page.getByRole("textbox")
  const rows = page.locator(`[data-slot=${SLOT}]`)
  for (const [i, question] of ["Analyze it", "Again", "Once more"].entries()) {
    await prompt.fill(question)
    await prompt.press("Enter")
    await expect(rows).toHaveCount((i + 1) * 2)
    await expect(
      page.getByRole("status").getByText("Answer ready")
    ).toBeAttached({ timeout: ANSWERED })
  }
  await prompt.fill("Explain design tokens")
  await renders.take()
  await prompt.press("Enter")
  await prompt.pressSequentially("And in code?")
  await expect(page.getByText("Would you like")).toBeVisible({
    timeout: ANSWERED,
  })
  const commits = await renders.take()
  // Một lượt là hai hàng: câu hỏi, câu trả lời. Lần gửi thì lượt trước đó cũng vẽ lại (hết là lượt cuối).
  expect(commits.filter((rows) => rows > 0).length).toBeGreaterThan(20)
  expect(Math.max(...commits.slice(5)), String(commits)).toBeLessThanOrEqual(2)
})

test("chat-01, chat-02: gõ trong ô soạn không vẽ lại hội thoại", async ({
  page,
}) => {
  const renders = await watchRenders(page, SLOT)
  for (const [name, box] of [
    ["chat-01", "Message Phoenix"],
    ["chat-02", "Message support"],
  ] as const) {
    await page.goto(`/view/${name}`)
    await ready(page)
    await expect(page.locator(`[data-slot=${SLOT}]`).first()).toBeAttached()
    await page.getByRole("textbox", { name: box }).focus()
    await renders.take()
    await page.keyboard.type("Hello there")
    const commits = await renders.take()
    expect(commits.length, name).toBeGreaterThan(5)
    expect(Math.max(...commits), `${name}: ${commits}`).toBe(0)
  }
})

test("docs Message scroller, mẫu Chat: chữ đang chạy chỉ vẽ lại hàng của nó", async ({
  page,
}) => {
  test.setTimeout(seconds(120))
  const renders = await watchRenders(page, SLOT)
  /** Các lần vẽ từ lúc chữ đầu hiện ra tới lúc câu trả lời chạy hết. */
  const reply = async (first: string, last: string) => {
    const log = page.getByRole("log").first()
    await expect(log.getByText(first)).toBeVisible()
    await renders.take()
    await expect(log.getByText(last)).toBeVisible({ timeout: ANSWERED })
    const commits = await renders.take()
    expect(commits.filter((rows) => rows > 0).length).toBeGreaterThan(10)
    return commits
  }

  await page.goto("/docs/components/message-scroller")
  await ready(page)
  await page.getByRole("button", { name: "Send a message" }).click()
  // Hàng thứ hai là vạch ngày trên cùng, viết thẳng trong khung.
  const scroller = await reply("Here is the plan.", "receive focus.")
  expect(Math.max(...scroller), String(scroller)).toBeLessThanOrEqual(2)

  await page.goto("/docs/components/chat")
  await ready(page)
  const prompt = page.getByPlaceholder("Ask about plans")
  await prompt.fill("Can we switch later?")
  await prompt.press("Enter")
  const chat = await reply("You can switch", "pay the difference.")
  expect(Math.max(...chat), String(chat)).toBe(1)
})

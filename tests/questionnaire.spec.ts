import { expect, test, type Page } from "@playwright/test"

// Questionnaire: câu bắt buộc, chọn một và chữ tự nhập loại trừ nhau, chọn nhiều, bỏ qua, quay lại giữ câu trả lời, phím số.

async function open(page: Page, nth = 0) {
  await page.goto("/docs/components/questionnaire")
  await page.waitForLoadState("networkidle")
  return page
    .locator(`section[aria-labelledby="${nth ? "shortcuts" : "demo"}"]`)
    .first()
}

test("questionnaire: đi hết ba câu, quay lại vẫn còn câu trả lời", async ({
  page,
}) => {
  const demo = await open(page)
  await expect(demo.getByText("Question 1 of 3")).toBeVisible()
  await expect(demo.getByRole("button", { name: "Previous" })).toHaveCount(0)
  await expect(demo.getByRole("button", { name: "Skip" })).toHaveCount(0)
  const group = demo.getByRole("radiogroup", {
    name: "What should the first version do?",
  })
  await expect(group).toHaveAccessibleDescription(/Pick one/)
  await group.getByRole("radio", { name: "Sell products" }).click()
  await demo.getByRole("button", { name: "Next" }).click()

  const title = demo.getByRole("heading", { name: "Where will people use it?" })
  await expect(title).toBeFocused()
  await demo.getByRole("checkbox", { name: "Web" }).click()
  await demo.getByRole("checkbox", { name: "Tablet" }).click()
  await demo.getByRole("button", { name: "Previous" }).click()
  await expect(
    demo.getByRole("radio", { name: "Sell products" })
  ).toHaveAttribute("aria-checked", "true")
  await demo.getByRole("button", { name: "Next" }).click()
  await expect(demo.getByRole("checkbox", { name: "Tablet" })).toHaveAttribute(
    "aria-checked",
    "true"
  )
  await demo.getByRole("button", { name: "Next" }).click()

  await demo.getByRole("radio", { name: "This month" }).click()
  await demo.getByRole("button", { name: "Skip" }).click()
  await expect(demo.getByRole("status")).toHaveText(
    /goal:\s*sell\s*platforms:\s*web, tablet\s*deadline:\s*Skipped/
  )
})

test("questionnaire: thiếu câu bắt buộc thì báo lỗi, chọn xong thì hết lỗi", async ({
  page,
}) => {
  const demo = await open(page)
  await demo.getByRole("button", { name: "Next" }).click()
  await expect(demo.getByRole("alert")).toHaveText(
    "Answer this question to continue."
  )
  await expect(demo.getByRole("radiogroup")).toHaveAccessibleDescription(
    /Answer this question/
  )
  const first = demo.getByRole("radio", { name: "Book appointments" })
  await expect(first).toBeFocused()
  await page.keyboard.press("Space")
  await expect(demo.getByRole("alert")).toHaveCount(0)
  await page.keyboard.press("Enter")
  await expect(demo.getByText("Question 2 of 3")).toBeVisible()
  await demo.getByRole("checkbox", { name: "Web" }).focus()
  await page.keyboard.press("Space")
  await page.keyboard.press("Enter")
  await expect(demo.getByText("Question 3 of 3")).toBeVisible()
})

test("questionnaire: chữ tự nhập thay cho đáp án có sẵn", async ({ page }) => {
  const demo = await open(page)
  const book = demo.getByRole("radio", { name: "Book appointments" })
  await book.click()
  const input = demo.getByRole("textbox", { name: "Something else" })
  await input.fill("Track sleep")
  await expect(book).toHaveAttribute("aria-checked", "false")
  await book.click()
  await expect(input).toHaveValue("")
  await input.fill("Track sleep")
  await input.press("Enter")
  await expect(demo.getByText("Question 2 of 3")).toBeVisible()
})

test("questionnaire: phím số chọn đáp án, không chạy khi đang gõ", async ({
  page,
}) => {
  const demo = await open(page, 1)
  await demo.getByRole("radio", { name: "Book appointments" }).focus()
  await page.keyboard.press("2")
  await expect(
    demo.getByRole("radio", { name: "Sell products" })
  ).toHaveAttribute("aria-checked", "true")
  const input = demo.getByRole("textbox", { name: "Something else" })
  await input.focus()
  await page.keyboard.press("1")
  await expect(input).toHaveValue("1")
  await expect(
    demo.getByRole("radio", { name: "Book appointments" })
  ).toHaveAttribute("aria-checked", "false")
})

test("questionnaire: đáp án cao tối thiểu 44, dữ liệu đi cùng form", async ({
  page,
}) => {
  const demo = await open(page)
  await demo.getByRole("radio", { name: "Sell products" }).click()
  const data = await demo
    .locator("form")
    .evaluate((form) => new FormData(form as HTMLFormElement).getAll("goal"))
  expect(data).toEqual(["sell"])
  await demo.getByRole("button", { name: "Next" }).click()
  const heights = await demo
    .locator('[data-slot="questionnaire-choice"]')
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height))
  expect(heights).toHaveLength(3)
  for (const h of heights) expect(h).toBeGreaterThanOrEqual(44)
})

test("questionnaire: câu hỏi tải về sau thì chưa có nút nào, tải xong đứng ở câu đầu mà không giành focus", async ({
  page,
}) => {
  await page.goto("/review/questionnaire")
  await page.waitForLoadState("networkidle")
  const form = page.getByRole("form", { name: "Khảo sát" })
  await expect(form).toBeAttached()
  await expect(form.getByRole("button")).toHaveCount(0)
  await expect(form).toHaveText("")

  const load = page.getByRole("button", { name: "Tải câu hỏi" })
  await load.click()
  await expect(form.getByText("Question 1 of 2")).toBeVisible()
  await expect(load).toBeFocused()

  await form.getByRole("radio", { name: "Học", exact: true }).click()
  await form.getByRole("button", { name: "Next" }).click()
  await form.getByRole("button", { name: "Skip" }).click()
  await expect(page.getByTestId("sent")).toHaveText(
    '{"goal":["Học"],"team":[]}'
  )
})

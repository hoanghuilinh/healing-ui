import { expect, test } from "@playwright/test"

// Date input: cỡ như Input (Figma xs 32 · sm 36 · md 40 · lg 44), tự chèn "/", lỗi định dạng, khoảng ngày.

const URL = "/docs/components/date-input"

test("date input: cỡ theo Figma", async ({ page }) => {
  await page.goto(URL)
  for (const [size, h] of [
    ["xs", 32],
    ["sm", 36],
    ["md", 40],
    ["lg", 44],
  ] as const) {
    const box = page.locator("[data-date-input]", {
      has: page.getByRole("textbox", { name: `Date, size ${size}` }),
    })
    await expect(box).toHaveCSS("height", `${h}px`)
  }
})

test("date input: gõ số tự chèn /, báo giá trị, lỗi định dạng", async ({
  page,
}) => {
  await page.goto(URL)
  const input = page.getByRole("textbox", { name: "Date of birth" })
  await expect(input).toHaveAttribute("placeholder", "MM/DD/YYYY")
  await input.pressSequentially("10082026")
  await expect(input).toHaveValue("10/08/2026")
  await expect(input).not.toHaveAttribute("aria-invalid", "true")

  await input.fill("")
  await input.pressSequentially("1301")
  await input.blur()
  await expect(input).toHaveAttribute("aria-invalid", "true")

  await input.fill("02/30/2026")
  await expect(input).toHaveAttribute("aria-invalid", "true")

  // Ngày sau hôm nay (30/10/2026): Field báo lỗi.
  await input.fill("12/01/2026")
  await expect(
    page.getByText("Date of birth can't be in the future.")
  ).toBeVisible()
})

test("date input: khoảng ngày, nhóm có tên, ngày cuối trước ngày đầu là lỗi", async ({
  page,
}) => {
  await page.goto(URL)
  const group = page.getByRole("group", { name: "Stay" })
  const start = group.getByRole("textbox", { name: "Start date" })
  const end = group.getByRole("textbox", { name: "End date" })
  await expect(start).toHaveValue("10/08/2026")
  await expect(end).toHaveValue("10/14/2026")
  await end.fill("10/20/2026")
  await expect(page.getByText("Từ 8/10/2026 đến 20/10/2026")).toBeVisible()
  await end.fill("10/01/2026")
  await expect(start).toHaveAttribute("aria-invalid", "true")
  await expect(end).toHaveAttribute("aria-invalid", "true")
})

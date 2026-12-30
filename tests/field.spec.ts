import { expect, test } from "@playwright/test"

import { hydrated, ready } from "./hydrated"

// Hành vi Field (không phụ thuộc điểm ảnh): nhãn, gợi ý, lỗi tự nối với ô; lỗi thay chỗ gợi ý;
// kiểm tra khi rời ô theo match; tone có icon; FieldSet có tên nhóm. Số đo: docs/mapping/field.md.

const sec = (id: string) => `section[aria-labelledby="${id}"]`

test.beforeEach(async ({ page }) => {
  await page.goto("/docs/components/field")
  await ready(page)
})

test("field: nhãn và gợi ý tự nối với ô", async ({ page }) => {
  const input = page.locator(`${sec("basic")} input`)
  await expect(input).toHaveAccessibleName("Email")
  await expect(input).toHaveAccessibleDescription("Dùng để đăng nhập và nhận hoá đơn.")
  await page.locator(`${sec("basic")} label`).click()
  await expect(input).toBeFocused()
})

test("field: invalid hiện lỗi, ẩn gợi ý, ô có aria-invalid", async ({ page }) => {
  const input = page.locator(`${sec("invalid")} input`)
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(page.locator(`${sec("invalid")} [data-slot=field-error]`)).toBeVisible()
  await expect(page.locator(`${sec("invalid")} [data-slot=field-description]`)).toBeHidden()
  await expect(input).toHaveAccessibleDescription("Email chưa đúng định dạng.")
  // Icon lỗi chỉ để nhìn.
  await expect(page.locator(`${sec("invalid")} [data-slot=field-error] > [aria-hidden=true]`)).toHaveCount(1)
})

test("field: kiểm tra khi rời ô hiện đúng lỗi theo match", async ({ page }) => {
  const input = page.locator(`${sec("validation")} input`)
  // Dòng lỗi cũ còn trong trang tới đầu khung hình sau, Base UI gỡ nó trước khi vẽ.
  const error = page.locator(`${sec("validation")} [data-slot=field-error]:not([data-ending-style])`)
  await expect(error).toHaveCount(0)
  await input.fill("ab")
  await input.blur()
  await expect(error).toHaveText("Tên cần ít nhất 3 ký tự.")
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await input.fill("")
  await input.blur()
  await expect(error).toHaveText("Nhập tên hiển thị.")
  await input.fill("Olivia")
  await input.blur()
  await expect(error).toHaveCount(0)
})

test("field: luật của bạn (validate) hiện sau luật của trình duyệt, mỗi lúc một câu; đúng thì gợi ý trở lại", async ({ page }) => {
  const input = page.locator(`${sec("own-rule")} input`)
  const error = page.locator(`${sec("own-rule")} [data-slot=field-error]:not([data-ending-style])`)
  const hint = page.locator(`${sec("own-rule")} [data-slot=field-description]`)
  const STEPS = [
    ["ten", "Email có dạng ten@vidu.com."],
    ["a@b", "Dùng email công ty, đuôi @vidu.com."],
    ["", "Nhập email công ty."],
  ] as const
  for (const [text, line] of STEPS) {
    await input.fill(text)
    await input.blur()
    await expect(error).toHaveText(line)
    await expect(input).toHaveAccessibleDescription(line)
    await expect(hint).toHaveCount(0)
  }
  await input.fill("lan@vidu.com")
  await input.blur()
  await expect(error).toHaveCount(0)
  await expect(hint).toHaveText("Dùng để đăng nhập.")
})

test("field: tone warning, success luôn có icon; size sm chữ 12 px, md 14 px", async ({ page }) => {
  await expect(page.locator(`${sec("tone")} [data-slot=field-description] > [aria-hidden=true]`)).toHaveCount(2)
  const sizes = await page
    .locator(`${sec("size")} [data-slot=field-description]`)
    .evaluateAll((els) => els.map((e) => getComputedStyle(e).fontSize))
  expect(sizes).toEqual(["12px", "14px"])
})

test("field: FieldSet lấy FieldLegend làm tên nhóm; Field khoá thì ô khoá", async ({ page }) => {
  await expect(page.locator(`${sec("horizontal")} fieldset`)).toHaveAccessibleName("Thông báo")
  await expect(page.locator(`${sec("disabled")} input`)).toBeDisabled()
  await expect(page.locator(`${sec("disabled")} [data-slot=field]`)).toHaveAttribute("data-disabled", "")
})

test(".Hint text Stable: icon 16 (sm, md) và 20 (lg, xl) ở gợi ý và lỗi", async ({ page }) => {
  await page.goto("/review/hint-text")
  await ready(page)
  const w = await page.evaluate(() =>
    [...document.querySelectorAll("#default [data-slot=field-description] svg")].map((s) => s.getBoundingClientRect().width)
  )
  expect(w).toEqual([16, 16, 20, 20])
  const err = await page.evaluate(() =>
    [...document.querySelectorAll("#invalid [data-slot=field-error] svg")].map((s) => s.getBoundingClientRect().width)
  )
  expect(err).toEqual([16, 16, 20, 20])
})

test("field ngang: nhãn dài xuống dòng thì Checkbox, Radio, Switch vẫn ngang giữa dòng chữ đầu, mọi cỡ", async ({ page }) => {
  for (const name of ["checkbox", "radio-group", "switch"]) {
    await page.goto(`/docs/components/${name}`)
    await ready(page)
    // Kéo hẹp mọi hàng có ô và nhãn đứng cạnh nhau, thay nhãn bằng chữ dài để chắc chắn xuống dòng.
    const rows = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("[data-slot=field], [data-slot=field-item]")].flatMap((row) => {
        const box = row.querySelector<HTMLElement>(":scope > :is([data-slot=checkbox], [data-slot=radio-group-item], [data-slot=switch])")
        const label = row.querySelector<HTMLElement>(":scope > [data-slot=field-label]")
        const text = label?.querySelector("span span")
        // Chỉ xét ô và nhãn cùng cỡ như Figma (mặc định sm).
        if (!box?.offsetHeight || !label || !text || row.querySelector("[data-slot=field-content]")) return []
        row.style.width = "150px"
        text.textContent = "Strategy and consulting for growing teams"
        const line = parseFloat(getComputedStyle(label).lineHeight)
        const a = box.getBoundingClientRect()
        const b = label.getBoundingClientRect()
        return [{ size: box.dataset.size, lines: Math.round(b.height / line), lech: a.top + a.height / 2 - (b.top + line / 2) }]
      })
    )
    expect(rows.length, name).toBeGreaterThan(2)
    for (const r of rows) {
      expect(r.lines, `${name} ${r.size}`).toBeGreaterThan(1)
      expect(Math.abs(r.lech), `${name} ${r.size}`).toBeLessThanOrEqual(0.5)
    }
  }
})

test("field trong form: thiếu ngày thì báo lỗi và focus về nút chọn ngày; đủ thì form nhận đúng giá trị từng loại ô", async ({ page }) => {
  const demo = page.locator(sec("in-form"))
  const submit = demo.getByRole("button", { name: "Đặt bàn" })
  const date = demo.getByRole("button", { name: "Ngày đến" })
  const sent = demo.locator("pre[aria-live]")
  await submit.click()
  await expect(demo.getByText("Chọn ngày đến.", { exact: true })).toBeVisible()
  await expect(date).toBeFocused()
  await expect(date).toHaveAccessibleDescription("Chọn ngày đến.")
  await expect(sent).toHaveText("")

  await date.press("Enter")
  await expect(page.getByRole("button", { name: "Tuesday, October 6, 2026" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await page.getByRole("button", { name: "Apply" }).click()
  await expect(date).toHaveAccessibleName("Ngày đến Oct 7, 2026")
  await expect(demo.getByText("Chọn ngày đến.", { exact: true })).toHaveCount(0)
  await demo.getByRole("button", { name: "Increase" }).click()
  await demo.getByRole("radio", { name: "Sân vườn" }).click()
  await submit.click()
  await expect(sent).not.toHaveText("")
  expect(JSON.parse(await sent.innerText())).toEqual({ date: "2026-10-07", time: "18:30", guests: 3, area: "garden" })
})

test("field: gõ sai rồi bấm ngay nút bên dưới, câu lỗi vừa hiện không làm trượt cú bấm", async ({ page }) => {
  await page.goto("/review/date-time")
  await hydrated(page)
  const form = page.getByRole("region", { name: "Native form", exact: true })
  const start = form.getByRole("textbox", { name: "Start date" })
  const end = form.getByRole("textbox", { name: "End date" })
  const book = form.getByRole("button", { name: "Book" })
  const held = page.locator("[data-slot=field][data-held]")
  const top = async () => (await book.boundingBox())!.y
  await form.getByRole("combobox", { name: "Pickup time" }).fill("9:30")
  await form.getByRole("textbox", { name: "Meeting" }).fill("10/08/2026")
  await form.getByRole("textbox", { name: "Time" }).fill("9:30")
  await start.fill("10/14/2026")
  await end.fill("10/20/2026")

  // Bấm trong chính trường đang gõ: trường vẫn được đổi chiều cao (kéo Textarea cao lên).
  const inside = (await start.boundingBox())!
  await page.mouse.move(inside.x + 20, inside.y + 10)
  await page.mouse.down()
  await expect(held).toHaveCount(0)
  await page.mouse.up()

  // Chữ dở dang chỉ thành lỗi khi rời ô, tức là đúng lúc chuột nhấn xuống nút.
  await end.fill("99")
  const before = await top()
  const box = (await book.boundingBox())!
  // Sát mép trên của nút: câu lỗi cao 26 px, đẩy nút xuống là trượt.
  await page.mouse.move(box.x + box.width / 2, box.y + 6)
  await page.mouse.down()
  await expect(held).toHaveCount(1)
  // Người dùng giữ chuột khoảng 100 ms: câu lỗi đã có trong trang mà nút vẫn đứng yên.
  await expect(form.locator("[data-slot=field-error]")).toHaveCount(1)
  expect(await top()).toBe(before)
  await page.mouse.up()
  // Form nhận được cú bấm: đưa focus về ô sai.
  await expect(end).toBeFocused()
  await expect(held).toHaveCount(0)
  await expect(form.getByText("Enter a date as MM/DD/YYYY")).toBeVisible()
  expect(await top()).toBeGreaterThan(before)
})

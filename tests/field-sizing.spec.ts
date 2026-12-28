import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// Safari trước 26.2 và Firefox trước 152 chưa có field-sizing: component tự đo để ô vẫn cao theo chữ.
// Test giả làm trình duyệt đó, rồi so chiều cao từng ô với trình duyệt đã có.

const PAGE = "/review/field-sizing"

async function open(page: Page, old: boolean) {
  // "ResizeObserver loop…" không phải exception nên Playwright không báo; nơi dùng thì nhận nó ở window.onerror.
  await page.addInitScript(() => {
    addEventListener("error", (event) => {
      document.documentElement.dataset.error = event.message
    })
  })
  if (old)
    await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS) as (...args: string[]) => boolean
      CSS.supports = (...args: string[]) =>
        args[0] !== "field-sizing" && supports(...args)
      const sheet = new CSSStyleSheet()
      sheet.replaceSync("input, textarea { field-sizing: fixed !important }")
      document.adoptedStyleSheets.push(sheet)
    })
  await page.goto(PAGE)
  await ready(page)
  await page.evaluate(() => document.fonts.ready)
}

const box = (page: Page, name: string) =>
  page.getByRole("textbox", { name, exact: true, includeHidden: true })

/** Chiều cao từng ô, làm tròn; ô đang ẩn là 0. */
const heights = (page: Page) =>
  page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll("textarea")].map((el) => [
        el.getAttribute("aria-label"),
        Math.round(el.getBoundingClientRect().height),
      ])
    )
  )

/** Làm một loạt việc rồi ghi lại chiều cao sau mỗi việc. */
async function walk(page: Page) {
  const seen: Record<string, Record<string, number>> = {}
  const record = async (step: string) => {
    // Hai khung hình: ResizeObserver chạy sau khi dàn trang.
    await page.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done))
        )
    )
    seen[step] = await heights(page)
  }
  await record("mở trang")

  await box(page, "Heading").focus()
  await page.keyboard.press("End")
  await page.keyboard.type(" and even more words")
  await box(page, "Question").fill("One\nTwo\nThree\nFour")
  await box(page, "Note").fill("Short")
  await box(page, "Form note").fill("One\nTwo\nThree\nFour\nFive\nSix")
  await record("gõ")

  await page.getByRole("button", { name: "Clear reply" }).click()
  await box(page, "Question").press("Enter")
  await expect(box(page, "Question")).toHaveValue("")
  // Sau cùng: form xoá chữ mà React không vẽ lại ô nào.
  await page.getByRole("button", { name: "Reset form" }).click()
  await record("nơi dùng xoá chữ")

  await page.getByRole("button", { name: "Change width" }).click()
  await record("khung rộng ra")

  await page.getByRole("button", { name: "Show hidden note" }).click()
  await expect(box(page, "Hidden note")).toBeVisible()
  await record("hiện ô đang ẩn")

  // Đổi thẳng trên DOM: khung co lại vì trang, vì xoay máy, không có lần vẽ nào của React.
  const frame = page.locator("[data-frame]")
  await frame.evaluate((el) => (el.style.width = "10rem"))
  await record("khung hẹp lại, React không vẽ lại")

  // Chiều cao tối thiểu theo breakpoint: tăng rồi giảm thì ô cũng phải thấp lại.
  const tall = await page.addStyleTag({
    content: "textarea { min-height: 300px }",
  })
  await box(page, "Note").fill("Short!")
  await record("chiều cao tối thiểu tăng")
  await tall.evaluate((el) => el.parentNode!.removeChild(el))
  await record("chiều cao tối thiểu về như cũ")

  // Font tới sau: đưa một font rộng hơn vào dưới tên Inter.
  await page.evaluate(async () => {
    const file = [...document.styleSheets]
      .flatMap((sheet) =>
        [...sheet.cssRules].map((rule) => ({ rule, base: sheet.href }))
      )
      .flatMap(({ rule, base }) =>
        rule instanceof CSSFontFaceRule &&
        /^"?Geist Mono"?$/.test(rule.style.getPropertyValue("font-family")) &&
        /^U\+0-FF/i.test(rule.style.getPropertyValue("unicode-range"))
          ? new URL(
              rule.style.getPropertyValue("src").match(/url\("(.+?)"\)/)![1]!,
              base!
            ).href
          : []
      )[0]!
    const wide = new FontFace("Inter", `url("${file}")`, {
      weight: "100 900",
    })
    document.fonts.add(wide)
    await wide.load()
  })
  await record("font tới sau")
  return seen
}

test("ô nhiều dòng cao như nhau ở trình duyệt có và chưa có field-sizing", async ({
  page,
  browser,
}) => {
  await open(page, false)
  const now = await walk(page)

  const context = await browser.newContext()
  const other = await context.newPage()
  await open(other, true)
  expect(await walk(other)).toEqual(now)
  await expect(other.locator("html")).not.toHaveAttribute("data-error")
  await context.close()

  // Số đo có thật sự đổi theo chữ hay không: tiêu đề nhiều dòng, ô trống thấp lại, ô bị chặn chiều cao thì dừng ở mức chặn.
  const start = now["mở trang"]!
  expect(start["Heading"]).toBeGreaterThan(100)
  expect(start["Inline question"]).toBe(240)
  expect(start["Fixed note"]).toBe(200)
  expect(start["Tall note"]).toBe(160)
  // Chữ gợi ý dài hiện đủ dòng, kể cả đệm: 7 dòng trong Textarea, 2 dòng trong ô chat một hàng và tiêu đề.
  expect(start["Empty note"]).toBe(7 * 20 + 24)
  expect(start["Long hint"]).toBe(2 * 24 + 12)
  expect(start["Empty heading"]).toBe(2 * 30 + 8)
  // 9 dòng, đệm trên dưới, viền 4 px nơi dùng đặt.
  expect(start["Bordered note"]).toBe(9 * 20 + 24 + 8)
  expect(start["Hidden note"]).toBe(0)
  expect(now["nơi dùng xoá chữ"]!["Reply"]).toBeLessThan(start["Reply"]!)
  expect(now["gõ"]!["Form note"]).toBe(6 * 20 + 24)
  expect(now["nơi dùng xoá chữ"]!["Form note"]).toBe(112)
  expect(now["hiện ô đang ẩn"]!["Hidden note"]).toBeGreaterThan(200)
  const narrow = now["khung hẹp lại, React không vẽ lại"]!
  expect(narrow["Empty note"]).toBeGreaterThan(start["Empty note"]!)
  expect(now["chiều cao tối thiểu tăng"]!["Reply"]).toBe(300)
  expect(now["chiều cao tối thiểu về như cũ"]).toEqual(narrow)
  expect(now["font tới sau"]!["Heading"]).toBeGreaterThan(narrow["Heading"]!)
})

test("rows là số dòng tối thiểu, không thấp hơn mức của size", async ({
  page,
}) => {
  await open(page, false)
  const now = await heights(page)
  // Số dòng × 20 hoặc 24, cộng đệm trên dưới.
  expect(now["Eight rows"]).toBe(8 * 20 + 24)
  expect(now["One row"]).toBe(112)
  expect(now["Nine rows"]).toBe(9 * 24 + 24)
  expect(now["Four rows"]).toBe(4 * 24)
  expect(now["Three rows"]).toBe(3 * 24 + 12)
  expect(now["Question"]).toBe(2 * 24)
})

test("trình duyệt cũ: kéo góc ô rồi thì giữ cỡ người dùng chọn", async ({
  page,
  browserName,
}) => {
  await open(page, true)
  const note = box(page, "Note")
  await note.scrollIntoViewIfNeeded()
  const from = (await note.boundingBox())!
  if (browserName === "webkit") {
    // WebKit của Playwright không kéo được góc ô: đặt thẳng chiều cao vào style, đúng việc trình duyệt làm khi kéo.
    await note.evaluate(
      (el, height) => (el.style.height = `${height}px`),
      from.height + 60
    )
  } else {
    await page.mouse.move(from.x + from.width - 4, from.y + from.height - 4)
    await page.mouse.down()
    await page.mouse.move(from.x + from.width - 4, from.y + from.height + 56, {
      steps: 4,
    })
    await page.mouse.up()
  }
  const dragged = (await note.boundingBox())!.height
  expect(dragged).toBeGreaterThan(from.height + 40)
  await note.fill("Short")
  await page.getByRole("button", { name: "Change width" }).click()
  expect((await note.boundingBox())!.height).toBe(dragged)
})

test("trình duyệt cũ: xoá một chữ ở cuối trang không làm trang nhảy chỗ", async ({
  page,
}) => {
  await open(page, true)
  const last = box(page, "Last note")
  await last.focus()
  await page.keyboard.press("Control+End")
  await page.evaluate(() =>
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" })
  )
  const before = await page.evaluate(() => scrollY)
  expect(before).toBeGreaterThan(300)
  await page.keyboard.press("Backspace")
  await expect(last).toHaveValue(/Line 4$/)
  expect(await page.evaluate(() => scrollY)).toBe(before)
})

for (const old of [false, true])
  test(`ref của nơi dùng vẫn trỏ vào ô, ${old ? "trình duyệt cũ" : "trình duyệt mới"}`, async ({
    page,
  }) => {
    await open(page, old)
    for (const name of ["heading", "note", "reply", "question"]) {
      await page.getByRole("button", { name: `Focus ${name}` }).click()
      await expect(
        box(page, name[0]!.toUpperCase() + name.slice(1))
      ).toBeFocused()
    }
  })

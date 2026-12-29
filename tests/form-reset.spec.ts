import { expect, test, type Locator, type Page } from "@playwright/test"

import { data, shown } from "./form-values"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Form nhập lại: người dùng bấm nút type="reset", mã gọi form.reset(), hoặc React 19 tự làm sau khi action gửi xong. Trình duyệt chỉ
// đưa ô của chính nó về giá trị đầu, nên mọi ô của Healing phải tự về theo: chữ, lựa chọn đang hiện và giá trị gửi đi.

type Change = (page: Page, box: Locator) => Promise<void>

const press =
  (...keys: string[]): Change =>
  async (page) => {
    for (const key of keys) await page.keyboard.press(key)
  }

/** Gõ đè lên ô đang focus. */
const write =
  (text: string, ...then: string[]): Change =>
  async (page, box) => {
    await page.keyboard.press("ControlOrMeta+A")
    await page.keyboard.type(text)
    await press(...then)(page, box)
  }

const inOrder =
  (...steps: Change[]): Change =>
  async (page, box) => {
    for (const step of steps) await step(page, box)
  }

/** Lựa chọn đầu tiên chưa chọn. */
const other: Change = (_, box) =>
  box.getByRole("radio", { checked: false, disabled: false }).first().click()
const turnOn: Change = (_, box) =>
  box.getByRole("button", { pressed: false }).first().click()

const pick =
  (name: string, ...then: string[]): Change =>
  async (page, box) => {
    await box.getByRole("combobox").first().click()
    await clickItem(page.getByRole("option", { name, exact: true }))
    await press(...then)(page, box)
    await expect(page.getByRole("listbox")).toBeHidden()
  }

const pickDay: Change = async (page, box) => {
  await box.getByRole("button").first().click()
  const sheet = page.getByRole("dialog")
  await settled(sheet)
  for (const day of ["October 9, 2026", "October 10, 2026"])
    await sheet.getByRole("button", { name: day }).click()
  await sheet.getByRole("button", { name: "Apply" }).click()
  await expect(sheet).toBeHidden()
}

const writeHex: Change = async (page, box) => {
  const hex = box.getByRole("textbox", { name: "Hex color" })
  await hex.click()
  await write("1570EF", "Enter")(page, hex)
}
const writeHexInPopup: Change = async (page, box) => {
  await box.getByRole("button").first().click()
  const popup = page.getByRole("dialog")
  await settled(popup)
  await writeHex(page, popup)
  await page.keyboard.press("Escape")
  await expect(popup).toBeHidden()
}

const PHOTO = {
  name: "photo.png",
  mimeType: "image/png",
  buffer: Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "base64"
  ),
}

/** Cách đổi giá trị của từng loại ô, sau khi đã bấm nhãn. */
const CHANGE: Record<string, Change> = {
  input: write("12"),
  "input-select-start": write("12"),
  "input-select-end": write("12"),
  "input-group": write("12"),
  textarea: write("12"),
  "password-input": write("12"),
  "number-input": write("12"),
  "inline-field": write("12"),
  "inline-field-number": write("12"),
  "inline-field-color": writeHexInPopup,
  "input-otp": write("1234"),
  "search-bar": write("12"),
  "tag-input": write("news", "Enter"),
  "tag-input-select": write("news", "Enter"),
  "color-input": write("1570EF", "Tab"),
  "color-picker": writeHex,
  "color-picker-swatches": other,
  "gradient-picker": press("ArrowRight"),
  "image-fill-picker": (_, box) =>
    box.locator("input[type=file]").setInputFiles(PHOTO),
  "fill-picker": writeHex,
  "fill-picker-popover": writeHexInPopup,
  "color-picker-popover-select": writeHexInPopup,
  "color-picker-popover": writeHexInPopup,
  "native-select": async (_, box) => {
    await box.locator("select").selectOption({ index: 1 })
  },
  select: pick("Banana"),
  combobox: pick("Da Nang"),
  "combobox-chips": pick("Da Nang", "Escape"),
  "date-input": write("10092026"),
  "date-input-time": inOrder(write("10092026", "Tab"), write("1030a", "Tab")),
  "date-input-range": inOrder(write("10092026", "Tab"), write("10102026")),
  "date-picker": pickDay,
  "date-picker-range": pickDay,
  "date-picker-modal": pickDay,
  "date-picker-sheet": pickDay,
  "time-picker": write("1030a", "Tab"),
  slider: press("ArrowRight"),
  "slider-field": press("ArrowRight"),
  "slider-range": press("ArrowRight"),
  "rating-input": other,
  "rating-scale": other,
  "segmented-control": other,
  "color-swatch-group": other,
  "time-slot-group": other,
  "time-slot-picker": other,
  "wheel-picker": press("ArrowDown"),
  "radio-group": other,
  "checkbox-group": (_, box) =>
    box.getByRole("checkbox", { checked: false }).first().click(),
  "toggle-group": turnOn,
  "chip-group": turnOn,
  "radio-group-ids": other,
  "radio-group-other": other,
  "radio-group-mixed": other,
  // Bấm nhãn là đã đổi.
  checkbox: press(),
  switch: press(),
  "rich-text-editor": write("hi"),
}

/** Trang giữ giá trị (Calendar không tự giữ), hoặc ô không có giá trị nào để giữ. */
const HELD = ["calendar", "calendar-multiple", "calendar-range"]
const NOTHING = ["file-upload", "image-upload"]

const both = async (box: Locator) => [await shown(box), await data(box)]

const button = (box: Locator, name: string) =>
  box.getByRole("button", { name, exact: true })

/** Mở trang; trong lúc chạy, trang không được báo lỗi nào. */
async function open(page: Page, path: string) {
  const problems: string[] = []
  page.on("pageerror", (error) => problems.push(String(error)))
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text())
  })
  await page.goto(path)
  await ready(page)
  return problems
}

/** Chia đều để chạy song song: mỗi trang có vài chục form. */
const inParts = (names: string[], size: number) =>
  Array.from({ length: Math.ceil(names.length / size) }, (_, i) =>
    names.slice(i * size, (i + 1) * size)
  )

test.describe("mọi loại ô về giá trị đầu khi form nhập lại", () => {
  for (const names of inParts(Object.keys(CHANGE), 9))
    test(names.join(", "), async ({ page }) => {
      const problems = await open(page, "/review/form-reset")
      for (const name of names)
        await test.step(name, async () => {
          const box = page.locator(`[data-case="${name}"]`)
          const start = await both(box)
          const change = async () => {
            await box.locator("label").first().click()
            await CHANGE[name](page, box)
            // Cả hình lẫn giá trị gửi đi đều đã đổi.
            await expect.poll(() => shown(box)).not.toBe(start[0])
            await expect.poll(() => data(box)).not.toBe(start[1])
          }

          await change()
          await button(box, "Reset").click()
          await expect.poll(() => both(box), "nút Reset").toEqual(start)

          await change()
          await button(box, "Reset").focus()
          await box.evaluate((form: HTMLFormElement) => form.reset())
          await expect.poll(() => both(box), "form.reset()").toEqual(start)

          await change()
          const values = await data(box)
          await button(box, "Send").click()
          await expect(box.locator("[data-result]")).toHaveText(values)
          await expect.poll(() => both(box), "React sau action").toEqual(start)
        })
      expect(problems).toEqual([])
    })

  test("trang có đủ các loại ô trong bảng", async ({ page }) => {
    await open(page, "/review/form-reset")
    const found = await page
      .locator("[data-case]")
      .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.case))
    expect(found.toSorted()).toEqual(
      [...Object.keys(CHANGE), ...HELD, ...NOTHING].toSorted()
    )
  })
})

test("lịch do trang giữ giá trị: form nhập lại vẫn hiện và gửi giá trị của trang", async ({
  page,
}) => {
  await open(page, "/review/form-reset")
  for (const name of HELD) {
    const box = page.locator(`[data-case="${name}"]`)
    const start = await both(box)
    await box.getByRole("button", { name: "October 15, 2026" }).click()
    await expect.poll(() => both(box)).not.toEqual(start)
    const changed = await both(box)
    await button(box, "Reset").click()
    expect(await both(box)).toEqual(changed)
  }
})

test("Enter ngay trong ô: gửi giá trị vừa gõ, ô về giá trị đầu, con trỏ vẫn ở trong ô", async ({
  page,
}) => {
  const problems = await open(page, "/review/form-reset")
  // Thẻ chữ: Enter đầu tiên là thêm thẻ.
  const typed: Record<string, [text: string, sent: string, enters?: number]> = {
    input: ["12", "12"],
    "password-input": ["12", "12"],
    "number-input": ["12", "12"],
    "inline-field-number": ["12", "12"],
    "input-otp": ["1234", "1234"],
    "search-bar": ["12", "12"],
    "color-input": ["1570EF", "#1570EF"],
    "date-input": ["10092026", "2026-10-09"],
    "time-picker": ["1030a", "10:30"],
    "tag-input": ["news", "one,two,news", 2],
  }
  for (const [name, [text, sent, enters = 1]] of Object.entries(typed))
    await test.step(name, async () => {
      const box = page.locator(`[data-case="${name}"]`)
      const start = await data(box)
      const values = () =>
        box
          .locator("input:not([aria-hidden=true], [type=hidden])")
          .evaluateAll((all) =>
            all.map((input) => (input as HTMLInputElement).value)
          )
      const before = await values()
      await box.locator("label").first().click()
      await write(text)(page, box)
      for (let i = 0; i < enters; i++) await page.keyboard.press("Enter")
      await expect(box.locator("[data-result]")).toHaveText(
        JSON.stringify([["value", sent]])
      )
      await expect.poll(values).toEqual(before)
      expect(await data(box)).toBe(start)
      await expect(
        box.locator("[data-slot=field]").locator("input:focus")
      ).toHaveCount(1)
      await page.keyboard.press("Escape")
    })
  expect(problems).toEqual([])
})

test.describe("chữ gõ dở, chưa thành giá trị: nhập lại là bỏ", () => {
  test.use({ hasTouch: true })
  const HALF: [name: string, half: Change][] = [
    ["color-input", write("zz")],
    ["date-input", write("99")],
    ["date-input-time", write("99")],
    // Ô giờ của cùng khung đó.
    ["date-input-time", inOrder(press("Tab"), write("zz"))],
    ["date-input-range", write("99")],
    ["time-picker", write("zz")],
    ["tag-input", write("ne")],
    ["number-input", write("1")],
    ["inline-field-number", write("1")],
    ["slider-field", write("1")],
  ]
  const WAYS: Record<string, (box: Locator) => Promise<void>> = {
    "bấm nút Reset": (box) => button(box, "Reset").click(),
    "chạm nút Reset": (box) => button(box, "Reset").tap(),
    "form.reset() lúc còn ở trong ô, sau đó mới rời ô": async (box) => {
      await box.evaluate((form: HTMLFormElement) => form.reset())
      await button(box, "Reset").focus()
    },
  }
  for (const [way, reset] of Object.entries(WAYS))
    test(way, async ({ page }) => {
      const problems = await open(page, "/review/form-reset")
      for (const [name, half] of HALF)
        await test.step(name, async () => {
          const box = page.locator(`[data-case="${name}"]`)
          const wrong = box.locator("[aria-invalid=true], [data-invalid]")
          const start = await both(box)
          await box.locator("label").first().click()
          // Slider field: bấm vào con số thì mới có ô để gõ.
          const number = box.locator("[data-slot=slider-field-value]")
          if (await number.count()) await number.click()
          await half(page, box)
          expect(await shown(box), "đã gõ").not.toBe(start[0])
          await reset(box)
          await expect.poll(() => both(box)).toEqual(start)
          // Rời ô là lúc chữ đang gõ thành giá trị: nó không được quay lại sau khi form đã nhập lại.
          await page.waitForTimeout(100)
          expect(await both(box)).toEqual(start)
          await expect(wrong).toHaveCount(0)
        })
      expect(problems).toEqual([])
    })
})

const REQUIRED: Record<string, Change> = {
  ...CHANGE,
  "input-otp": write("12"),
  select: pick("B"),
}

const REQUIRED_NAMES = [
  "input",
  "input-group",
  "textarea",
  "number-input",
  "inline-field",
  "input-otp",
  "search-bar",
  "tag-input",
  "native-select",
  "select",
  "combobox",
  "date-input",
  "date-input-time",
  "date-input-range",
  "date-picker",
  "date-picker-range",
  "time-picker",
  "rating-input",
  "segmented-control",
  "color-swatch-group",
  "time-slot-group",
  "time-slot-picker",
  "radio-group",
  "toggle-group",
  "chip-group",
  "checkbox",
  "switch",
  "image-fill-picker",
  "rich-text-editor",
]

test.describe("ô bắt buộc: gửi xong, trống lại thì không báo thiếu; nhập lại thì câu lỗi mất", () => {
  for (const part of inParts(REQUIRED_NAMES, 8))
    test(part.join(", "), async ({ page }) => {
      const problems = await open(page, "/review/form-reset/required")
      for (const name of part)
        await test.step(name, async () => {
          const box = page.locator(`[data-case="${name}"]`)
          const wrong = box.locator(
            "[data-slot=field-error], [aria-invalid=true], [data-invalid]"
          )
          const empty = await data(box)
          await box.locator("label").first().click()
          await REQUIRED[name](page, box)
          await expect.poll(() => data(box)).not.toBe(empty)
          await button(box, "Send").click()
          await expect(box.locator("[data-result]")).not.toBeEmpty()
          await expect.poll(() => data(box)).toBe(empty)
          await expect(wrong).toHaveCount(0)

          // Việc kiểm vẫn còn: gửi khi ô trống thì báo như thường. Nhập lại thì câu lỗi mất, lần gửi sau lại báo.
          for (let times = 0; times < 2; times++) {
            await button(box, "Send").click()
            await expect(box.locator("[data-slot=field-error]")).toBeVisible()
            await button(box, "Reset").click()
            await expect(wrong).toHaveCount(0)
          }
        })
      expect(problems).toEqual([])
    })
})

test.describe("kiểm lúc rời ô (onBlur), chạm nút nhập lại khi còn đang ở trong ô: form vừa xoá không báo thiếu", () => {
  // Ngón tay: mousedown (focus rời ô), mouseup, click liền một mạch. Ô phải báo rời đi, Field phải kiểm xong trước cú click xoá form.
  test.use({ hasTouch: true })
  for (const part of inParts(REQUIRED_NAMES, 8))
    test(part.join(", "), async ({ page }) => {
      const problems = await open(page, "/review/form-reset/required")
      await page.getByRole("button", { name: "Check on blur" }).click()
      for (const name of part)
        await test.step(name, async () => {
          const box = page.locator(`[data-case="${name}"]`)
          const empty = await data(box)
          await box.locator("label").first().click()
          await REQUIRED[name](page, box)
          await expect.poll(() => data(box)).not.toBe(empty)
          await button(box, "Reset").tap()
          await expect.poll(() => data(box)).toBe(empty)
          // Câu lỗi tới muộn thì tới ngay ở nhịp sau: chờ thêm một chút rồi mới xem.
          await page.waitForTimeout(100)
          await expect(
            box.locator(
              "[data-slot=field-error], [aria-invalid=true], [data-invalid]"
            )
          ).toHaveCount(0)
        })
      expect(problems).toEqual([])
    })
})

test.describe("các cách dùng form", () => {
  const START = [
    ["title", "Weekly"],
    ["count", "3"],
    ["room", "a"],
    ["city", "han"],
    ["floor", "1"],
    ["plan", "day"],
    ["extras", "screen"],
  ]
  const CHANGED = [
    ["title", "Monthly"],
    ["count", "7"],
    ["room", "c"],
    ["city", "hue"],
    ["floor", "2"],
    ["plan", "week"],
    ["extras", "screen"],
    ["extras", "tea"],
    ["remind", "on"],
  ]
  /** Phần đang hiện của ô lấy từ Base UI: chữ trên nút, dấu chọn. */
  const seen = (box: Locator) =>
    box.evaluate((el) =>
      [
        el.querySelector("[data-slot=select-value]")?.textContent,
        ...[...el.querySelectorAll("[aria-checked]")].map(
          (part) => part.ariaChecked
        ),
      ].join()
    )
  const SEEN_START = "Room A,true,false,true,false,false"
  const SEEN_CHANGED = "Room C,false,true,true,true,true"

  async function fill(page: Page, box: Locator) {
    await box.getByRole("textbox", { name: "Title" }).fill("Monthly")
    await box.getByRole("textbox", { name: "Count" }).fill("7")
    await box.getByRole("combobox", { name: "Room" }).click()
    await clickItem(page.getByRole("option", { name: "Room C" }))
    await box.getByRole("combobox", { name: "City" }).click()
    await clickItem(page.getByRole("option", { name: "Hue" }))
    await box.getByRole("combobox", { name: "Floor" }).selectOption("2")
    await box.getByRole("radio", { name: "Week" }).click()
    await box.getByRole("checkbox", { name: "Tea" }).click()
    await box.getByRole("switch", { name: "Remind" }).click()
    await expect.poll(() => data(box)).toBe(JSON.stringify(CHANGED))
    expect(await seen(box)).toBe(SEEN_CHANGED)
  }
  const expectData = async (box: Locator, values: string[][], look: string) => {
    await expect.poll(() => data(box)).toBe(JSON.stringify(values))
    await expect.poll(() => seen(box)).toBe(look)
  }

  async function openCase(page: Page, name: string) {
    const problems = await open(page, "/review/form-reset/cases")
    return { problems, box: page.locator(`[data-case="${name}"]`) }
  }

  test("lưu xong trả về giá trị mới làm defaultValue: ô giữ nguyên, lần nhập lại sau về giá trị vừa lưu", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "saved")
    await expectData(box, START, SEEN_START)
    await fill(page, box)
    await button(box, "Send").click()
    await expect(box.locator("[data-result]")).toContainText("Monthly")
    await expectData(box, CHANGED, SEEN_CHANGED)

    await box.getByRole("switch", { name: "Remind" }).click()
    await box.getByRole("radio", { name: "Day" }).click()
    await box.getByRole("combobox", { name: "Floor" }).selectOption("3")
    await box.getByRole("textbox", { name: "Count" }).fill("9")
    await button(box, "Reset").click()
    await expectData(box, CHANGED, SEEN_CHANGED)
    // Base UI in lỗi ra console khi defaultValue của một ô tự giữ giá trị đổi: ở đây không được có.
    expect(problems).toEqual([])
  })

  test("máy chủ từ chối và trả lại giá trị đã gửi: giá trị và câu lỗi đều còn", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "refused")
    await fill(page, box)
    await button(box, "Send").click()
    await expect(box.locator("[data-slot=field-error]")).toHaveText([
      "Taken at that time.",
      "No tea left.",
    ])
    await expectData(box, CHANGED, SEEN_CHANGED)
    // Sửa ô nào thì câu lỗi của ô đó mất.
    await box.getByRole("checkbox", { name: "Tea" }).click()
    await expect(
      box.locator("[data-slot=field-error]:not([data-ending-style])")
    ).toHaveText(["Taken at that time."])
    expect(problems).toEqual([])
  })

  test("nơi dùng chặn bằng preventDefault trong onReset: không ô nào đổi", async ({
    page,
  }) => {
    const { box } = await openCase(page, "stopped")
    await fill(page, box)
    await button(box, "Reset").click()
    await expectData(box, CHANGED, SEEN_CHANGED)
  })

  test("trang giữ giá trị: nhập lại không đổi gì, form vẫn gửi đúng thứ đang hiện", async ({
    page,
  }) => {
    const { box } = await openCase(page, "controlled")
    await fill(page, box)
    await button(box, "Reset").click()
    await expectData(box, CHANGED, SEEN_CHANGED)
    await box.evaluate((form: HTMLFormElement) => form.reset())
    await expectData(box, CHANGED, SEEN_CHANGED)
  })

  test("ô đứng ngoài form, nối bằng thuộc tính form: về cùng form", async ({
    page,
  }) => {
    const { box } = await openCase(page, "outside")
    await fill(page, box)
    await button(box, "Reset").click()
    await expectData(box, START, SEEN_START)
  })

  test("value lúc đầu undefined rồi mới có: hiện khi có, trống lại khi bị xoá", async ({
    page,
  }) => {
    const { box } = await openCase(page, "late")
    const none = "Choose,false,false,false,false,false"
    expect(await seen(box)).toBe(none)
    await button(box, "Load").click()
    await expectData(box, START, SEEN_START)
    await button(box, "Clear").click()
    await expect.poll(() => seen(box)).toBe(none)
  })

  test("Field kiểm ngay khi đổi: nhập lại thì ô bắt buộc trống mà không báo lỗi", async ({
    page,
  }) => {
    const { box } = await openCase(page, "quick")
    await pick("Room B")(page, box)
    await button(box, "Reset").click()
    await expect(box.getByRole("combobox")).toHaveText("Choose")
    await expect(box.locator("[data-slot=field-error]")).toHaveCount(0)
    await expect(box.locator("[aria-invalid=true]")).toHaveCount(0)
  })

  test("luật riêng (validate) và actionsRef của nơi dùng: nhập lại bỏ câu lỗi, không gọi luật thêm", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "own-rule")
    const error = box.locator("[data-slot=field-error]")
    const input = box.getByRole("textbox", { name: "Title" })
    for (const times of ["1", "2"]) {
      await button(box, "Check").click()
      await expect(error).toHaveText("Only Weekly here.")
      await expect(input).toHaveAttribute("aria-invalid", "true")
      await button(box, "Reset").click()
      await expect(error).toHaveCount(0)
      await expect(input).not.toHaveAttribute("aria-invalid")
      await expect(box.locator("[data-asked]")).toHaveText(times)
    }
    // Ô không còn thuộc tính giả nào: trình duyệt vẫn kiểm nó như thường.
    expect(
      await input.evaluate((el: HTMLInputElement) => [
        el.willValidate,
        Object.hasOwn(el, "willValidate"),
      ])
    ).toEqual([true, false])
    expect(problems).toEqual([])
  })

  test("đang làm dở mà nhập lại: mật khẩu thôi hiện chữ, ảnh đang tải lên bị bỏ, cách viết mã màu giữ nguyên", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "midway")
    const start = await data(box)
    const reset = button(box, "Reset")

    const password = box.getByLabel("Password", { exact: true })
    const eye = button(box, "Show password")
    await password.fill("12")
    await eye.click()
    await expect(password).toHaveAttribute("type", "text")
    await reset.click()
    await expect(password).toHaveAttribute("type", "password")
    await expect(eye).toHaveAttribute("aria-pressed", "false")
    await expect(password).toHaveValue("")

    const photo = box.getByRole("group", { name: "Photo" })
    const upload = photo.getByRole("button", { name: "Click to upload" })
    const send = () =>
      photo.locator("input[type=file]").first().setInputFiles(PHOTO)
    await send()
    await expect(photo.locator("[aria-busy=true]")).toHaveCount(1)
    await reset.click()
    await expect(photo.locator("[aria-busy=true]")).toHaveCount(0)
    await button(box, "Finish upload").click()
    // Ảnh của lượt trước tới lúc này cũng không vào ô: khung vẫn mời chọn ảnh, form không gửi gì.
    await page.waitForTimeout(100)
    await expect(upload).toBeVisible()
    expect(await data(box)).toBe(start)
    // Lượt sau vẫn tải được như thường.
    await send()
    await expect(photo.locator("[aria-busy=true]")).toHaveCount(1)
    await button(box, "Finish upload").click()
    await expect.poll(() => data(box)).toContain("landscape.svg")

    const color = box.getByRole("group", { name: "Color", exact: true })
    const format = color.getByRole("combobox", { name: "Color format" })
    await format.selectOption("rgb")
    const red = color.getByRole("textbox", { name: "Red" })
    const before = await red.inputValue()
    await red.fill("12")
    await red.press("Enter")
    await expect(red).toHaveValue("12")
    await reset.click()
    await expect(red).toHaveValue(before)
    await expect(format).toHaveValue("rgb")
    await expect.poll(() => data(box)).toBe(start)
    expect(problems).toEqual([])
  })

  test("khoảng ngày bắt buộc, lúc đầu mới có một ngày: rời ô thì báo thiếu ngày kia, nhập lại thì thôi báo", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "one-way")
    const error = box.locator("[data-slot=field-error]")
    const wrong = box.locator("[aria-invalid=true]")
    const start = await data(box)
    for (let times = 0; times < 2; times++) {
      await box.getByRole("textbox").last().focus()
      await expect(wrong).toHaveCount(0)
      await page.keyboard.press("Tab")
      await expect(error).toHaveText("Enter a date as MM/DD/YYYY")
      await expect(wrong).not.toHaveCount(0)
      await button(box, "Reset").click()
      await expect(error).toHaveCount(0)
      await expect(wrong).toHaveCount(0)
      expect(await data(box)).toBe(start)
    }
    expect(problems).toEqual([])
  })

  test("ô chọn không nằm trong Field, trang giữ giá trị: nhập lại xong form vẫn gửi đúng thứ đang hiện", async ({
    page,
  }) => {
    const { problems, box } = await openCase(page, "bare")
    await box.getByRole("checkbox", { name: "Remind" }).click()
    await box.getByRole("switch", { name: "Quiet" }).click()
    await box.getByRole("radio", { name: "Week" }).click()
    await box.getByRole("checkbox", { name: "Screen" }).click()
    await box.getByRole("checkbox", { name: "Tea" }).click()
    const chosen = JSON.stringify([
      ["remind", "on"],
      ["plan", "week"],
      ["extras", "tea"],
    ])
    await expect.poll(() => data(box)).toBe(chosen)
    const look = await seen(box)
    await button(box, "Reset").click()
    expect(await data(box)).toBe(chosen)
    await box.evaluate((form: HTMLFormElement) => form.reset())
    expect(await data(box)).toBe(chosen)
    expect(await seen(box)).toBe(look)
    expect(problems).toEqual([])
  })

  test("Select không tên, ngoài Field: ô ẩn giữ type hidden, trình quản lý mật khẩu không điền vào", async ({
    page,
  }) => {
    const { box } = await openCase(page, "alone")
    await expect(box.locator("input")).toHaveCount(1)
    await expect(box.locator("input")).toHaveAttribute("type", "hidden")
  })
})

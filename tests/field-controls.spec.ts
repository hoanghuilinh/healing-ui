import { expect, test, type Locator, type Page } from "@playwright/test"

import { findUnreadable, TYPED } from "./form-values"
import { ready } from "./hydrated"
import { idProblems } from "./ids"
import { settled } from "./settled"

// Mọi loại ô nhập đặt trong Field. Trang /review/field-controls có mỗi loại một form gồm một Field tên "value", nhãn "Label of
// <loại>", gợi ý "Hint of <loại>". Ô nào cũng phải mang nhãn và gợi ý đó, bấm nhãn thì tới đúng ô mà không đổi giá trị, form nhận
// đúng giá trị đang hiện, Field khoá thì khoá hết, Field lỗi thì đọc được câu lỗi.

let errors: string[] = []
test.beforeEach(({ page }) => {
  errors = []
  page.on("pageerror", (error) => errors.push(String(error)))
})
test.afterEach(() => expect(errors, "lỗi trang báo ra").toEqual([]))

type Part = [role: Parameters<Page["getByRole"]>[0], name: string]

type Case = {
  /** Phần mang nhãn của Field. Bỏ trống: ô chữ có tên đúng bằng nhãn. */
  owner?: Part
  /** Phần đọc gợi ý và câu lỗi của Field. Bỏ trống: chính owner. */
  hint?: Part
  /** Phần có tên riêng, không được mang nhãn của Field. */
  own?: Part[]
  /** Nơi focus tới khi bấm nhãn. Bỏ trống: chính owner. */
  focus?: Part
  /** Giá trị form nhận được. undefined: ô không gửi gì (tệp do trang tự tải lên, bánh xe đặt name ở từng cột). */
  sent: unknown
  /** Giá trị của Field lồng bên trong. */
  also?: Record<string, unknown>
}

const label = (name: string) => `Label of ${name}`
const day = "Thursday, October 8, 2026, selected"
const solid = '{"type":"solid","color":"#2970FF"}'

const CASES: Record<string, Case> = {
  input: { sent: "A" },
  "input-select-start": { own: [["combobox", "Currency"]], sent: "120" },
  "input-select-end": { own: [["combobox", "Currency"]], sent: "120" },
  "input-group": { sent: "a.vn" },
  textarea: { sent: "A" },
  "password-input": { own: [["button", "Show password"]], sent: "abcd" },
  "number-input": { own: [["button", "Increase"]], sent: 3 },
  "inline-field": { owner: ["textbox", "Name"], sent: "Button" },
  "inline-field-number": { owner: ["textbox", "Width"], sent: 120 },
  "inline-field-color": { owner: ["button", "Fill #2563EB"], sent: "#2563EB" },
  "input-otp": {
    owner: ["group", label("input-otp")],
    own: [["textbox", "Character 2 of 4"]],
    focus: ["textbox", label("input-otp")],
    sent: "",
  },
  "search-bar": { owner: ["searchbox", label("search-bar")], sent: "a" },
  "tag-input": { own: [["button", "Remove one"]], sent: "one,two" },
  "tag-input-select": { own: [["combobox", "Currency"]], sent: "one" },
  "color-input": { own: [["button", "Open color picker"]], sent: "#2563EB" },
  "color-picker": {
    owner: ["group", label("color-picker")],
    own: [["textbox", "Hex color"]],
    focus: ["slider", "Color"],
    sent: "#2563EB",
  },
  "color-picker-swatches": {
    owner: ["group", label("color-picker-swatches")],
    own: [["radiogroup", "Saved"]],
    focus: ["radio", "Blue #2563EB"],
    sent: "#2563EB",
  },
  "gradient-picker": {
    owner: ["group", label("gradient-picker")],
    own: [["combobox", "Gradient type"]],
    focus: ["slider", "Angle"],
    sent: JSON.stringify({
      type: "linear",
      angle: 135,
      center: { x: 50, y: 50 },
      stops: [
        { color: "#7F56D9", position: 0 },
        { color: "#432E73", position: 100 },
      ],
    }),
  },
  "image-fill-picker": {
    owner: ["group", label("image-fill-picker")],
    own: [["combobox", "Image size"]],
    focus: ["button", "Click to upload"],
    sent: "",
  },
  "fill-picker": {
    owner: ["group", label("fill-picker")],
    focus: ["tab", "Solid"],
    sent: solid,
  },
  "fill-picker-popover": {
    owner: ["button", `${label("fill-picker-popover")} Fill, #2970FF`],
    sent: solid,
  },
  "color-picker-popover-select": {
    owner: ["button", `${label("color-picker-popover-select")} #2563EB`],
    sent: "#2563EB",
  },
  "color-picker-popover": {
    owner: ["button", `${label("color-picker-popover")} #2563EB`],
    sent: "#2563EB",
  },
  "native-select": { owner: ["combobox", label("native-select")], sent: "a" },
  select: { owner: ["combobox", label("select")], sent: "apple" },
  combobox: { owner: ["combobox", label("combobox")], sent: "Hue" },
  "combobox-chips": {
    owner: ["combobox", label("combobox-chips")],
    own: [["button", "Remove Hue"]],
    sent: ["Hue"],
  },
  "date-input": { sent: "2026-10-08" },
  "date-input-time": { own: [["textbox", "Time"]], sent: "2026-10-08T09:30" },
  "date-input-range": {
    owner: ["group", label("date-input-range")],
    hint: ["textbox", "Start date"],
    own: [["textbox", "End date"]],
    focus: ["textbox", "Start date"],
    sent: "2026-10-08/2026-10-12",
  },
  "date-picker": {
    owner: ["button", `${label("date-picker")} Oct 8, 2026`],
    sent: "2026-10-08",
  },
  "date-picker-range": {
    owner: [
      "button",
      `${label("date-picker-range")} Oct 8, 2026 – Oct 12, 2026`,
    ],
    sent: "2026-10-08/2026-10-12",
  },
  "date-picker-modal": {
    owner: ["button", `${label("date-picker-modal")} Oct 8, 2026 9:30 AM`],
    sent: "2026-10-08T09:30",
  },
  "date-picker-sheet": {
    owner: ["button", `${label("date-picker-sheet")} Oct 8, 2026 9:30 AM`],
    sent: "2026-10-08T09:30",
  },
  "time-picker": { owner: ["combobox", label("time-picker")], sent: "09:30" },
  slider: { owner: ["slider", label("slider")], sent: 40 },
  "slider-field": {
    owner: ["group", label("slider-field")],
    focus: ["slider", "Radius"],
    sent: 8,
  },
  "slider-range": {
    owner: ["group", label("slider-range")],
    own: [["slider", "Highest"]],
    focus: ["slider", "Lowest"],
    sent: [20, 60],
  },
  "rating-input": {
    owner: ["radiogroup", label("rating-input")],
    own: [["radio", "1 star"]],
    focus: ["radio", "4 stars"],
    sent: "4",
  },
  "rating-scale": {
    owner: ["radiogroup", label("rating-scale")],
    own: [["radio", "1"]],
    focus: ["radio", "4"],
    sent: "4",
  },
  "segmented-control": {
    owner: ["radiogroup", label("segmented-control")],
    own: [["radio", "Day"]],
    focus: ["radio", "Week"],
    sent: "week",
  },
  "color-swatch-group": {
    owner: ["radiogroup", label("color-swatch-group")],
    own: [["radio", "Blue"]],
    focus: ["radio", "Red"],
    sent: "red",
  },
  "time-slot-group": {
    owner: ["radiogroup", label("time-slot-group")],
    own: [["radio", "9:00 AM"]],
    focus: ["radio", "9:30 AM"],
    sent: "09:30",
  },
  "time-slot-picker": {
    owner: ["group", label("time-slot-picker")],
    own: [["radiogroup", "Morning"]],
    focus: ["radio", "9:30 AM"],
    sent: "2026-10-09T09:30",
  },
  calendar: {
    owner: ["group", label("calendar")],
    own: [["combobox", "Month: October"]],
    focus: ["button", day],
    sent: "2026-10-08",
  },
  "calendar-multiple": {
    owner: ["group", label("calendar-multiple")],
    focus: ["button", day],
    sent: "2026-10-08,2026-10-12",
  },
  "calendar-range": {
    owner: ["group", label("calendar-range")],
    focus: ["button", day],
    sent: "2026-10-08/2026-10-12",
  },
  "wheel-picker": {
    owner: ["group", label("wheel-picker")],
    own: [["spinbutton", "Minute"]],
    focus: ["spinbutton", "Hour"],
    sent: undefined,
  },
  "radio-group": {
    owner: ["radiogroup", label("radio-group")],
    own: [["radio", "Plan A"]],
    focus: ["radio", "Plan B"],
    sent: "b",
  },
  "checkbox-group": {
    owner: ["group", label("checkbox-group")],
    own: [["checkbox", "Option B"]],
    focus: ["checkbox", "Option A"],
    sent: ["b"],
  },
  "toggle-group": {
    owner: ["group", label("toggle-group")],
    own: [["button", "Center"]],
    focus: ["button", "Left"],
    sent: "center",
  },
  "chip-group": {
    owner: ["group", label("chip-group")],
    own: [["button", "Tips"]],
    focus: ["button", "News"],
    sent: "news,tips",
  },
  "radio-group-ids": {
    owner: ["radiogroup", label("radio-group-ids")],
    own: [["radio", "Plan A"]],
    focus: ["radio", "Plan B"],
    sent: "b",
  },
  "radio-group-other": {
    owner: ["radiogroup", label("radio-group-other")],
    own: [["textbox", "Other plan"]],
    focus: ["radio", "Other"],
    sent: "other",
    also: { note: "Plan C" },
  },
  // Ô nhập, công tắc đặt ngay trong nhóm lựa chọn: không gửi giá trị thay cả nhóm.
  "radio-group-mixed": {
    owner: ["radiogroup", label("radio-group-mixed")],
    own: [
      ["textbox", "End date"],
      ["textbox", "Times"],
      ["switch", "Notify me"],
    ],
    focus: ["radio", "On"],
    sent: "on",
  },
  checkbox: { owner: ["checkbox", label("checkbox")], sent: false },
  switch: { owner: ["switch", label("switch")], sent: false },
  "file-upload": {
    owner: [
      "button",
      `${label("file-upload")} Click to upload or drag and drop PDF, up to 5 MB`,
    ],
    sent: undefined,
  },
  "image-upload": {
    owner: ["button", `${label("image-upload")} Upload`],
    sent: undefined,
  },
  "rich-text-editor": { own: [["button", "Bold"]], sent: "" },
}

/** Đứng riêng thì khác trong Field: Image upload là một nhóm, kiểu select của Color picker popover có nhãn riêng. */
const ALONE: Record<string, Part> = {
  "image-upload": ["group", label("image-upload")],
  "color-picker-popover-select": [
    "button",
    `${label("color-picker-popover-select")} Color #2563EB`,
  ],
}

/** Ô bắt buộc còn trống ở /review/field-controls/required: bấm gửi thì focus tới phần người dùng điền được. */
const REQUIRED: Record<string, Part> = {
  input: ["textbox", label("input")],
  "input-group": ["textbox", label("input-group")],
  textarea: ["textbox", label("textarea")],
  "number-input": ["textbox", label("number-input")],
  "inline-field": ["textbox", "Name"],
  "input-otp": ["textbox", label("input-otp")],
  "search-bar": ["searchbox", label("search-bar")],
  "tag-input": ["textbox", label("tag-input")],
  "native-select": ["combobox", label("native-select")],
  select: ["combobox", label("select")],
  combobox: ["combobox", label("combobox")],
  "date-input": ["textbox", label("date-input")],
  "date-input-time": ["textbox", label("date-input-time")],
  "date-input-range": ["textbox", "Start date"],
  "date-picker": ["button", `${label("date-picker")} Select date`],
  "date-picker-range": ["button", `${label("date-picker-range")} Select dates`],
  "time-picker": ["combobox", label("time-picker")],
  "rating-input": ["radio", "1 star"],
  "segmented-control": ["radio", "Day"],
  "color-swatch-group": ["radio", "Blue"],
  "time-slot-group": ["radio", "9:00 AM"],
  "time-slot-picker": ["radio", "9:30 AM"],
  calendar: ["button", "Thursday, October 8, 2026"],
  "calendar-range": ["button", "Thursday, October 8, 2026"],
  "radio-group": ["radio", "Plan A"],
  "toggle-group": ["button", "Left"],
  "chip-group": ["button", "News"],
  checkbox: ["checkbox", label("checkbox")],
  switch: ["switch", label("switch")],
  "image-fill-picker": ["button", "Click to upload"],
  "rich-text-editor": ["textbox", label("rich-text-editor")],
}

const entries = Object.entries(CASES)
const form = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const part = (box: Locator, [role, name]: Part) =>
  box.getByRole(role, { name, exact: true })
const ownerOf = (name: string): Part =>
  CASES[name].owner ?? ["textbox", label(name)]

/** Mở trang, chờ mọi nhãn đã nối xong, và chắc rằng trang có đúng các loại trong bảng. */
async function open(page: Page, path: string, names: string[]) {
  await page.goto(path)
  await ready(page)
  await expect.poll(() => idProblems(page)).toEqual([])
  const found = await page
    .locator("[data-case]")
    .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.case))
  expect(found).toEqual(names)
}
const openAll = (page: Page) =>
  open(page, "/review/field-controls", Object.keys(CASES))

/** Gửi mọi form rồi đọc lại giá trị từng form nhận được. */
async function sent(page: Page) {
  await page
    .locator("[data-case]")
    .evaluateAll((all) =>
      all.forEach((el) => (el as HTMLFormElement).requestSubmit())
    )
  const results = page.locator("[data-case] output[data-result]")
  await expect(results.filter({ hasText: /./ })).toHaveCount(entries.length)
  const values = await results.allTextContents()
  return Object.fromEntries(
    entries.map(([name], i) => [name, JSON.parse(values[i])])
  )
}
const expected = (toggled = false) =>
  Object.fromEntries(
    entries.map(([name, { sent: value, also }]) => [
      name,
      value === undefined
        ? {}
        : { value: value === false ? toggled : value, ...also },
    ])
  )

test("mọi ô trong Field: mang nhãn và gợi ý của Field, phần bên trong giữ tên riêng", async ({
  page,
}) => {
  await openAll(page)
  for (const [name, { hint, own = [] }] of entries) {
    const box = form(page, name)
    const owner = part(box, ownerOf(name))
    await expect.soft(owner, `${name}: nhãn`).toHaveCount(1)
    await expect
      .soft(hint ? part(box, hint) : owner, `${name}: gợi ý`)
      .toHaveAccessibleDescription(`Hint of ${name}`)
    for (const inner of own)
      await expect.soft(part(box, inner), `${name}: ${inner[1]}`).toHaveCount(1)
  }
})

test("bấm nhãn của Field: focus tới đúng phần, không mở gì, không đổi giá trị; form nhận đúng giá trị", async ({
  page,
}) => {
  test.slow()
  await openAll(page)
  expect(await sent(page)).toEqual(expected())
  for (const [name, { focus }] of entries) {
    const box = form(page, name)
    await box.getByText(label(name), { exact: true }).first().click()
    await expect
      .soft(part(box, focus ?? ownerOf(name)), `${name}: bấm nhãn`)
      .toBeFocused()
  }
  await expect(
    page.getByRole("dialog").or(page.getByRole("listbox"))
  ).toHaveCount(0)
  // Checkbox và Switch: bấm nhãn là bấm ô, như thẻ label của trình duyệt.
  expect(await sent(page)).toEqual(expected(true))
})

test("mở rồi đóng phần nổi của ô trong Field: giá trị giữ nguyên", async ({
  page,
}) => {
  test.slow()
  await openAll(page)
  const triggers = page.locator(
    "[data-case] :is([aria-haspopup], [role=combobox]):enabled:visible"
  )
  await expect(triggers).toHaveCount(26)
  for (const trigger of await triggers.all()) {
    await trigger.click()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await page.keyboard.press("Escape")
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  }
  expect(await sent(page)).toEqual(expected())
})

test("ô đứng riêng, không có Field: tên và gợi ý đặt lên component tới đúng phần người dùng chạm vào", async ({
  page,
}) => {
  await page.goto("/review/field-controls/named")
  await ready(page)
  await expect.poll(() => idProblems(page)).toEqual([])
  const names = await page
    .locator("[data-case]")
    .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.case!))
  expect(names).toHaveLength(48)
  const labels = page.locator("[data-case] > label[for]")
  await expect(labels).toHaveCount(22)
  for (const name of names) {
    const box = form(page, name)
    const [role, text] = ALONE[name] ?? ownerOf(name)
    if (await labels.getByText(label(name), { exact: true }).count())
      await expect
        .soft(part(box, [role, text]), `${name}: Label trỏ tới id`)
        .toHaveCount(1)
    // Color picker popover và Fill picker popover đặt tên bằng prop label.
    if (name.includes("popover")) continue
    const owner = part(box, [role, text.replace("Label of", "Name of")])
    await expect.soft(owner, `${name}: aria-label`).toHaveCount(1)
    const { hint } = CASES[name]
    await expect
      .soft(hint ? part(box, hint).first() : owner, `${name}: gợi ý`)
      .toHaveAccessibleDescription("Own hint")
  }
})

for (const lock of ["Khoá mọi Field", "Khoá FieldSet"])
  test(`${lock}: không còn phần nào dùng được, form không nhận gì, giá trị vẫn đọc được`, async ({
    page,
  }) => {
    await openAll(page)
    await page.getByRole("button", { name: lock }).click()
    // Điểm dừng của Tab còn lại, và phần bị khoá nằm trong khung đã mờ mà mờ thêm lần nữa.
    const left = () =>
      page.locator("[data-case] [data-slot=field] *").evaluateAll((all) =>
        all.flatMap((el) => {
          if (!el.checkVisibility({ visibilityProperty: true })) return []
          const name = `${el.closest<HTMLElement>("[data-case]")!.dataset.case}: ${el.tagName} ${el.getAttribute("role") ?? ""} ${el.getAttribute("aria-label") ?? el.textContent.slice(0, 20)}`
          const locked = el.matches(":disabled") || el.closest("[inert]")
          const stop = (el as HTMLElement).tabIndex >= 0 && !locked
          let shown = 1
          if (el.matches(":disabled, [data-disabled], [aria-disabled=true]"))
            for (let p: Element | null = el; p; p = p.parentElement) {
              const opacity = Number(getComputedStyle(p).opacity)
              if (opacity) shown *= opacity
            }
          return [
            ...(stop ? [`${name}: còn dừng Tab`] : []),
            ...(shown < 0.45 ? [`${name}: mờ hai lần`] : []),
          ]
        })
      )
    await expect.poll(left).toEqual([])
    expect(await sent(page)).toEqual(
      Object.fromEntries(entries.map(([name]) => [name, {}]))
    )

    for (const [name, text] of [
      ["color-picker", "#2563EB"],
      ["color-picker-swatches", "#2563EB"],
      ["gradient-picker", "#7F56D9 0%"],
      ["fill-picker", "#2970FF"],
    ])
      await expect
        .soft(part(form(page, name), ownerOf(name)), `${name}: giá trị`)
        .toContainText(text)

    // Bấm vào số của Slider field không mở ô gõ, rê chuột trên sao không tô thử.
    const field = form(page, "slider-field")
    await field.locator("[data-slot=slider-field-value]").click({ force: true })
    await expect(field.getByRole("textbox")).toHaveCount(0)
    const stars = form(page, "rating-input").locator("[role=radio] svg")
    const drawn = () =>
      stars.evaluateAll((all) =>
        all.map((star) => getComputedStyle(star).color)
      )
    const before = await drawn()
    expect(new Set(before).size).toBe(2)
    await stars.first().hover({ force: true })
    await page.waitForTimeout(200)
    expect(await drawn()).toEqual(before)
  })

test("Field báo lỗi: ô nào cũng đọc được câu lỗi", async ({ page }) => {
  await openAll(page)
  await page.getByRole("button", { name: "Báo lỗi mọi Field" }).click()
  for (const [name, { hint }] of entries)
    await expect
      .soft(part(form(page, name), hint ?? ownerOf(name)), name)
      .toHaveAccessibleDescription(`Error of ${name}`)
})

test("chữ gõ vào không đọc được: form không gửi, ô nêu câu lỗi và giữ con trỏ; gõ đúng thì gửi được", async ({
  page,
}) => {
  for (const send of ["Enter", "Send"]) {
    await openAll(page)
    for (const [name, [wrong, error, right, value]] of Object.entries(TYPED)) {
      const box = form(page, name)
      const input = part(box, ownerOf(name))
      const write = async (text: string) => {
        await input.focus()
        await page.keyboard.press("ControlOrMeta+a")
        await page.keyboard.type(text)
        if (send === "Enter") await page.keyboard.press("Enter")
        else await box.getByRole("button", { name: "Send" }).click()
      }
      await write(wrong)
      await expect(box.locator("[data-slot=field-error]")).toHaveText(error)
      await expect(input).toHaveAccessibleDescription(error)
      await expect(input).toHaveAttribute("aria-invalid", "true")
      await expect(input).toBeFocused()
      await expect(box.locator("[data-result]")).toBeEmpty()

      await write(right)
      await expect(box.locator("[data-result]")).toHaveText(
        JSON.stringify({ value })
      )
      await expect(box.locator("[data-slot=field-error]")).toHaveCount(0)
      await expect(input).not.toHaveAttribute("aria-invalid", "true")
    }
  }
})

test("chữ gõ vào không đọc được: rời ô là thấy ngay câu lỗi, chưa cần gửi; sửa chữ thì câu lỗi mất, gợi ý trở lại", async ({
  page,
}) => {
  await openAll(page)
  for (const [name, [wrong, error]] of Object.entries(TYPED)) {
    const box = form(page, name)
    const input = part(box, ownerOf(name))
    const field = box.locator("[data-slot=field]").first()
    const hint = box.locator("[data-slot=field-description]")
    await input.focus()
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.type(wrong)
    await expect(field, `${name}: đang gõ`).not.toHaveAttribute("data-invalid")
    await box.getByRole("button", { name: "Send" }).focus()
    await expect(box.locator("[data-slot=field-error]")).toHaveText(error)
    await expect(hint, name).toHaveCount(0)
    await expect(field, name).toHaveAttribute("data-invalid", "")
    await expect(input).toHaveAccessibleDescription(error)
    await expect(box.locator("[data-result]"), name).toBeEmpty()

    await input.focus()
    await page.keyboard.press("Backspace")
    await expect(box.locator("[data-slot=field-error]"), name).toHaveCount(0)
    await expect(hint, name).toHaveCount(1)
    await expect(field, name).not.toHaveAttribute("data-invalid")
  }
})

test("khoảng ngày bắt buộc mới có ngày đầu: form báo thiếu ngày cuối; đủ hai ngày thì gửi được", async ({
  page,
}) => {
  await open(page, "/review/field-controls/required", Object.keys(REQUIRED))
  const calendar = form(page, "calendar-range")
  const picker = form(page, "date-picker-range")
  const day = (box: Page | Locator, name: string) =>
    box.getByRole("button", { name, exact: true })
  const [from, to] = ["Friday, October 9, 2026", "Monday, October 12, 2026"]
  const pick = async (days: string[]) => {
    await picker.locator("[data-slot=date-picker-trigger]").click()
    const dialog = page.getByRole("dialog", { name: "Choose dates" })
    await settled(dialog)
    for (const name of days) await day(dialog, name).click()
    await dialog.getByRole("button", { name: "Apply" }).click()
  }
  await day(calendar, from).click()
  await pick([from])
  for (const box of [calendar, picker]) {
    // Còn đang chọn dở: ô đã mang câu lỗi mà chưa đỏ, nên ReadableForm (docs Forms) để thư viện form xét, không chặn lặng lẽ.
    const problems = await box
      .locator("input")
      .evaluateAll((all) =>
        all.map((input) => (input as HTMLInputElement).validationMessage)
      )
    expect(problems).toContain("Select end date")
    expect(await findUnreadable(box)).toBe(false)
    await box.getByRole("button", { name: "Send" }).click()
    await expect(box.locator("[data-slot=field-error]")).toHaveText(
      "Select end date"
    )
    await expect(box.locator("[data-result]")).toBeEmpty()
  }
  await day(calendar, to).click()
  await pick([to])
  for (const box of [calendar, picker]) {
    await box.getByRole("button", { name: "Send" }).click()
    await expect(box.locator("[data-result]")).toHaveText(
      '{"value":"2026-10-09/2026-10-12"}'
    )
    await expect(box.locator("[data-slot=field-error]")).toHaveCount(0)
  }
})

test("ô bắt buộc còn trống: form không gửi, focus tới phần điền được, câu lỗi của trình duyệt đọc được", async ({
  page,
}) => {
  test.slow()
  await open(page, "/review/field-controls/required", Object.keys(REQUIRED))
  for (const [name, focus] of Object.entries(REQUIRED)) {
    const box = form(page, name)
    await box.getByRole("button", { name: "Send" }).click()
    await expect.soft(part(box, focus), `${name}: focus`).toBeFocused()
    const error = box.locator("[data-slot=field-error]")
    await expect.soft(error, `${name}: câu lỗi`).not.toBeEmpty()
    await expect
      .soft(
        box.locator(`[aria-describedby~="${await error.getAttribute("id")}"]`),
        `${name}: đọc câu lỗi`
      )
      .not.toHaveCount(0)
    await expect.soft(box.locator("[data-result]"), name).toBeEmpty()
  }
})

import { expect, test, type Locator, type Page } from "@playwright/test"

import { fillIn } from "./fill-in"
import { findUnreadable, shown, TYPED } from "./form-values"
import { ready } from "./hydrated"
import { safariEngine } from "./safari-engine"
import { settled } from "./settled"

// Mọi loại ô nối với một thư viện form (React Hook Form, TanStack Form). Trang /review/form-library có mỗi loại một form do một thư
// viện thu nhỏ giữ giá trị: ô còn trống là lỗi. Gửi thì thư viện gọi focus() trên ref của ô (nút Send), hoặc tìm [aria-invalid=true]
// đầu tiên (nút Find): cả hai phải đưa người dùng vào đúng chỗ điền được, nghe được câu lỗi. Ô chỉ báo rời đi (onBlur) một lần, khi
// focus đã rời cả ô: sớm hơn thì form báo lỗi trong lúc người dùng còn đang điền.

/** onBlur là của chính ô chữ: sang nút hiện mật khẩu, nút xoá nằm trong khung thì ô chữ đã mất focus. */
const OWN_TEXT_BOX = ["password-input", "search-bar"]

const form = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const left = (box: Locator) => box.locator("[data-left]")
const send = (box: Locator) => box.getByRole("button", { name: "Send" })

/** Mở trang, trả về tên mọi loại ô. Lỗi JavaScript nào của trang cũng làm hỏng bài thử. */
async function open(page: Page) {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(String(error)))
  await page.goto("/review/form-library")
  await ready(page)
  const names = await page
    .locator("[data-case]")
    .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.case!))
  expect(names.length).toBeGreaterThan(50)
  return { names, errors }
}

/** Phần nổi đang mở (danh sách, lịch, bảng màu): mỗi lúc chỉ một ô mở, phần nổi đã đóng của ô khác có thể còn trong trang. */
const popup = (page: Page) =>
  page
    .locator("[data-base-ui-portal]")
    .locator("[role=dialog], [role=listbox], [role=menu]")
    .filter({ visible: true })
    .first()

/** Ô gõ chữ trong phần nổi đang mở. */
const popupText = (page: Page) =>
  popup(page)
    .locator("input:not([type=range], [aria-hidden=true]), textarea")
    .filter({ visible: true })
    .first()

/** Vào điểm dừng đầu tiên của ô bằng phím Tab. */
async function enter(page: Page, box: Locator) {
  await box.getByLabel("Before").focus()
  await page.keyboard.press("Tab")
}

/** Bấm Tab tới khi ra tới nút Send; trả về những gì ô đã báo ở từng điểm dừng còn lại bên trong. */
async function leave(page: Page, box: Locator) {
  const inside = [await left(box).innerText()]
  for (let stops = 0; stops < 24; stops++) {
    await page.keyboard.press("Tab")
    if (await send(box).evaluate((el) => el === document.activeElement))
      return inside
    inside.push(await left(box).innerText())
  }
  throw new Error(`đi mãi không ra khỏi ô: ${inside.length} điểm dừng`)
}

/** Focus đang ở đâu so với trường của form này, và người dùng có nghe được câu lỗi không. */
const landed = (box: Locator) =>
  box.evaluate((el) => {
    const field = el.querySelector("[data-slot=field]")!
    const at = document.activeElement
    if (!at || !field.contains(at)) return "ngoài ô"
    if (at.closest("[aria-hidden=true], [inert]")) return "ở phần ẩn"
    const { width, height } = at.getBoundingClientRect()
    if (!width || !height) return "ở phần không nhìn thấy"
    // Câu lỗi là mô tả của phần đang focus, hoặc của nhóm chứa nó (vào nhóm thì trình đọc đọc cả tên và mô tả của nhóm).
    const heard: (string | undefined)[] = []
    for (let part = at; part !== field; part = part.parentElement!)
      for (const id of (part.getAttribute("aria-describedby") ?? "").split(" "))
        heard.push(document.getElementById(id)?.textContent)
    return heard.includes("Required here") ? "đúng chỗ" : "không nghe câu lỗi"
  })

test("đi Tab qua từng loại ô: báo rời đi đúng một lần, khi đã ra khỏi cả ô", async ({
  page,
}) => {
  test.slow()
  const { names, errors } = await open(page)
  for (const name of names) {
    const box = form(page, name)
    await enter(page, box)
    const inside = await leave(page, box)
    if (!OWN_TEXT_BOX.includes(name))
      expect.soft(inside.join(""), `${name}: chưa rời mà đã báo`).toBe("")
    await expect
      .soft(left(box), `${name}: báo một lần, sự kiện còn currentTarget`)
      .toHaveText(/^[A-Z]+$/)
    await expect
      .soft(box.locator("[data-slot=field-error]"), `${name}: câu lỗi`)
      .toHaveText("Required here")
  }
  expect(errors).toEqual([])
})

for (const [button, how] of [
  ["Send", "gọi focus() trên ref"],
  ["Find", "tìm [aria-invalid=true]"],
])
  test(`gửi khi còn trống, thư viện ${how}: tới đúng chỗ điền được, nghe được câu lỗi`, async ({
    page,
  }) => {
    test.slow()
    const { names, errors } = await open(page)
    for (const name of names) {
      const box = form(page, name)
      await box.getByRole("button", { name: button }).click()
      await expect
        .soft(async () => {
          expect(await landed(box)).toBe("đúng chỗ")
        }, name)
        .toPass({ timeout: 10_000 })
    }
    expect(errors).toEqual([])
  })

/** Phím mở phần nổi, từ điểm dừng Tab đầu tiên của ô. */
const OPEN: Record<string, string[]> = {
  "inline-field-color": ["Enter"],
  "inline-field-select": ["Enter"],
  select: ["Enter"],
  combobox: ["ArrowDown"],
  "combobox-trigger": ["Enter"],
  "combobox-chips": ["ArrowDown"],
  "date-picker": ["Enter"],
  "date-picker-modal": ["Enter"],
  "date-picker-sheet": ["Enter"],
  "time-picker": ["Alt+ArrowDown"],
  "color-input": ["Enter"],
  "color-picker-popover": ["Enter"],
  "fill-picker-popover": ["Enter"],
  // Nút thứ tư của thanh công cụ: màu chữ.
  "rich-text-editor": ["ArrowRight", "ArrowRight", "ArrowRight", "Enter"],
}

for (const engine of ["", ", trả lời như Safari"])
  test(`mở phần nổi rồi đóng: chưa tính là rời ô, tới khi đi khỏi ô mới báo${engine}`, async ({
    page,
  }) => {
    test.slow()
    // Safari: khung nổi vừa bắt đầu đóng là ô chữ bên trong mất focus, đóng xong focus mới về nút mở.
    if (engine) await safariEngine(page)
    const { errors } = await open(page)
    for (const [name, keys] of Object.entries(OPEN)) {
      const box = form(page, name)
      await enter(page, box)
      for (const key of keys) await page.keyboard.press(key)
      await settled(popup(page))
      if (await popupText(page).count()) await fillIn(popupText(page), "7A5AF8")
      await expect.soft(left(box), `${name}: đang mở`).toBeEmpty()
      await page.keyboard.press("Escape")
      await expect(popup(page), name).toBeHidden()
      await expect.soft(left(box), `${name}: vừa đóng`).toBeEmpty()
      await expect
        .soft(box, `${name}: chữ gõ dở không thành giá trị`)
        .not.toHaveAttribute("data-filled")
      await leave(page, box)
      await expect.soft(left(box), `${name}: đã rời`).toHaveText(/^[A-Z]+$/)
    }
    expect(errors).toEqual([])
  })

// Trên Safari ô chữ mất focus ngay khi phần nổi bắt đầu khép. Người dùng có thể đi luôn sang chỗ khác trước khi khép xong; ở đó bấm
// một nút không đưa focus vào nút, chỉ có cú bấm cho biết họ đã sang chỗ khác. Phần nổi được giữ ở lúc đang khép tới khi đã sang nút
// kia: máy bận thì việc hẹn trong trang tới trễ hơn cả lúc khép xong, focus đã về nút mở, và đó là một tình huống khác.
for (const [act, names] of [
  ["focus", ["combobox-trigger", "color-picker-popover"]],
  ["click", ["inline-field-color", "fill-picker-popover"]],
] as const)
  test(`phần nổi đang khép mà đi ngay sang nút khác (${act}): báo rời ô, đúng một lần`, async ({
    page,
  }) => {
    await safariEngine(page)
    const { errors } = await open(page)
    for (const name of names) {
      const box = form(page, name)
      await enter(page, box)
      for (const key of OPEN[name]) await page.keyboard.press(key)
      await settled(popup(page))
      await popupText(page).focus()
      await send(box).evaluate((button: HTMLElement, act) => {
        const hold = new CSSStyleSheet()
        hold.replaceSync(
          `@keyframes hold-closing { to { --hold-closing: 1 } }
          [data-ending-style] { animation: hold-closing 3600s !important }`
        )
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, hold]
        const go = () =>
          setTimeout(() => {
            button[act]()
            for (const run of document.getAnimations())
              if ((run as CSSAnimation).animationName === "hold-closing")
                run.finish()
          })
        addEventListener("focusout", go, { capture: true, once: true })
      }, act)
      await page.keyboard.press("Escape")
      await expect(left(box), name).toHaveText(/^[A-Z]+$/)
      await expect(popup(page), name).toBeHidden()
      if (act === "focus") await expect(send(box), name).toBeFocused()
      await expect(left(box), name).toHaveText(/^[A-Z]+$/)
    }
    expect(errors).toEqual([])
  })

test("Tab ngay trong danh sách đang mở của Select: ra khỏi ô, báo một lần", async ({
  page,
}) => {
  await open(page)
  const box = form(page, "select")
  await box.getByRole("combobox").press("Enter")
  await settled(popup(page))
  await page.keyboard.press("Tab")
  await expect(send(box)).toBeFocused()
  await expect(left(box)).toHaveText(/^[A-Z]+$/)
})

test("bấm chuột từ phần này sang phần kia trong một ô: chưa tính là rời ô", async ({
  page,
}) => {
  test.slow()
  const { names, errors } = await open(page)
  for (const name of names) {
    if (OWN_TEXT_BOX.includes(name) || name.endsWith("-upload")) continue
    const box = form(page, name)
    // Phần bấm được, trừ nút mở phần nổi (thử riêng ở trên) và tay kéo của thanh trượt (rộng 1 px, nằm dưới vùng kéo).
    const parts = box
      .locator("[data-slot=field]")
      .locator(
        "button:enabled, input:enabled:not([type=file], [type=range]), [role=radio], [data-slot=slider-field-value]"
      )
      .and(page.locator(":not([aria-haspopup], [aria-hidden=true])"))
      .filter({ visible: true })
    await enter(page, box)
    // Đếm lại sau mỗi lần bấm: đổi tab trong Fill picker thì các phần bên trong cũng đổi.
    for (let at = 0; at < Math.min(await parts.count(), 6); at++)
      await parts.nth(at).click()
    await expect.soft(left(box), name).toBeEmpty()
  }
  expect(errors).toEqual([])
})

test("khoá cả form: phím Tab bỏ qua mọi loại ô, bấm chuột không đổi được giá trị", async ({
  page,
}) => {
  test.slow()
  const { names, errors } = await open(page)
  await page.getByRole("checkbox", { name: "Lock", exact: true }).check()
  for (const name of names) {
    const box = form(page, name)
    const parts = box
      .locator("[data-slot=field]")
      .locator("button, input:not([type=file]), textarea, select, [role=radio]")
      .filter({ visible: true })
    for (let at = 0; at < Math.min(await parts.count(), 3); at++)
      // force: phần đã khoá thì Playwright không chịu bấm; ở đây cần đúng một cú nhấn chuột tại chỗ đó.
      await parts.nth(at).click({ force: true })
    await expect.soft(popup(page), `${name}: không mở gì`).toHaveCount(0)
    await enter(page, box)
    await expect.soft(send(box), `${name}: Tab đi qua`).toBeFocused()
    await expect
      .soft(box, `${name}: giá trị đứng yên`)
      .not.toHaveAttribute("data-filled")
    await expect.soft(left(box), `${name}: không báo gì`).toBeEmpty()
  }
  expect(errors).toEqual([])
})

type Fill = (page: Page, box: Locator) => Promise<void>

const press =
  (...keys: string[]): Fill =>
  async (page) => {
    for (const key of keys) await page.keyboard.press(key)
  }

const type =
  (text: string, ...then: string[]): Fill =>
  async (page, box) => {
    await page.keyboard.type(text)
    await press(...then)(page, box)
  }

/** Mở phần nổi, làm tiếp bên trong, xong thì phần nổi đã đóng. */
const inPopup =
  (key: string, fill: Fill): Fill =>
  async (page, box) => {
    await page.keyboard.press(key)
    await settled(popup(page))
    await fill(page, box)
    await expect(popup(page)).toBeHidden()
  }

const chooseDay = (...toDay: string[]) =>
  inPopup("Enter", async (page, box) => {
    await press(...toDay, "Enter")(page, box)
    await popup(page).getByRole("button", { name: "Apply" }).press("Enter")
  })

const upload: Fill = (_, box) =>
  box.locator("input[type=file]").setInputFiles({
    name: "plan.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64"
    ),
  })

/** Điền từng loại ô bằng bàn phím, bắt đầu từ chỗ mà nút Send đưa focus tới. Không có ở đây là ô chữ. */
const FILL: Record<string, Fill> = {
  "native-select": type("A"),
  "input-otp": type("1234"),
  "inline-field-color": inPopup("Enter", press("ArrowRight", "Escape")),
  "inline-field-select": inPopup("Enter", press("ArrowDown", "Enter")),
  select: inPopup("Enter", press("ArrowDown", "Enter")),
  combobox: inPopup("ArrowDown", type("Hue", "ArrowDown", "Enter")),
  "combobox-trigger": inPopup("Enter", type("Hue", "ArrowDown", "Enter")),
  "combobox-chips": inPopup(
    "ArrowDown",
    type("Hue", "ArrowDown", "Enter", "Escape")
  ),
  checkbox: press("Space"),
  switch: press("Space"),
  "checkbox-group": press("Tab", "Space"),
  "radio-group": press("ArrowDown"),
  "choice-card": press("ArrowDown"),
  "segmented-control": press("ArrowRight"),
  "toggle-group": press("ArrowRight", "Space"),
  "chip-group": press("ArrowRight", "Space"),
  "color-swatch-group": press("ArrowRight"),
  "rating-input": press("ArrowRight"),
  "rating-scale": press("ArrowRight"),
  slider: press("ArrowRight"),
  "slider-field": press("ArrowRight"),
  "date-input": type("10082026"),
  "date-input-time": type("10082026", "Tab", ..."1030a", "Enter"),
  "date-picker": chooseDay(),
  "date-picker-modal": chooseDay(),
  // Sheet đưa focus vào khung (mở bằng ngón tay thì không ngày nào được có viền focus): năm lần Tab mới tới ngày.
  "date-picker-sheet": chooseDay("Tab", "Tab", "Tab", "Tab", "Tab"),
  "time-picker": type("1030a", "Enter"),
  calendar: press("ArrowRight", "Enter"),
  "calendar-range": press("Enter", "ArrowRight", "Enter"),
  "time-slot-group": press("ArrowRight"),
  "time-slot-picker": press("ArrowRight"),
  "tag-input": type("news", "Enter"),
  "color-input": press("ControlOrMeta+a", ..."1570ef", "Enter"),
  "color-picker": press("ArrowRight"),
  "color-picker-swatches": press("ArrowRight"),
  "color-picker-popover": inPopup("Enter", press("ArrowRight", "Escape")),
  "gradient-picker": press("ArrowRight"),
  "image-fill-picker": upload,
  "fill-picker": press("Tab", "ArrowRight"),
  "fill-picker-popover": inPopup("Enter", press("Tab", "ArrowRight", "Escape")),
  "wheel-picker": press("ArrowDown"),
  "file-upload": upload,
  "image-upload": upload,
}

test("gửi khi còn trống rồi điền ngay bằng bàn phím: câu lỗi mất, ra khỏi ô mới tính là rời", async ({
  page,
}) => {
  test.slow()
  const { names, errors } = await open(page)
  for (const name of names)
    await test.step(name, async () => {
      const box = form(page, name)
      const error = box.locator("[data-slot=field-error]")
      await send(box).press("Enter")
      await expect(error).toHaveText("Required here")
      await (FILL[name] ?? type("12"))(page, box)
      await expect.soft(error, `${name}: giá trị tới form`).toHaveCount(0)
      await expect.soft(left(box), `${name}: còn đang điền`).toBeEmpty()
      await leave(page, box)
      await expect
        .soft(left(box), `${name}: đã rời`)
        .toHaveText(/^[A-Z]+ đã điền$/)
    })
  expect(errors).toEqual([])
})

test("chữ không đọc được: ô nêu cách gõ đúng thay cho câu của thư viện; hỏi customError thì ra đúng ô đó", async ({
  page,
}) => {
  const { errors } = await open(page)
  for (const [name, [wrong, problem]] of Object.entries(TYPED)) {
    const box = form(page, name)
    const error = box.locator("[data-slot=field-error]")
    await enter(page, box)
    // Điểm dừng đầu của Color input là ô màu, ô chữ đứng sau.
    if (name === "color-input") await page.keyboard.press("Tab")
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.type(wrong)
    await send(box).click()
    await expect(error, name).toHaveText(problem)
    // Thư viện không biết ô có chữ sai: form hỏi trình duyệt trước khi hỏi thư viện.
    await send(box).focus()
    expect(await findUnreadable(box), name).toBe(true)
    // Con trỏ ở ô chữ, không phải ở ô ẩn mang giá trị của Field.
    const input = box
      .locator("[data-slot=field] input:not([aria-hidden=true])")
      .first()
    await expect(input, name).toBeFocused()
    await expect(input, name).toHaveAccessibleDescription(problem)
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.press("Backspace")
    await send(box).focus()
    await expect(error, name).toHaveText("Required here")
    expect(await findUnreadable(box), `${name}: hết chữ sai`).toBe(false)
  }
  expect(errors).toEqual([])
})

/** React coi value undefined của ô gốc là "ô tự giữ chữ" (docs của React: dùng ""), và ô tải tệp không nhận value. */
const NO_UNDEFINED = [
  "input",
  "textarea",
  "input-group",
  "password-input",
  "inline-field",
  "native-select",
  "file-upload",
  "image-upload",
]

test.describe("chạm nút nhập lại của thư viện (value thành undefined) khi còn đang ở trong ô", () => {
  // Ngón tay: trình duyệt phát mousedown (focus rời ô), mouseup, click liền một mạch, nên ô phải báo rời đi trước cú click đó.
  test.use({ hasTouch: true })

  test("ô hiện như lúc chưa điền, không giữ lại lựa chọn cũ, không báo lỗi", async ({
    page,
  }) => {
    test.slow()
    const { names, errors } = await open(page)
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text())
    })
    for (const name of names.filter((name) => !NO_UNDEFINED.includes(name)))
      await test.step(name, async () => {
        const box = form(page, name)
        const unset = box.getByRole("button", { name: "Unset", exact: true })
        await unset.tap()
        const start = await shown(box)
        await send(box).press("Enter")
        await (FILL[name] ?? type("12"))(page, box)
        await expect(box, name).toHaveAttribute("data-filled", "true")
        expect.soft(await shown(box), `${name}: đã đổi`).not.toBe(start)
        await unset.tap()
        await expect(box, name).not.toHaveAttribute("data-filled")
        await expect
          .soft(async () => {
            expect(await shown(box)).toBe(start)
          }, `${name}: như lúc đầu`)
          .toPass({ timeout: 10_000 })
      })
    expect(errors).toEqual([])
  })
})

/** Gõ vào một ô chữ nằm giữa component, thay chữ đang có. */
const typeAt =
  (label: string, text: string): Fill =>
  async (page, box) => {
    await box.getByRole("textbox", { name: label }).first().focus()
    await page.keyboard.press("ControlOrMeta+a")
    await page.keyboard.type(text)
  }

/** Ô chỉ nhận chữ đang gõ khi bấm Enter hoặc khi rời đi: gõ xong đi luôn. */
const HALF_TYPED: Record<string, Fill> = {
  input: type("12"),
  "number-input": type("12"),
  "inline-field-number": type("12"),
  "slider-field": async (page, box) => {
    await box.locator("[data-slot=slider-field-value]").click()
    await page.keyboard.type("12")
  },
  "date-input": type("10082026"),
  "date-input-time": type("10082026", "Tab", ..."1030a"),
  "time-picker": type("1030a"),
  "tag-input": type("news"),
  "color-input": type("1570ef"),
  "color-picker": typeAt("Hex color", "1570ef"),
  "color-picker-swatches": typeAt("Hex color", "1570ef"),
  "gradient-picker": typeAt("Angle in degrees", "45"),
  "fill-picker": typeAt("Hex color", "1570ef"),
}

test("gõ xong đi luôn, không bấm Enter: giá trị tới form trước, ô báo rời đi sau", async ({
  page,
}) => {
  test.slow()
  const { errors } = await open(page)
  for (const [name, fill] of Object.entries(HALF_TYPED))
    await test.step(name, async () => {
      const box = form(page, name)
      await send(box).press("Enter")
      await fill(page, box)
      await leave(page, box)
      await expect
        .soft(left(box), `${name}: đã rời`)
        .toHaveText(/^[A-Z]+ đã điền$/)
      await expect
        .soft(box.locator("[data-slot=field-error]"), name)
        .toHaveCount(0)
    })
  expect(errors).toEqual([])
})

test("errors của FieldError: một câu là một dòng, nhiều câu là danh sách không lặp, không có câu nào thì giữ gợi ý", async ({
  page,
}) => {
  await page.goto("/review/form-library/errors")
  await ready(page)
  const field = (name: string) => page.locator(`[data-case="${name}"]`)
  const input = (name: string) => field(name).getByRole("textbox")
  const error = (name: string) =>
    field(name).locator("[data-slot=field-error]:not([data-ending-style])")

  await expect(error("one")).toHaveText("Too short")
  await expect(error("one").locator("ul")).toHaveCount(0)
  await expect(input("one")).toHaveAccessibleDescription("Too short")

  await expect(error("many").getByRole("listitem")).toHaveText([
    "Too short",
    "No digit",
  ])
  await expect(input("many")).toHaveAccessibleDescription("Too short No digit")
  // Dấu đầu dòng nằm trong phần đệm của danh sách, không tràn sang icon.
  const list = error("many").getByRole("list")
  await expect(list).toHaveCSS("list-style-type", "disc")
  await expect(list).not.toHaveCSS("padding-inline-start", "0px")

  // Field có lỗi mà không ai kèm câu nào: không để lại một dòng chỉ có icon.
  for (const name of ["silent", "nothing", "blank text", "blank parts"]) {
    await expect(error(name)).toHaveCount(0)
    await expect(input(name)).toHaveAttribute("aria-invalid", "true")
    await expect(input(name)).toHaveAccessibleDescription("Hint text")
  }

  for (const name of ["not yet", "no error"]) {
    await expect(error(name)).toHaveCount(0)
    await expect(input(name)).toHaveAccessibleDescription("Hint text")
  }
  await expect(error("on its own")).toHaveText("Too short")
  await expect(error("own text")).toHaveText("Written here")

  // Thư viện chưa báo gì, children là false: câu của trình duyệt vẫn hiện như khi không truyền.
  for (const name of ["browser", "blank, browser"]) {
    await expect(error(name)).toHaveCount(0)
    await input(name).fill("a")
    await input(name).fill("")
    await input(name).blur()
    await expect(error(name)).toHaveText(/\S/)
  }
})

test("câu riêng cho từng loại lỗi: chữ không đọc được chỉ hiện dòng của customError", async ({
  page,
}) => {
  await page.goto("/review/form-library/errors")
  await ready(page)
  const field = page.locator('[data-case="by kind"]')
  const input = field.getByRole("textbox")
  const error = field.locator(
    "[data-slot=field-error]:not([data-ending-style])"
  )
  await input.fill("99")
  await input.blur()
  await expect(error).toHaveText(["Enter a date as MM/DD/YYYY"])
  await expect(input).toHaveAccessibleDescription("Enter a date as MM/DD/YYYY")
  await input.fill("")
  await input.blur()
  await expect(error).toHaveCount(0)
  await expect(input).toHaveAccessibleDescription("Hint text")
  // Gửi rồi thì ô trống là thiếu, còn chữ sai vẫn là chữ sai chứ không phải thiếu.
  await page.getByRole("button", { name: "Send" }).click()
  await expect(error).toHaveText(["Written for empty"])
  await input.fill("99")
  await input.blur()
  await expect(error).toHaveText(["Enter a date as MM/DD/YYYY"])
})

test("mỗi lúc một câu lỗi: câu viết riêng cho luật của trình duyệt đứng trước, rồi mới tới validate, thư viện", async ({
  page,
}) => {
  await page.goto("/review/form-library/errors")
  await ready(page)
  await page.getByRole("button", { name: "Send" }).click()
  const general = {
    "custom line": "Use your work email",
    "plain line": "Use your work email",
    "library line": "From the library",
  }
  for (const [name, message] of Object.entries(general)) {
    const field = page.locator(`[data-case="${name}"]`)
    const input = field.getByRole("textbox")
    const one = async (text: string) => {
      await expect(
        field.locator("[data-slot=field-error]:not([data-ending-style])"),
        name
      ).toHaveText([text])
      await expect(input, name).toHaveAccessibleDescription(text)
      await expect(field.getByText("Hint text"), name).toHaveCount(0)
    }
    await one("Written for empty")
    await input.fill("olivia")
    await one("Written for a wrong email")
    await input.fill("olivia@example.com")
    await one(message)
    await input.fill("")
    await one("Written for empty")
  }
  // Đúng hết thì gợi ý trở lại.
  const custom = page.locator('[data-case="custom line"]')
  await custom.getByRole("textbox").fill("olivia@company.com")
  await expect(custom.locator("[data-slot=field-error]")).toHaveCount(0)
  await expect(custom.getByRole("textbox")).toHaveAccessibleDescription(
    "Hint text"
  )
  // Nơi dùng tự nói lúc hiện thì không ai giấu.
  await expect(
    page.locator('[data-case="always line"] [data-slot=field-error]')
  ).toHaveText(["Written for empty", "Always here"])
})

test("nơi dùng tự đặt tabIndex cho khung của nhóm: focus() dừng ở khung", async ({
  page,
}) => {
  await page.goto("/review/form-library/errors")
  await ready(page)
  await page.getByRole("button", { name: "Focus the frame" }).click()
  await expect(
    page.getByRole("radiogroup", { name: "Own tabIndex" })
  ).toBeFocused()
})

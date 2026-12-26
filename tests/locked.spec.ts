import { expect, test, type Locator, type Page } from "@playwright/test"

import { settled } from "./settled"

/**
 * Trạng thái khoá, đo trên trang /review/locked: mỗi component nhận `disabled` có một bản thường và một bản khoá.
 * hover-states.spec.ts chỉ thấy những trạng thái khoá có trong ví dụ của docs; ở đây là mọi component nhận `disabled`, kể cả
 * nút đang giữ focus lúc bị khoá (aria-disabled, không phải disabled) và mục khoá trong khung nổi.
 */
const CONTROL =
  "button, a, input:not([type=hidden], [type=file], [aria-hidden=true]), textarea, [role=checkbox], [role=switch], [role=radio], [role=slider], [role=spinbutton], [role=option], [role^=menuitem], [contenteditable]"

/** Hơn 150 cặp, mỗi cặp phải trỏ và nhấn thật: máy chậm cần quá 90 giây. */
const LONG = 180_000

async function open(page: Page) {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/review/locked")
  await page.waitForLoadState("networkidle")
  // Đo ngay màu cuối, không phải chờ từng hiệu ứng chuyển màu.
  await page.addStyleTag({
    content:
      "*, *::before, *::after { transition: none !important; animation: none !important }",
  })
}

/**
 * Hình của mọi phần tử trong khung, mỗi dòng một phần tử. ink: chỉ chữ, độ mờ, con trỏ; bỏ những gì trạng thái focus cũng đổi
 * (nền, viền, bóng, phần tử giả, mũi tên hiện ra).
 */
const look = (box: Locator, only: "all" | "ink" = "all") =>
  box.evaluate((root, only) => {
    const pick = (el: Element, pseudo?: string) => {
      const s = getComputedStyle(el, pseudo)
      if (pseudo && (only === "ink" || s.content === "none")) return ""
      const ink = {
        chữ: s.color,
        mờ: s.opacity,
        gạch: s.textDecorationLine,
        "con trỏ": s.cursor,
      }
      const edge = {
        hiện: s.display,
        nền: `${s.backgroundColor} ${s.backgroundImage}`,
        viền: s.borderColor,
        bóng: s.boxShadow,
        outline: s.outline,
      }
      return Object.entries(only === "ink" ? ink : { ...ink, ...edge })
        .map(([key, value]) => `${key} ${value}`)
        .join(" | ")
    }
    return [root, ...root.querySelectorAll("*")].slice(0, 60).map((el) => {
      const name = el.getAttribute("data-slot") ?? el.tagName.toLowerCase()
      return `${name}: ${pick(el)} ${pick(el, "::before")} ${pick(el, "::after")}`
    })
  }, only)

/** Chỗ đầu tiên hai hình khác nhau, viết gọn. */
function change(before: string[], after: string[]) {
  const at = before.findIndex((line, i) => line !== after[i])
  if (at < 0) return undefined
  const [a, b] = [before[at] ?? "", after[at] ?? ""].map((line) =>
    line.split(" | ")
  ) as [string[], string[]]
  const part = a.findIndex((piece, i) => piece !== b[i])
  return `${a[0]?.split(":")[0]}, ${a[part]} → ${b[part]}`
}

/** Màu, độ mờ của một nút, của những gì bên trong và của các khung bọc ngoài nó; không tính con trỏ chuột. */
const dimmed = (control: Locator) =>
  control.evaluate((control) => {
    // Núm của Slider giữ nguyên màu (Figma isDisabled): khoá thể hiện ở rãnh mờ, nên so cả thanh trượt.
    const el = control.closest("[data-slot=slider]") ?? control
    const parts: string[] = []
    for (let p = el.parentElement; p; p = p.parentElement) {
      parts.push(getComputedStyle(p).opacity)
      if (p.matches("[data-free], [data-locked], [role$=dialog]")) break
    }
    for (const part of [el, ...el.querySelectorAll("*")].slice(0, 30)) {
      const s = getComputedStyle(part)
      parts.push(
        s.opacity,
        s.color,
        s.backgroundColor,
        s.backgroundImage,
        s.boxShadow
      )
    }
    return parts.join(" | ")
  })

/**
 * Chữ, icon bị mờ hai lần: khung mờ lồng trong khung mờ, hoặc đã mờ mà còn đổi sang màu khoá. Khung mờ 50% thì chữ bên trong còn
 * một nửa độ đậm, không được nhạt hơn thế.
 */
const dimmedTwice = async (free: Locator, locked: Locator) =>
  locked.evaluate(
    (box, twin) => {
      const pixel = document
        .createElement("canvas")
        .getContext("2d", { willReadFrequently: true })!
      const inks = (root: Element) =>
        [root, ...root.querySelectorAll("*")]
          .filter(
            (el) =>
              el.getBoundingClientRect().width > 4 &&
              (el.matches("svg, input, textarea, select") ||
                [...el.childNodes].some(
                  (node) => node.nodeType === 3 && node.nodeValue?.trim()
                ))
          )
          .map((el) => {
            let opacity = 1
            for (let p: Element | null = el; p; p = p.parentElement) {
              opacity *= Number(getComputedStyle(p).opacity)
              if (p === root) break
            }
            pixel.clearRect(0, 0, 1, 1)
            pixel.fillStyle = getComputedStyle(el).color
            pixel.fillRect(0, 0, 1, 1)
            const [r = 0, g = 0, b = 0] = pixel.getImageData(0, 0, 1, 1).data
            const dark = opacity * (1 - (0.3 * r + 0.59 * g + 0.11 * b) / 255)
            const text = el.textContent?.trim() || el.tagName.toLowerCase()
            return { text, opacity, dark }
          })
      const before = inks(twin as Element)
      return inks(box)
        .filter(({ opacity, dark }, i) => {
          const was = before[i]
          if (!was) return false
          return opacity < was.opacity * 0.45 || dark < was.dark * 0.45
        })
        .map(({ text }) => text)
    },
    await free.elementHandle()
  )

/** Phần bị khoá trong khung: cả component, hoặc chỉ một nút (data-part) khi phần còn lại vẫn dùng được. */
async function lockedPart(box: Locator) {
  const part = await box.getAttribute("data-part")
  if (!part) return box
  await expect(box.locator(part)).toHaveCount(1)
  return box.locator(part)
}

/** Các nút, ô thấy được trong khung. */
async function controlsOf(box: Locator, selector = CONTROL) {
  if (await box.evaluate((el, selector) => el.matches(selector), selector))
    return [box]
  const found: Locator[] = []
  for (const control of await box.locator(selector).all()) {
    const at = await control.boundingBox()
    if (at && at.width > 4 && at.height > 4) found.push(control)
  }
  return found
}

/** Đưa chuột vào giữa nút; trả về hình lúc chưa trỏ, chỗ khác đi khi đã trỏ, và con trỏ có còn là bàn tay không. */
async function point(page: Page, control: Locator, box: Locator) {
  await page.mouse.move(1, 1)
  await control.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  const at = (await control.boundingBox())!
  const rest = await look(box)
  const [x, y] = [at.x + Math.min(at.width / 2, 40), at.y + at.height / 2]
  await page.mouse.move(x, y)
  const hand = await page.evaluate(
    ([x, y]) => {
      const hit = document.elementFromPoint(x!, y!)
      return hit !== null && getComputedStyle(hit).cursor === "pointer"
    },
    [x, y]
  )
  return { rest, over: change(rest, await look(box)), hand }
}

/** Trỏ, nhấn giữ rồi rời đi; trả về những lần khung đổi hình. */
async function poke(page: Page, control: Locator, box: Locator) {
  const { rest, over, hand } = await point(page, control, box)
  await page.mouse.down()
  const down = change(rest, await look(box))
  // Nhả ở ngoài: chỉ đo hình, không bấm.
  await page.mouse.move(1, 1)
  await page.mouse.up()
  const left = change(rest, await look(box))
  return [
    hand && "con trỏ vẫn là bàn tay",
    over && `trỏ: ${over}`,
    down && `nhấn: ${down}`,
    left && `rời đi: ${left}`,
  ].filter(Boolean)
}

const cases = (page: Page) =>
  page
    .locator("[data-locked]")
    .evaluateAll((all) =>
      all.map((el) => (el as HTMLElement).dataset.locked ?? "")
    )

test("Khoá: trông khác bản thường, trỏ hay nhấn vào không đổi gì", async ({
  page,
}) => {
  test.setTimeout(LONG)
  await open(page)
  const wrong: string[] = []
  let measured = 0
  for (const name of await cases(page)) {
    const twin = await lockedPart(page.locator(`[data-free="${name}"]`))
    const box = await lockedPart(page.locator(`[data-locked="${name}"]`))
    const free = await controlsOf(twin)
    const locked = await controlsOf(box)
    // Tree view, Slider field: không có nút nào thấy được, đo cả component.
    if (!locked.length) {
      free.push(twin.locator("> *").first())
      locked.push(box.locator("> *").first())
    }
    expect(locked.length, name).toBe(free.length)
    for (const line of await dimmedTwice(twin, box))
      wrong.push(`${name}, mờ hai lần: ${line}`)
    for (const [i, control] of locked.slice(0, 6).entries()) {
      if ((await dimmed(control)) === (await dimmed(free[i]!)))
        wrong.push(`${name}, nút ${i + 1}: khoá mà trông như chưa khoá`)
      for (const line of await poke(page, control, box))
        wrong.push(`${name}, nút ${i + 1}, ${line}`)
      measured++
    }
  }
  expect(measured).toBeGreaterThan(120)
  expect(wrong).toEqual([])
})

test("Khoá đúng lúc đang đứng ở nút: vẫn trông như nút khoá", async ({
  page,
}) => {
  test.setTimeout(LONG)
  await open(page)
  const wrong: string[] = []
  let held = 0
  for (const name of await cases(page)) {
    const frame = page.locator(`[data-free="${name}"]`)
    const box = await lockedPart(frame)
    const [control] = await controlsOf(box)
    const [twin] = await controlsOf(
      await lockedPart(page.locator(`[data-locked="${name}"]`))
    )
    if (!control || !twin) continue
    await control.evaluate((el) =>
      (el as HTMLElement).focus({ focusVisible: true } as FocusOptions)
    )
    // Còn lại đã đo ở test trên: không giữ focus thì khoá bằng disabled như bản khoá sẵn, nút trong thanh công cụ thì lúc nào cũng
    // khoá bằng aria-disabled.
    if (!(await twin.evaluate((el) => el.matches(":disabled")))) continue
    const holds = () =>
      control.evaluate(
        (el) =>
          el === document.activeElement &&
          el.matches("[aria-disabled=true]:not(:disabled)")
      )
    // Gửi lại tới khi React nhận được.
    await expect
      .poll(
        async () => {
          await frame.evaluate((el) => el.dispatchEvent(new Event("lock")))
          // Bảng chọn màu khoá cả khung bằng inert, không khoá từng nút.
          return control.evaluate((el) =>
            Boolean(
              el.closest(
                ":disabled, [aria-disabled=true], [data-disabled], [inert]"
              )
            )
          )
        },
        { message: name }
      )
      .toBe(true)
    if (!(await holds())) continue
    held++
    const differs = change(await look(twin, "ink"), await look(control, "ink"))
    // Nút đóng trên nền tối: focus thì icon rõ hẳn (Figma), nên icon của nút đang giữ focus sáng hơn.
    if (differs && !(name === "CloseButton · nền tối" && /^svg/.test(differs)))
      wrong.push(`${name}: khác nút khoá, ${differs}`)
    // Không nhấn: nhiều nút khoá không nhận chuột, nhấn vào là bấm ra chỗ trống nên trình duyệt bỏ focus.
    const { over } = await point(page, control, box)
    if (over) wrong.push(`${name}, trỏ: ${over}`)
    expect(await holds(), name).toBe(true)
  }
  expect(held).toBeGreaterThan(40)
  expect(wrong).toEqual([])
})

test("Mục khoá trong menu, danh sách, sheet: trông khác mục thường, trỏ hay nhấn vào không đổi gì", async ({
  page,
}) => {
  test.setTimeout(LONG)
  await open(page)
  const wrong: string[] = []
  const names = await page
    .locator("[data-popup]")
    .evaluateAll((all) =>
      all.map((el) => (el as HTMLElement).dataset.popup ?? "")
    )
  expect(names.length).toBeGreaterThan(5)
  for (const name of names) {
    await page
      .locator(`[data-popup="${name}"]`)
      .locator("button, input")
      .first()
      .click()
    const popup = page
      .locator(
        ":is([role=dialog], [role=alertdialog], [role=menu], [role=listbox], [data-slot=select-content])"
      )
      .filter({ visible: true })
      .last()
    await settled(popup)
    const items = await controlsOf(
      popup,
      "[role^=menuitem], [role=option], [data-slot=popover-close], [data-slot^=alert-dialog-]:is(button)"
    )
    expect(items.length, name).toBeGreaterThan(1)
    // Mỗi mục đứng thành cặp: bản thường rồi bản khoá.
    for (let i = 0; i + 1 < items.length; i += 2) {
      const [free, locked] = [items[i]!, items[i + 1]!]
      const label = `${name}, cặp ${i / 2 + 1}`
      if ((await dimmed(free)) === (await dimmed(locked)))
        wrong.push(`${label}: khoá mà trông như chưa khoá`)
      for (const line of await poke(page, locked, locked))
        wrong.push(`${label}, ${line}`)
    }
    // Đi bằng mũi tên thì mục khoá vẫn sáng lên, không thì người dùng bàn phím không biết mình đang đứng ở đâu. Mục trong
    // sheet là nút thật, khoá thì mũi tên bỏ qua.
    const locked = items[1]!
    const reached = await locked.evaluate(
      (el) =>
        el.matches("[role^=menuitem], [role=option]") &&
        !el.matches(":disabled")
    )
    if (reached) {
      const rest = await look(locked)
      const lit = () =>
        locked.evaluate((el) => el.matches("[data-highlighted]"))
      // Command menu giữ nguyên mục chuột vừa trỏ, nên lúc nào cũng phải nhấn ít nhất một lần.
      let left = items.length + 1
      do await page.keyboard.press("ArrowDown")
      while (!(await lit()) && --left)
      expect(await lit(), name).toBe(true)
      if (!change(rest, await look(locked)))
        wrong.push(`${name}: mũi tên tới mục khoá mà không thấy gì đổi`)
    }
    await expect(async () => {
      await page.keyboard.press("Escape")
      await expect(popup).toBeHidden({ timeout: 1000 })
    }).toPass()
  }
  expect(wrong).toEqual([])
})

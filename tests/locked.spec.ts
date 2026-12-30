import {
  expect,
  test,
  type CDPSession,
  type Locator,
  type Page,
} from "@playwright/test"

import { seconds } from "./hard-mode"
import { ready } from "./hydrated"
import { settled } from "./settled"

/**
 * Trạng thái khoá, đo trên trang /review/locked: mỗi component nhận `disabled` có một bản thường và một bản khoá.
 * hover-states.spec.ts chỉ thấy những trạng thái khoá có trong ví dụ của docs; ở đây là mọi component nhận `disabled`, kể cả
 * nút đang giữ focus lúc bị khoá (aria-disabled, không phải disabled) và mục khoá trong khung nổi.
 */
const CONTROL =
  "button, a, input:not([type=hidden], [type=file], [aria-hidden=true]), textarea, [role=checkbox], [role=switch], [role=radio], [role=slider], [role=spinbutton], [role=option], [role^=menuitem], [contenteditable]"

/** Hơn 150 cặp, mỗi cặp phải trỏ và nhấn thật: chia đều các cặp, chạy song song. Gộp cả thì trên Safari quá ba phút. */
const PARTS = 3
const LONG = seconds(180)

async function open(page: Page) {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/review/locked")
  await ready(page)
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
        // Mũi tên thường: nút khoá thì Firefox ghi auto, chỗ khác ghi default.
        "con trỏ": s.cursor === "auto" ? "default" : s.cursor,
      }
      const edge = {
        hiện: s.display,
        nền: `${s.backgroundColor} ${s.backgroundImage}`,
        viền: s.borderColor,
        bóng: s.boxShadow,
        // Không vẽ viền thì màu, độ dày của nó đổi cũng không ai thấy.
        outline: s.outlineStyle === "none" ? "none" : s.outline,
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

/** Đưa chuột vào giữa nút; trả về hình lúc chưa trỏ, chỗ khác đi khi đã trỏ, và con trỏ chuột khi nó không nói là đang khoá. */
async function point(page: Page, control: Locator, box: Locator) {
  await page.mouse.move(1, 1)
  await control.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  const at = (await control.boundingBox())!
  const rest = await look(box)
  const [x, y] = [at.x + Math.min(at.width / 2, 40), at.y + at.height / 2]
  await page.mouse.move(x, y)
  const cursor = await control.evaluate(
    (control, { box, x, y }) => {
      const hit = document.elementFromPoint(x, y)
      if (!hit) return
      const { cursor } = getComputedStyle(hit)
      if (control.contains(hit))
        return cursor === "not-allowed" ? undefined : cursor
      // Nút không nhận chuột: con trỏ là của khung phía sau.
      if (cursor === "pointer") return cursor
      return cursor === "text" && box?.contains(hit) ? cursor : undefined
    },
    { box: await box.elementHandle(), x, y }
  )
  return { rest, over: change(rest, await look(box)), cursor }
}

/** Con trỏ chuột còn mời bấm, mời gõ ở bất kỳ điểm nào trên mặt khung đã khoá (icon, chữ đứng cạnh ô nhập cũng tính). */
const inviting = (box: Locator) =>
  box.evaluate((root) => {
    const at = root.getBoundingClientRect()
    const found = new Set<string>()
    for (let y = at.top + 3; y < at.bottom; y += 6)
      for (let x = at.left + 3; x < at.right; x += 6) {
        const hit = document.elementFromPoint(x, y)
        if (!hit || !root.contains(hit)) continue
        const { cursor } = getComputedStyle(hit)
        if (/^(auto|default|not-allowed)$/.test(cursor)) continue
        const part = hit.closest("[data-slot]")?.getAttribute("data-slot")
        found.add(`${part ?? hit.tagName.toLowerCase()}: ${cursor}`)
      }
    return [...found]
  })

/** Trỏ, nhấn giữ rồi rời đi; trả về những lần khung đổi hình. */
async function poke(page: Page, control: Locator, box: Locator) {
  const { rest, over, cursor } = await point(page, control, box)
  await page.mouse.down()
  const down = change(rest, await look(box))
  // Nhả ở ngoài: chỉ đo hình, không bấm.
  await page.mouse.move(1, 1)
  await page.mouse.up()
  const left = change(rest, await look(box))
  return [
    cursor && `con trỏ: ${cursor}`,
    over && `trỏ: ${over}`,
    down && `nhấn: ${down}`,
    left && `rời đi: ${left}`,
  ].filter(Boolean)
}

/**
 * Đổi nút đang khoá bằng disabled sang cách khoá của focusableWhenDisabled: aria-disabled, Tab vẫn tới được. Nút trong thanh công cụ
 * luôn khoá kiểu này. Trả về false khi nút không nhận kiểu khoá ấy (nút thường viết thẳng, ô nhập).
 */
const lockSoftly = (control: Locator) =>
  control.evaluate((el) => {
    if (!el.matches("button:disabled[data-disabled]")) return false
    el.removeAttribute("disabled")
    el.setAttribute("aria-disabled", "true")
    return !el.matches(":disabled")
  })

/** Tên các cặp trên trang; cho part thì chỉ những cặp của phần đó. */
const cases = async (page: Page, part?: number) => {
  const all = await page
    .locator("[data-locked]")
    .evaluateAll((all) =>
      all.map((el) => (el as HTMLElement).dataset.locked ?? "")
    )
  return part === undefined
    ? all
    : all.filter((_, index) => index % PARTS === part)
}

for (let part = 0; part < PARTS; part++) {
  test(`Khoá: trông khác bản thường, trỏ hay nhấn vào không đổi gì (${part + 1}/${PARTS})`, async ({
    page,
  }) => {
    test.setTimeout(LONG)
    await open(page)
    const wrong: string[] = []
    let measured = 0
    for (const name of await cases(page, part)) {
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
      await box.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      for (const line of await inviting(box))
        wrong.push(`${name}, con trỏ trên ${line}`)
      for (const [i, control] of locked.slice(0, 6).entries()) {
        if ((await dimmed(control)) === (await dimmed(free[i]!)))
          wrong.push(`${name}, nút ${i + 1}: khoá mà trông như chưa khoá`)
        for (const line of await poke(page, control, box))
          wrong.push(`${name}, nút ${i + 1}, ${line}`)
        measured++
      }
    }
    expect(measured).toBeGreaterThan(120 / PARTS)
    expect(wrong).toEqual([])
  })

  test(`Khoá đúng lúc đang đứng ở nút: vẫn trông như nút khoá (${part + 1}/${PARTS})`, async ({
    page,
  }) => {
    test.setTimeout(LONG)
    await open(page)
    const wrong: string[] = []
    let held = 0
    for (const name of await cases(page, part)) {
      const frame = page.locator(`[data-free="${name}"]`)
      const box = await lockedPart(frame)
      const [control] = await controlsOf(box)
      const [twin] = await controlsOf(
        await lockedPart(page.locator(`[data-locked="${name}"]`))
      )
      if (!control || !twin) continue
      // Khoá nút ngay dưới con trỏ thì trình duyệt giữ màu lúc trỏ tới khi chuột nhích (pointer-events: none).
      await page.mouse.move(1, 1)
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
      const differs = change(
        await look(twin, "ink"),
        await look(control, "ink")
      )
      // Nút đóng trên nền tối: focus thì icon rõ hẳn (Figma), nên icon của nút đang giữ focus sáng hơn.
      if (
        differs &&
        !(name === "CloseButton · nền tối" && /^svg/.test(differs))
      )
        wrong.push(`${name}: khác nút khoá, ${differs}`)
      // Không nhấn: nhiều nút khoá không nhận chuột, nhấn vào là bấm ra chỗ trống nên trình duyệt bỏ focus.
      const { over } = await point(page, control, box)
      if (over) wrong.push(`${name}, trỏ: ${over}`)
      expect(await holds(), name).toBe(true)
    }
    expect(held).toBeGreaterThan(40 / PARTS)
    expect(wrong).toEqual([])
  })

  test(`Khoá mà Tab vẫn tới được (nút trong thanh công cụ): trông y như nút khoá thường, trỏ vào không đổi gì (${part + 1}/${PARTS})`, async ({
    page,
  }) => {
    test.setTimeout(LONG)
    await open(page)
    const wrong: string[] = []
    let measured = 0
    for (const name of await cases(page, part)) {
      const box = await lockedPart(page.locator(`[data-locked="${name}"]`))
      for (const [i, control] of (await controlsOf(box))
        .slice(0, 6)
        .entries()) {
        const hard = await look(box)
        if (!(await lockSoftly(control))) continue
        const label = `${name}, nút ${i + 1}`
        const differs = change(hard, await look(box))
        if (differs) wrong.push(`${label}: khác nút khoá, ${differs}`)
        const { over, cursor } = await point(page, control, box)
        if (over) wrong.push(`${label}, trỏ: ${over}`)
        if (cursor) wrong.push(`${label}, con trỏ: ${cursor}`)
        measured++
      }
    }
    expect(measured).toBeGreaterThan(60 / PARTS)
    expect(wrong).toEqual([])
  })
}

/** Mở lần lượt từng khung nổi, đưa các cặp mục (bản thường, bản khoá) cho check rồi đóng lại. */
async function eachPopup(
  page: Page,
  check: (name: string, pairs: [Locator, Locator][]) => Promise<void>
) {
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
    const pairs: [Locator, Locator][] = []
    for (let i = 0; i + 1 < items.length; i += 2)
      pairs.push([items[i]!, items[i + 1]!])
    expect(pairs.length, name).toBeGreaterThan(0)
    await check(name, pairs)
    await expect(async () => {
      await page.keyboard.press("Escape")
      await expect(popup).toBeHidden({ timeout: 1000 })
    }).toPass()
  }
}

test("Mục khoá trong menu, danh sách, sheet: trông khác mục thường, trỏ hay nhấn vào không đổi gì", async ({
  page,
}) => {
  test.setTimeout(LONG)
  await open(page)
  const wrong: string[] = []
  await eachPopup(page, async (name, pairs) => {
    for (const [i, [free, locked]] of pairs.entries()) {
      const label = `${name}, cặp ${i + 1}`
      if ((await dimmed(free)) === (await dimmed(locked)))
        wrong.push(`${label}: khoá mà trông như chưa khoá`)
      for (const line of await poke(page, locked, locked))
        wrong.push(`${label}, ${line}`)
    }
    // Đi bằng mũi tên thì mục khoá vẫn sáng lên, không thì người dùng bàn phím không biết mình đang đứng ở đâu. Mục trong
    // sheet là nút thật, khoá thì mũi tên bỏ qua.
    const locked = pairs[0]![1]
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
      let left = pairs.length * 2 + 1
      do await page.keyboard.press("ArrowDown")
      while (!(await lit()) && --left)
      expect(await lit(), name).toBe(true)
      if (!change(rest, await look(locked)))
        wrong.push(`${name}: mũi tên tới mục khoá mà không thấy gì đổi`)
    }
  })
  expect(wrong).toEqual([])
})

/**
 * Hình của khung khi nút đang bị ngón tay giữ, so với lúc thường. Dùng ô :active của công cụ kiểm tra trong trình duyệt: chuột thì đang
 * nhấn cũng là đang trỏ, class của lúc trỏ che mất lỗi của lúc nhấn.
 */
async function held(cdp: CDPSession, control: Locator, box: Locator) {
  // Nút không nhận chuột, ngón tay (kể cả khung bị inert) thì không bao giờ ở trạng thái nhấn.
  if (
    await control.evaluate(
      (el) =>
        Boolean(el.closest("[inert]")) ||
        getComputedStyle(el).pointerEvents === "none"
    )
  )
    return
  const rest = await look(box)
  await control.evaluate((el) => el.setAttribute("data-held", ""))
  const { root } = await cdp.send("DOM.getDocument")
  const { nodeId } = await cdp.send("DOM.querySelector", {
    nodeId: root.nodeId,
    selector: "[data-held]",
  })
  const force = (forcedPseudoClasses: string[]) =>
    cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses })
  await force(["active"])
  const down = change(rest, await look(box))
  await force([])
  await control.evaluate((el) => el.removeAttribute("data-held"))
  return down
}

test(
  "Khoá trên máy cảm ứng: giữ ngón tay trên nút không đổi gì",
  { tag: "@chromium" },
  async ({ page }) => {
    test.setTimeout(LONG)
    await open(page)
    const cdp = await page.context().newCDPSession(page)
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true })
    await cdp.send("DOM.enable")
    await cdp.send("CSS.enable")
    expect(await page.evaluate(() => matchMedia("(hover: none)").matches)).toBe(
      true
    )
    const wrong: string[] = []
    let measured = 0
    let lively = 0
    for (const name of await cases(page)) {
      const twin = await lockedPart(page.locator(`[data-free="${name}"]`))
      const [free] = await controlsOf(twin)
      if (free && (await held(cdp, free, twin))) lively++
      const box = await lockedPart(page.locator(`[data-locked="${name}"]`))
      for (const [i, control] of (await controlsOf(box))
        .slice(0, 6)
        .entries()) {
        const label = `${name}, nút ${i + 1}, giữ ngón tay`
        const down = await held(cdp, control, box)
        if (down) wrong.push(`${label}: ${down}`)
        if (await lockSoftly(control)) {
          const down = await held(cdp, control, box)
          if (down) wrong.push(`${label} (Tab vẫn tới được): ${down}`)
        }
        measured++
      }
    }
    expect(measured).toBeGreaterThan(120)
    // Phép đo có tác dụng: nhiều nút chưa khoá đổi màu khi giữ.
    expect(lively).toBeGreaterThan(20)
    await eachPopup(page, async (name, pairs) => {
      for (const [i, [, locked]] of pairs.entries()) {
        const down = await held(cdp, locked, locked)
        if (down) wrong.push(`${name}, cặp ${i + 1}, giữ ngón tay: ${down}`)
      }
    })
    expect(wrong).toEqual([])
  }
)

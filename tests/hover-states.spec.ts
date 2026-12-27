import { expect, test, type ElementHandle, type Page } from "@playwright/test"

import { DOCS_PAGES } from "../src/lib/site"

import { ready } from "./hydrated"

/**
 * Bốn luật khi rê chuột, kiểm trên mọi ví dụ của mọi trang component:
 * 1. Phần tử bị khoá hoặc chỉ đọc không đổi gì: Figma không có trạng thái trỏ cho hai trạng thái này.
 * 2. Phần tử đang chọn vẫn khác phần tử chưa chọn cạnh nó. Các biến thể data-active:, data-checked: nằm trong :where nên
 *    không cộng độ ưu tiên, luật hover luôn thắng; quên viết data-active:hover: thì trỏ vào là mất màu đang chọn.
 * 3. Ô đang báo lỗi vẫn có viền màu lỗi.
 * 4. Ô đang focus vẫn đủ viền và vòng focus.
 */
const COMPONENT_PAGES = DOCS_PAGES.filter((path) =>
  path.startsWith("/docs/components/")
)
const DISABLED = ":disabled, [data-disabled], [aria-disabled=true]"
const LOCKED = `${DISABLED}, input[readonly], textarea[readonly], [data-readonly]`
const SELECTED =
  "[data-active], [data-checked], [aria-selected=true], [aria-pressed=true], [aria-checked=true], [aria-current=page], [aria-current=true]"
const INVALID = "[aria-invalid=true], [data-invalid]"
const FIELD =
  "input:enabled:not([type=hidden], [aria-hidden=true]), textarea:enabled, [role=combobox]:enabled, [contenteditable=true]"
// Đủ mọi kiểu trong một trang; mỗi kiểu (class và trạng thái) chỉ đo một lần.
const LIMIT = 40

type Element_ = ElementHandle<Element>

/**
 * Hình của phần tử, `up` khung bọc ngoài nó, và các con. edge: chỉ viền và bóng (nơi vẽ viền ô, vòng focus);
 * không thì thêm nền, chữ, độ mờ.
 */
const look = (el: Element_, { up = 0, edge = false } = {}) =>
  el.evaluate(
    (node, { up, edge }) => {
      const pick = (target: Element, pseudo?: string) => {
        const s = getComputedStyle(target, pseudo)
        const line = [s.borderColor, s.boxShadow, s.outline]
        return (
          edge
            ? line
            : [
                s.backgroundColor,
                s.backgroundImage,
                s.color,
                ...line,
                s.opacity,
              ]
        ).join(" | ")
      }
      const parts = edge
        ? [node]
        : [node, ...[...node.querySelectorAll("*")].slice(0, 12)]
      for (let i = 0, p = node.parentElement; i < up && p; i++) {
        parts.unshift(p)
        p = p.parentElement
      }
      return parts.flatMap((part) => [
        pick(part),
        pick(part, "::before"),
        pick(part, "::after"),
      ])
    },
    { up, edge }
  )

/** Các phần tử khớp selector, thấy được, mỗi kiểu một cái. Bỏ phần tử nằm trong một phần tử cũng khớp. */
async function samples(page: Page, selector: string, outermost = false) {
  const root = page.locator("main section[aria-labelledby=examples]")
  const seen = new Set<string>()
  const found: { el: Element_; name: string }[] = []
  for (const el of (await root
    .locator(selector)
    .elementHandles()) as Element_[]) {
    if (found.length === LIMIT) break
    const info = await el.evaluate(
      (node, inside) => {
        const box = node.getBoundingClientRect()
        const states = [...node.attributes].filter((a) =>
          /^(data-|aria-(disabled|selected|pressed|checked|current|invalid))/.test(
            a.name
          )
        )
        const text = node.getAttribute("aria-label") ?? node.textContent ?? ""
        return {
          shown:
            box.width > 4 &&
            box.height > 4 &&
            node.checkVisibility({
              opacityProperty: true,
              visibilityProperty: true,
            }) &&
            !(inside && node.parentElement?.closest(inside)),
          // Giá trị riêng của từng phần tử (data-day, data-index…) không làm thành một kiểu khác.
          key: [
            node.tagName,
            node.getAttribute("class"),
            ...states.map((a) =>
              /^[a-z-]{0,20}$/.test(a.value) ? `${a.name}=${a.value}` : a.name
            ),
          ].join(" "),
          name: `${node.getAttribute("data-slot") ?? node.tagName} "${text.trim().slice(0, 24)}"`,
        }
      },
      outermost ? selector : ""
    )
    if (!info.shown || seen.has(info.key)) continue
    seen.add(info.key)
    found.push({ el, name: info.name })
  }
  return found
}

/** Trỏ vào phần tử. false khi có thứ khác che nên chuột không tới được nó. */
async function hover(page: Page, el: Element_) {
  const box = await el.boundingBox()
  if (!box) return false
  await page.mouse.move(
    box.x + Math.min(box.width / 2, 40),
    box.y + box.height / 2
  )
  return el.evaluate(
    (node) => node.matches(":hover") || !!node.parentElement?.matches(":hover")
  )
}

async function away(page: Page, el: Element_) {
  await page.mouse.move(1, 1)
  await el.evaluate((node) =>
    node.scrollIntoView({ block: "center", behavior: "instant" })
  )
}

async function open(page: Page, path: string) {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(path)
  await ready(page)
  // Đo ngay màu cuối, không phải chờ từng hiệu ứng chuyển màu.
  await page.addStyleTag({
    content:
      "*, *::before, *::after { transition: none !important; animation: none !important }",
  })
}

/** Mục chưa chọn, không khoá, cùng loại, nằm gần nhất. */
const unselectedPeer = async (el: Element_) =>
  (
    await el.evaluateHandle(
      (node, { selected, disabled }) => {
        const slot = node.getAttribute("data-slot")
        const scope = node.parentElement?.parentElement
        if (!slot || !scope) return null
        return (
          [...scope.querySelectorAll(`[data-slot="${slot}"]`)].find(
            (other) =>
              other !== node &&
              !other.matches(selected) &&
              !other.matches(disabled)
          ) ?? null
        )
      },
      { selected: SELECTED, disabled: DISABLED }
    )
  ).asElement() as Element_ | null

/** Giá trị rgb của token, để tìm trong box-shadow, border-color. */
const colors = (page: Page, names: string[]) =>
  page.evaluate((list) => {
    const probe = document.body.appendChild(document.createElement("i"))
    const values = list.map((name) => {
      probe.style.color = `var(${name})`
      return getComputedStyle(probe).color
    })
    probe.remove()
    return values
  }, names)

type Result = { wrong: string[]; measured: number }

/** 1. Khoá, chỉ đọc: không đổi gì. */
async function locked(page: Page): Promise<Result> {
  const wrong: string[] = []
  let measured = 0
  for (const { el, name } of await samples(page, LOCKED)) {
    await away(page, el)
    // Ô nhập nằm trong khung (Input group): khung là một phần của ô nên cũng phải đứng yên.
    const up = await el.evaluate((node) =>
      node.matches("input, textarea") ? 1 : 0
    )
    const rest = await look(el, { up })
    if (!(await hover(page, el))) continue
    measured++
    const over = await look(el, { up })
    const at = rest.findIndex((v, i) => v !== over[i])
    if (at >= 0)
      wrong.push(
        `${name} bị khoá hoặc chỉ đọc mà đổi khi trỏ: ${rest[at]} → ${over[at]}`
      )
  }
  return { wrong, measured }
}

/** 2. Đang chọn: khác mục chưa chọn, cả khi cùng đang trỏ. */
async function selected(page: Page): Promise<Result> {
  const wrong: string[] = []
  let measured = 0
  for (const { el, name } of await samples(page, SELECTED, true)) {
    const peer = await unselectedPeer(el)
    if (!peer) continue
    await away(page, el)
    if (!(await hover(page, el))) continue
    const chosen = (await look(el)).join("\n")
    await away(page, peer)
    if (!(await hover(page, peer))) continue
    measured++
    if ((await look(peer)).join("\n") === chosen)
      wrong.push(`${name} đang chọn mà khi trỏ trông y như mục chưa chọn`)
  }
  return { wrong, measured }
}

/** 3. Đang lỗi: vẫn có viền màu lỗi. */
async function invalid(page: Page): Promise<Result> {
  const wrong: string[] = []
  let measured = 0
  const red = await colors(page, [
    "--color-border-error",
    "--color-border-error-hover",
  ])
  const isRed = (parts: string[]) =>
    parts.some((part) => red.some((color) => part.includes(color)))
  for (const { el, name } of await samples(page, INVALID)) {
    await away(page, el)
    if (!isRed(await look(el, { up: 3, edge: true }))) continue
    if (!(await hover(page, el))) continue
    measured++
    if (!isRed(await look(el, { up: 3, edge: true })))
      wrong.push(`${name} đang lỗi mà khi trỏ mất viền màu lỗi`)
  }
  return { wrong, measured }
}

/** 4. Đang focus: đủ viền và vòng focus như lúc chưa trỏ. */
async function focused(page: Page): Promise<Result> {
  const wrong: string[] = []
  let measured = 0
  const marks = await colors(page, [
    "--color-border-brand",
    "--color-border-error",
    "--color-focus-ring",
    "--color-focus-ring-error",
  ])
  const lines = (parts: string[], color: string) =>
    parts.join("\n").split(color).length - 1
  for (const { el, name } of await samples(page, FIELD)) {
    await away(page, el)
    await el.evaluate((node) => (node as HTMLElement).focus())
    const rest = await look(el, { up: 3, edge: true })
    const drawn = marks.filter((color) => lines(rest, color) > 0)
    if (!drawn.length || !(await hover(page, el))) continue
    measured++
    const over = await look(el, { up: 3, edge: true })
    if (drawn.some((color) => lines(over, color) < lines(rest, color)))
      wrong.push(`${name} đang focus mà khi trỏ mất viền hoặc vòng focus`)
    await el.evaluate((node) => (node as HTMLElement).blur())
  }
  return { wrong, measured }
}

for (const path of COMPONENT_PAGES)
  test(`trỏ chuột: ${path}`, async ({ page }) => {
    await open(page, path)
    const wrong: string[] = []
    for (const rule of [locked, selected, invalid, focused])
      wrong.push(...(await rule(page)).wrong)
    expect(wrong).toEqual([])
  })

// Trang không có gì để đo cũng "đạt", nên phải chắc rằng phép đo thật sự tìm thấy phần tử.
test("trỏ chuột: phép đo tìm thấy đủ bốn loại phần tử", async ({ page }) => {
  await open(page, "/docs/components/input")
  expect((await locked(page)).measured).toBeGreaterThan(1)
  expect((await invalid(page)).measured).toBeGreaterThan(0)
  expect((await focused(page)).measured).toBeGreaterThan(4)
  await open(page, "/docs/components/tabs")
  expect((await selected(page)).measured).toBeGreaterThan(5)
})

// Tương phản cao: nền khi trỏ thành viền Highlight, phần tử bị khoá thì không được có viền đó.
test("trỏ chuột, tương phản cao: phần tử bị khoá không hiện viền Highlight", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" })
  for (const name of ["tabs", "chip", "number-input", "tree-view", "select"]) {
    await open(page, `/docs/components/${name}`)
    const { wrong, measured } = await locked(page)
    expect(measured, name).toBeGreaterThan(0)
    expect(wrong, name).toEqual([])
  }
})

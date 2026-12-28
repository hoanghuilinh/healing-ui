import { expect, test, type Page } from "@playwright/test"

import { DOCS_PAGES } from "../src/lib/site"

import { ready } from "./hydrated"

// So ảnh tự động trang /docs/components/button, /docs/components/badge, /docs/components/badge-group, /docs/components/dot, các trang component khác và 4 trang token với ảnh gốc đã duyệt (tests/visual.spec.ts-snapshots).
// Ảnh gốc chụp trên máy CI (Chromium, font máy khác làm chữ lệch khoảng 6% điểm ảnh), nên
// phần so ảnh chỉ chạy khi có biến CI. Đổi giao diện có chủ đích: đẩy lên, CI đỏ, chạy
// `pnpm test:visual:from-ci <số PR>` để lấy ảnh CI làm ảnh gốc, xem ảnh rồi commit.
// Mỗi mục chụp ở 4 trạng thái; hover, focus, active ép cho mọi nút cùng lúc qua DevTools
// (CSS.forcePseudoState), nên một ảnh phủ cả mục. Ngưỡng màu 0,02 (lỗi viền ở PR #12 chỉ lệch
// màu nhẹ, ngưỡng mặc định 0,2 để lọt); tối đa 0,5% điểm ảnh lệch để bỏ qua khử răng cưa.
const STATEFUL = ["hierarchy", "on-media", "tone"]
const STATIC = ["size", "state", "radius-mode"]
// Badge: chỉ mục nút xoá có trạng thái (hover, focus); các mục khác tĩnh.
const BADGE_STATEFUL = ["remove"]
const BADGE_STATIC = ["types", "content", "size"]
// Badge group: hai mục theo type có hover, focus; Dot tĩnh.
const GROUP_STATEFUL = ["pill-color", "badge-modern"]
const GROUP_STATIC = ["size"]
const DOT_STATIC = ["variant", "color", "ring"]
const COUNT_STATIC = ["type", "size", "ring"]
const STATUS_STATIC = ["status", "size"]
const DUO_STATIC = ["color", "examples-list"]
const ICON_STATEFUL = ["hierarchy", "on-media", "tone"]
const ICON_STATIC = ["size", "indicator", "state"]
const IBG_STATEFUL = ["hierarchy", "on-media"]
const IBG_STATIC = ["orientation"]
// Spinner: Playwright tắt animation khi chụp nên vòng đứng yên ở góc đầu.
const SPINNER_STATIC = ["variant", "size", "label", "inline", "button", "busy"]
const LABEL_STATIC = ["size", "required", "badge", "option", "invalid", "on-brand"]
const SEPARATOR_STATIC = ["orientation", "tone", "text", "action", "band"]
// Input: mục Trạng thái chụp thêm hover, focus (ép cho mọi ô trong mục); các mục khác tĩnh.
const INPUT_STATIC = ["size", "states", "hint", "types"]
const FIELD_STATIC = ["basic", "invalid", "size", "tone", "on-brand", "horizontal", "disabled"]
// Input group: các mục đều tĩnh (focus, lỗi kiểm bằng tests/input-group.spec.ts).
const CHECKBOX_STATIC = ["states", "size", "description", "trailing", "disabled-invalid", "group", "select-all"]
const KBD_STATIC = ["basic", "size", "group", "mod", "button", "input-group"]
const INPUT_GROUP_STATIC = ["icon", "text", "button", "password", "search", "size", "states", "field", "counter", "textarea"]
const INPUT_STATES = { hover: ["hover"], focus: ["focus", "focus-visible"] } as const
// Các trang đã so từng mục ở trên. Trang component còn lại so cả phần Examples, một ảnh sáng mỗi trang
// (tương phản chế độ tối đã có tests/a11y.spec.ts).
const SECTION_PAGES = [
  "button",
  "badge",
  "badge-group",
  "dot",
  "count-badge",
  "status-badge",
  "badge-duo",
  "icon-button",
  "icon-button-group",
  "spinner",
  "label",
  "separator",
  "input",
  "field",
  "checkbox",
  "input-group",
  "kbd",
].map((name) => `/docs/components/${name}`)
const EXAMPLE_PAGES = DOCS_PAGES.filter(
  (path) =>
    path.startsWith("/docs/components/") && !SECTION_PAGES.includes(path)
)
const TOKEN_PAGES = [
  "/docs/colors",
  "/docs/gradients",
  "/docs/shadows",
  "/docs/typography",
  "/docs/spacing",
  "/docs/radius",
]
const STATES = {
  default: [],
  hover: ["hover"],
  focus: ["focus", "focus-visible"],
  active: ["hover", "active"],
} as const

async function forceState(
  page: Page,
  section: string,
  classes: readonly string[],
  slot = "button"
) {
  if (!classes.length) return
  const cdp = await page.context().newCDPSession(page)
  await cdp.send("DOM.enable")
  await cdp.send("CSS.enable")
  const { root } = await cdp.send("DOM.getDocument", { depth: -1 })
  const { nodeIds } = await cdp.send("DOM.querySelectorAll", {
    nodeId: root.nodeId,
    selector: `section[aria-labelledby="${section}"] [data-slot="${slot}"]`,
  })
  for (const nodeId of nodeIds) {
    await cdp.send("CSS.forcePseudoState", {
      nodeId,
      forcedPseudoClasses: [...classes],
    })
  }
}

async function open(
  page: Page,
  theme: "light" | "dark",
  path = "/docs/components/button"
) {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
  await page.goto(path)
  await page.evaluate(() => document.fonts.ready)
  // Tắt backdrop-filter khi chụp: trên máy CI, lớp blur vẽ ra 2-3 ảnh khác nhau ngay trong
  // một lần chạy (PR #34, 13/12/2026: 30 lần trên 6 máy; tắt blur thì 30/30 giống hệt).
  // Màu nền, viền, bóng, vòng focus vẫn được so; độ mờ chỉ kiểm bằng mắt ở trang duyệt.
  // Nút "Xem mã" dưới mỗi ví dụ, nút "Phải sang trái" cạnh tiêu đề là phần của website, không phải của component: ẩn đi.
  await page.addStyleTag({
    content:
      "*,*::before,*::after{backdrop-filter:none!important}[data-example-code]{display:none}[data-examples-direction]{visibility:hidden}",
  })
}

// Ngưỡng tuyệt đối: theo tỉ lệ (0,5%) một section lớn cho lọt cả chấm 6 px đổi màu (FB-26).
// 25 điểm ảnh nhỏ hơn một chấm 6 px (khoảng 28 điểm), vẫn chừa chỗ cho khử răng cưa.
const OPTS = {
  animations: "disabled",
  caret: "hide",
  maxDiffPixels: 25,
  threshold: 0.02,
} as const

for (const theme of ["light", "dark"] as const) {
  test.describe(() => {
    test.skip(
      !process.env.CI,
      "So ảnh chỉ chạy trên CI (ảnh gốc chụp ở máy CI)"
    )
    for (const id of STATEFUL) {
      for (const [state, classes] of Object.entries(STATES)) {
        test(`visual: button ${id} ${state} ${theme}`, async ({ page }) => {
          await open(page, theme)
          await forceState(page, id, classes)
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(`button-${id}-${state}-${theme}.png`, OPTS)
        })
      }
    }
    for (const id of STATIC) {
      test(`visual: button ${id} ${theme}`, async ({ page }) => {
        await open(page, theme)
        await expect(
          page.locator(`section[aria-labelledby="${id}"]`)
        ).toHaveScreenshot(`button-${id}-${theme}.png`, OPTS)
      })
    }
    for (const id of BADGE_STATEFUL) {
      for (const [state, classes] of Object.entries(STATES)) {
        if (state === "active") continue
        test(`visual: badge ${id} ${state} ${theme}`, async ({ page }) => {
          await open(page, theme, "/docs/components/badge")
          await forceState(page, id, classes, "badge-remove")
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(`badge-${id}-${state}-${theme}.png`, OPTS)
        })
      }
    }
    for (const id of BADGE_STATIC) {
      test(`visual: badge ${id} ${theme}`, async ({ page }) => {
        await open(page, theme, "/docs/components/badge")
        await expect(
          page.locator(`section[aria-labelledby="${id}"]`)
        ).toHaveScreenshot(`badge-${id}-${theme}.png`, OPTS)
      })
    }
    for (const id of GROUP_STATEFUL) {
      for (const [state, classes] of Object.entries(STATES)) {
        if (state === "active") continue
        test(`visual: badge-group ${id} ${state} ${theme}`, async ({
          page,
        }) => {
          await open(page, theme, "/docs/components/badge-group")
          await forceState(page, id, classes, "badge-group")
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(`badge-group-${id}-${state}-${theme}.png`, OPTS)
        })
      }
    }
    for (const [state, classes] of Object.entries(INPUT_STATES)) {
      test(`visual: input states ${state} ${theme}`, async ({ page }) => {
        await open(page, theme, "/docs/components/input")
        await forceState(page, "states", classes, "input")
        await expect(
          page.locator('section[aria-labelledby="states"]')
        ).toHaveScreenshot(`input-states-${state}-${theme}.png`, OPTS)
      })
    }
    for (const id of ICON_STATEFUL) {
      for (const [state, classes] of Object.entries(STATES)) {
        test(`visual: icon-button ${id} ${state} ${theme}`, async ({
          page,
        }) => {
          await open(page, theme, "/docs/components/icon-button")
          await forceState(page, id, classes, "icon-button")
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(`icon-button-${id}-${state}-${theme}.png`, OPTS)
        })
      }
    }
    for (const id of IBG_STATEFUL) {
      for (const [state, classes] of Object.entries(STATES)) {
        test(`visual: icon-button-group ${id} ${state} ${theme}`, async ({
          page,
        }) => {
          await open(page, theme, "/docs/components/icon-button-group")
          await forceState(page, id, classes, "icon-button")
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(
            `icon-button-group-${id}-${state}-${theme}.png`,
            OPTS
          )
        })
      }
    }
    for (const [path, ids] of [
      ["/docs/components/badge-group", GROUP_STATIC],
      ["/docs/components/dot", DOT_STATIC],
      ["/docs/components/count-badge", COUNT_STATIC],
      ["/docs/components/status-badge", STATUS_STATIC],
      ["/docs/components/badge-duo", DUO_STATIC],
      ["/docs/components/icon-button", ICON_STATIC],
      ["/docs/components/icon-button-group", IBG_STATIC],
      ["/docs/components/spinner", SPINNER_STATIC],
      ["/docs/components/label", LABEL_STATIC],
      ["/docs/components/separator", SEPARATOR_STATIC],
      ["/docs/components/input", INPUT_STATIC],
      ["/docs/components/field", FIELD_STATIC],
      ["/docs/components/checkbox", CHECKBOX_STATIC],
      ["/docs/components/input-group", INPUT_GROUP_STATIC],
      ["/docs/components/kbd", KBD_STATIC],
    ] as const) {
      const name = path.split("/").pop()
      for (const id of ids) {
        test(`visual: ${name} ${id} ${theme}`, async ({ page }) => {
          await open(page, theme, path)
          await expect(
            page.locator(`section[aria-labelledby="${id}"]`)
          ).toHaveScreenshot(`${name}-${id}-${theme}.png`, OPTS)
        })
      }
    }
    // Trang token: đổi biến trong Figma rồi xuất lại là thấy lệch màu, bóng, cỡ chữ ở đây.
    // Trang dài nên dùng ngưỡng tuyệt đối 100 điểm ảnh (0,5% để lọt cả một ô màu); ngưỡng màu 0
    // vì một bậc màu (neutral-50 sang 100) chỉ lệch khoảng 2%, ngưỡng 0,02 để lọt.
    for (const path of TOKEN_PAGES) {
      test(`visual: ${path} ${theme}`, async ({ page }) => {
        await open(page, theme, path)
        await expect(page).toHaveScreenshot(
          `${path.slice(1).replaceAll("/", "-")}-${theme}.png`,
          {
            ...OPTS,
            maxDiffPixels: 100,
            threshold: 0,
            fullPage: true,
          }
        )
      })
    }
  })
}

for (const path of EXAMPLE_PAGES) {
  const name = path.split("/").pop()
  test(`visual: ${name} examples`, async ({ page }) => {
    test.skip(
      !process.env.CI,
      "So ảnh chỉ chạy trên CI (ảnh gốc chụp ở máy CI)"
    )
    // Demo theo ngày (lịch, đồng hồ đếm) luôn đứng ở cùng một thời điểm.
    await page.clock.setFixedTime(new Date("2026-12-22T03:00:00Z"))
    await open(page, "light", path)
    await ready(page)
    const examples = page.locator('section[aria-labelledby="examples"]')
    // Hàng tin ở xa được trình duyệt bỏ qua (content-visibility). Phần chụp cao hơn cửa sổ thì Chrome phóng cửa sổ ngay
    // lúc chụp, hàng tin chưa kịp vẽ, ảnh ra khung chat trống: mở cửa sổ cao bằng cả trang trước khi chụp.
    if (await examples.locator('[class*="content-visibility:auto"]').count()) {
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width: 1280, height })
    }
    await expect(examples).toHaveScreenshot(`${name}-examples.png`, OPTS)
  })
}

// Kiểm tra cấu trúc, không phụ thuộc điểm ảnh: viền gradient trên ::before phải khoét lỗ
// (mask-composite exclude ở mọi lớp). Shorthand `mask` từng đặt lại giá trị này về add.
test("visual: viền gradient của nút khoét lỗ đúng", async ({ page }) => {
  await page.goto("/docs/components/button")
  const bad = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-slot="button"]')]
      .filter((el) => el.className.includes("mask-composite:exclude"))
      .map((el) => ({
        text: el.textContent,
        v: getComputedStyle(el, "::before").maskComposite,
      }))
      .filter((x) => !x.v.split(",").every((v) => v.trim() === "exclude"))
  )
  const total = await page
    .locator('[data-slot="button"][class*="mask-composite:exclude"]')
    .count()
  expect(total).toBeGreaterThan(0)
  expect(bad).toEqual([])
})

// Ảnh so tắt backdrop-filter (xem open()), nên kiểm riêng bằng giá trị tính được ở mục On media của
// Button, Icon button, Icon button group. Kiểu nút đọc từ tên (aria-label hoặc chữ trên nút, các trang
// này đều ghi kiểu trong tên). Nút, nhóm overlay, overlay-light, glass: phải blur; overlay-ghost: chỉ
// blur khi có trạng thái nên lúc thường không blur; mục trong nhóm: không blur (viên nhóm đã blur).
for (const path of [
  "/docs/components/button",
  "/docs/components/icon-button",
  "/docs/components/icon-button-group",
]) {
  test(`visual: blur nền mục On media còn đúng (${path})`, async ({ page }) => {
    await page.goto(path)
    const found = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          'section[aria-labelledby="on-media"] [data-slot]:not([data-example-code] *)'
        ),
      ]
        .filter((el) =>
          ["button", "icon-button", "icon-button-group"].includes(
            el.dataset.slot ?? ""
          )
        )
        .map((el) => ({
          label: el.getAttribute("aria-label") ?? el.textContent?.trim() ?? "",
          inGroup: el.parentElement?.closest('[data-slot="icon-button-group"]') !== null,
          blur: getComputedStyle(el).backdropFilter.includes("blur("),
        }))
    )
    expect(found.length).toBeGreaterThan(0)
    const wrong = found
      .map((x) => {
        const kind = x.label.match(/overlay-light|overlay-ghost|overlay|glass/)?.[0]
        const want = !x.inGroup && kind !== undefined && kind !== "overlay-ghost"
        return { ...x, kind: kind ?? "không đọc được kiểu nút từ tên", want }
      })
      .filter((x) => x.kind.startsWith("không") || x.blur !== x.want)
    expect(wrong).toEqual([])
  })
}

// Trang Shadows, mục Backdrop blur: ảnh so tắt blur nên kiểm bằng giá trị tính được. Mỗi ô phải blur đúng
// bằng giá trị token nó ghi (lớp kính đặt blur(var(--blur-…)) trong style), và đủ 4 token sm, md, lg, xl.
test("visual: blur trang Shadows đúng token", async ({ page }) => {
  await page.goto("/docs/shadows")
  const tiles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement)
    return [
      ...document.querySelectorAll<HTMLElement>(
        'section[aria-labelledby="backdrop-blur"] li span[style]'
      ),
    ].map((el) => {
      const token = el.style.backdropFilter.match(/var\((--[a-z0-9-]+)\)/)?.[1] ?? ""
      return {
        token,
        computed: getComputedStyle(el).backdropFilter,
        want: `blur(${root.getPropertyValue(token).trim()})`,
      }
    })
  })
  expect(tiles.map((t) => t.token)).toEqual(["--blur-sm", "--blur-md", "--blur-lg", "--blur-xl"])
  expect(tiles.filter((t) => t.computed !== t.want)).toEqual([])
})

import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { eachPopup, POPUP_PAGES } from "./open-popups"
import { settled } from "./settled"

// In trang ra giấy, lưu thành PDF: trình duyệt dàn lại trang theo bề rộng tờ giấy mà không chạy JavaScript, nên ResizeObserver, sự kiện
// đổi cỡ và media query trong component đều đứng yên. Giả lại đúng như vậy bằng media print và khung nhìn rộng bằng tờ giấy.

/** A4 dọc, lề 10 mm. */
const PAPER = { width: 718, height: 1047 }

type Paper = Window & { onPaper?: boolean }

/** Gọi một lần trước lần mở trang đầu tiên. */
async function stillPaper(page: Page) {
  await page.addInitScript(() => {
    const paper = window as Paper
    const Observer = window.ResizeObserver
    window.ResizeObserver = class extends Observer {
      constructor(callback: ResizeObserverCallback) {
        super((...args) => {
          if (!paper.onPaper) callback(...args)
        })
      }
    }
    window.addEventListener(
      "resize",
      (event) => {
        if (paper.onPaper) event.stopImmediatePropagation()
      },
      true
    )
    const listen = MediaQueryList.prototype.addEventListener
    MediaQueryList.prototype.addEventListener = function (
      this: MediaQueryList,
      type: string,
      run: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions
    ) {
      listen.call(
        this,
        type,
        (event) => {
          if (paper.onPaper) return
          if (typeof run === "function") run.call(this, event)
          else run.handleEvent(event)
        },
        options
      )
    }
  })
}

/** Mở trang trên màn hình máy tính, như trước khi bấm in. */
async function open(
  page: Page,
  path: string,
  colorScheme: "light" | "dark" = "light"
) {
  await page.emulateMedia({ media: "screen", colorScheme })
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto(path)
  await ready(page)
}

test.beforeEach(({ page }) => stillPaper(page))

async function print(page: Page, size = PAPER) {
  await page.evaluate(() => {
    ;(window as Paper).onPaper = true
  })
  await page.emulateMedia({ media: "print" })
  await page.setViewportSize(size)
  // Nút, tab chuyển màu từ từ: chờ xong mới đọc. In thật thì trình duyệt lấy ngay màu cuối.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => null))
    )
  )
}

/** Màu chữ, nền, viền, bóng của mọi phần tử đang hiện. */
const colors = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("body, main *")]
      .filter((el) => el.checkVisibility())
      .map((el) => {
        const s = getComputedStyle(el)
        return [
          el.tagName,
          s.color,
          s.backgroundColor,
          s.backgroundImage,
          s.borderTopColor,
          s.boxShadow,
          s.fill,
        ].join(" | ")
      })
  )

test("in: giữ màu nền, trình duyệt không được tự bỏ", async ({ page }) => {
  await open(page, "/docs/components/checkbox")
  await print(page)
  const kept = await page
    .getByRole("checkbox", { checked: true })
    .first()
    .evaluate((el) => {
      const s = getComputedStyle(el)
      return (
        s.getPropertyValue("print-color-adjust") ||
        s.getPropertyValue("-webkit-print-color-adjust")
      )
    })
  expect(kept).toBe("exact")
})

for (const path of ["/view/dashboard-01", "/docs/components/badge"])
  test(`in: đang ở giao diện tối vẫn ra giấy như giao diện sáng: ${path}`, async ({
    page,
  }) => {
    await open(page, path)
    await print(page)
    const light = await colors(page)
    await open(page, path, "dark")
    await expect(page.locator("html")).toHaveClass(/dark/)
    const screen = await colors(page)
    await print(page)
    expect(await colors(page)).toEqual(light)
    // Trên màn hình thì vẫn là giao diện tối.
    expect(screen[0]).not.toBe(light[0])
  })

test("in: khung đặt riêng giao diện tối cũng thành sáng", async ({ page }) => {
  await open(page, "/docs/components/badge")
  const box = page.locator("[data-slot=badge]").first()
  await box.evaluate((el) =>
    el.parentElement!.setAttribute("data-theme", "dark")
  )
  const color = () => box.evaluate((el) => getComputedStyle(el).color)
  const dark = await color()
  await print(page)
  const printed = await color()
  expect(printed).not.toBe(dark)
  await box.evaluate((el) => el.parentElement!.removeAttribute("data-theme"))
  expect(printed).toBe(await color())
})

for (const path of [
  "/docs/components/chart",
  "/docs/components/histogram",
  "/view/dashboard-01",
])
  test(`in: biểu đồ co theo bề rộng tờ giấy, giữ tỉ lệ: ${path}`, async ({
    page,
  }) => {
    await open(page, path)
    const measure = () =>
      page.evaluate(() =>
        [...document.querySelectorAll("[data-slot=chart-container]")]
          .filter((el) => el.checkVisibility())
          .flatMap((frame) => {
            const svg = frame.querySelector("svg.recharts-surface")
            if (!svg) return []
            const a = frame.getBoundingClientRect()
            const b = svg.getBoundingClientRect()
            return {
              // Hình rộng bằng khung, nằm trọn trong khung.
              narrower: Math.round(a.width - b.width),
              below: Math.round(b.bottom - a.bottom),
              ratio: b.width / b.height,
            }
          })
      )
    await expect.poll(async () => (await measure()).length).toBeGreaterThan(0)
    const screen = await measure()
    await print(page)
    const paper = await measure()
    expect(paper).toHaveLength(screen.length)
    paper.forEach((chart, i) => {
      expect(Math.abs(chart.narrower - screen[i]!.narrower)).toBeLessThan(3)
      expect(chart.below).toBeLessThan(2)
      expect(chart.ratio).toBeCloseTo(screen[i]!.ratio, 1)
    })
  })

test("in: khối mã hiện hết, dòng dài xuống dòng, không còn nút", async ({
  page,
}) => {
  await open(page, "/docs/components/code-block")
  const hidden = () =>
    page.evaluate(
      () =>
        [
          ...document.querySelectorAll(
            "[data-slot=code-block-content], [data-slot=code-block-pre]"
          ),
        ].filter(
          (el) =>
            el.checkVisibility() &&
            (el.scrollHeight - el.clientHeight > 2 ||
              el.scrollWidth - el.clientWidth > 2)
        ).length
    )
  expect(await hidden()).toBeGreaterThan(0)
  await print(page)
  expect(await hidden()).toBe(0)
  await expect(
    page.locator("[data-slot=code-block-copy-button]").first()
  ).toBeHidden()
  await expect(
    page.locator("[data-slot=code-block-footer]").first()
  ).toBeHidden()
})

test("in: bảng rộng hơn tờ giấy hiện đủ cột, thẻ bọc rộng theo bảng", async ({
  page,
}) => {
  await open(page, "/view/data-table-05")
  await print(page)
  const [table, card] = await page.evaluate(() => {
    const table = document.querySelector("table")!
    const cut = []
    for (let el = table.parentElement; el; el = el.parentElement)
      if (/auto|scroll|hidden|clip/.test(getComputedStyle(el).overflowX))
        cut.push(el.getAttribute("data-slot") ?? el.tagName)
    const right = (el: Element) => Math.round(el.getBoundingClientRect().right)
    return [
      { right: right(table), cut },
      { right: right(table.closest("[data-slot=card]")!) },
    ]
  })
  expect(table.right).toBeGreaterThan(PAPER.width)
  expect(table.cut).toEqual([])
  expect(card.right).toBeGreaterThanOrEqual(table.right)
})

test("in: bảng dài nhiều tờ: hàng tổng ra một lần, chú thích và viền khung đúng chỗ", async ({
  page,
}) => {
  await open(page, "/docs/components/table")
  await print(page)
  // table-footer-group (mặc định của tfoot) thì tờ nào cũng có hàng tổng.
  await expect(page.locator("[data-slot=table-footer]").first()).toHaveCSS(
    "display",
    "table-row-group"
  )
  const caption = page.locator("[data-slot=table-caption]").first()
  const text = caption.locator("> span")
  await expect(text).toHaveCSS("position", "static")
  const [around, inside] = [
    (await caption.boundingBox())!,
    (await text.boundingBox())!,
  ]
  expect(
    Math.abs(around.x + around.width / 2 - inside.x - inside.width / 2)
  ).toBeLessThan(1)
  const frame = page
    .locator("[data-slot=table-container]")
    .filter({ has: page.locator("[data-slot=table-caption]") })
    .first()
  // Firefox vẽ lớp phủ ::after hụt ở tờ sau, viền thật thì không.
  await expect(frame).toHaveCSS("border-top-width", "1px")
  expect(
    await frame.evaluate((el) => getComputedStyle(el, "::after").display)
  ).toBe("none")
})

test("in: đầu bảng lặp lại ở tờ sau còn đủ tên cột", async ({ page }) => {
  await open(page, "/view/data-table-01")
  const head = page.getByRole("columnheader", { name: "Name" })
  const button = head.getByRole("button")
  const arrow = button.locator("svg")
  await expect(button).toHaveCSS("display", "inline-flex")
  await print(page)
  // Ở đầu bảng lặp lại, Chrome bỏ mọi thẻ button. Nút tan vào ô thì chữ và mũi tên là của ô, tờ nào cũng có.
  await expect(button).toHaveCSS("display", "contents")
  const line = await head.evaluate((el) => {
    const text = document.createRange()
    text.selectNodeContents(el.querySelector("button")!.firstChild!)
    return text.getBoundingClientRect().bottom
  })
  const box = (await arrow.boundingBox())!
  expect(box.y, "mũi tên cùng dòng với tên cột").toBeLessThan(line)
})

for (const [name, size] of [
  ["dọc", PAPER],
  ["ngang", { width: 1047, height: 718 }],
] as const)
  test(`in: dashboard trên giấy ${name} chỉ còn tiêu đề và nội dung, rộng hết tờ giấy`, async ({
    page,
  }) => {
    await open(page, "/view/dashboard-01")
    await expect(page.locator("[data-slot=sidebar-container]")).toBeVisible()
    await print(page, size)
    await expect(page.locator("[data-slot=sidebar-container]")).toBeHidden()
    await expect(page.locator("[data-slot=tab-bar]")).toBeHidden()
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    const inset = page.locator("[data-slot=sidebar-inset]")
    expect((await inset.boundingBox())!.width).toBe(size.width)
    // Cột lồng trong cột thì Chrome tính thiếu đầu bảng lặp lại ở mỗi tờ giấy, chân thẻ cuối trang bị cắt.
    await expect(inset).toHaveCSS("display", "block")
  })

test("in: nút nổi của khung chat không đè lên tin", async ({ page }) => {
  await open(page, "/docs/components/message-scroller")
  const floating = page.locator("[data-slot=message-scroller-button]")
  expect(await floating.count()).toBeGreaterThan(0)
  await print(page)
  for (const button of await floating.all()) await expect(button).toBeHidden()
})

test("in: mã trong docs xuống dòng, không bị cắt ở mép phải", async ({
  page,
}) => {
  await open(page, "/docs/components/code-block")
  const cut = () =>
    page
      .locator("main pre")
      .evaluateAll(
        (all) =>
          all.filter(
            (el) => el.checkVisibility() && el.scrollWidth - el.clientWidth > 2
          ).length
      )
  await print(page)
  expect(await cut()).toBe(0)
})

for (const [path, slot] of [
  ["/docs/components/chart", "chart-legend-row"],
  ["/docs/components/chip", "chip-group"],
  ["/docs/components/tag", "tag-group"],
] as const)
  test(`in: hàng cuộn ngang xuống dòng, hiện đủ mục: ${slot}`, async ({
    page,
  }) => {
    await open(page, path)
    const cut = () =>
      page
        .locator(`[data-slot=${slot}]`)
        .evaluateAll(
          (all) =>
            all.filter((el) => el.scrollWidth - el.clientWidth > 2).length
        )
    await expect.poll(cut).toBeGreaterThan(0)
    await print(page)
    expect(await cut()).toBe(0)
  })

test("in: hội thoại hiện hết, không có danh sách và ô soạn", async ({
  page,
}) => {
  await open(page, "/view/chat-01")
  const thread = page.locator("[data-slot=message-scroller-viewport]")
  // Tờ giấy thấp hơn hội thoại: phần còn lại sang trang sau, không nằm trong khung cuộn.
  await print(page, { width: PAPER.width, height: 400 })
  await expect(thread).toBeVisible()
  expect(
    await thread.evaluate((el) => el.scrollHeight - el.clientHeight)
  ).toBeLessThan(2)
  expect(
    await page.evaluate(() => document.documentElement.scrollHeight)
  ).toBeGreaterThan(500)
  await expect(
    page.getByRole("navigation", { name: "Conversations" })
  ).toBeHidden()
  await expect(page.getByRole("textbox")).toHaveCount(0)
})

test("in: khung nổi ở góc màn hình không in", async ({ page }) => {
  await open(page, "/docs/components/toast")
  await page
    .locator("main")
    .getByRole("button")
    .filter({ hasText: /\S/ })
    .first()
    .scrollIntoViewIfNeeded()
  await expect(page.locator("[data-slot=toaster]")).toHaveCount(1)
  await print(page)
  await expect(page.locator("[data-slot=toaster]")).toBeHidden()
  await expect(page.locator("[data-site]").first()).toBeHidden()
})

const SHEET =
  ":is([data-slot=dialog-content], [data-slot=alert-dialog-content], [data-slot=drawer-content])"

/** Khung mang `data-scan` và trang phía sau ra giấy thế nào. */
const onPaper = (page: Page) =>
  page.evaluate((sheet) => {
    const box = document.querySelector<HTMLElement>("[data-scan]")!
    const own = box.closest(sheet)
    const inside = [box, ...box.querySelectorAll<HTMLElement>("*")]
    return {
      isSheet: !!own && !own.classList.contains("print:hidden"),
      popup: box.checkVisibility(),
      page: document.querySelector("main")!.checkVisibility(),
      // Phần tử fixed bị vẽ lại ở mỗi tờ giấy. Lớp chặn bấm trong suốt của Base UI (role presentation) không vẽ gì.
      fixed: [
        ...document.querySelectorAll<HTMLElement>(
          "[data-base-ui-portal] :not([role=presentation])"
        ),
      ]
        .filter((el) => getComputedStyle(el).position === "fixed")
        // Điểm giữ focus, ô ẩn của form: rộng 1 px.
        .filter((el) => el.checkVisibility() && el.offsetWidth > 1)
        .map((el) => el.dataset.slot ?? el.tagName),
      cut: inside
        .filter((el) => /auto|scroll/.test(getComputedStyle(el).overflowY))
        .filter((el) => el.scrollHeight - el.clientHeight > 2)
        .map((el) => el.dataset.slot ?? el.tagName),
    }
  }, SHEET)

for (const name of POPUP_PAGES)
  test(`in: khung nổi đang mở không đè lên trang, hộp thoại và ngăn kéo in riêng: ${name}`, async ({
    page,
  }) => {
    test.slow()
    await eachPopup(page, name, async (_, label) => {
      const modal = await page
        .locator("[data-slot$=-overlay][data-open]")
        .count()
      await page.emulateMedia({ media: "print" })
      const { isSheet, ...seen } = await onPaper(page)
      await page.emulateMedia({ media: "screen" })
      expect(seen, label).toEqual({
        popup: isSheet,
        page: !(isSheet && modal),
        fixed: [],
        cut: [],
      })
    })
  })

for (const [name, path, button, slot] of [
  ["hộp thoại", "/docs/components/dialog", "Đổi tên", "dialog"],
  ["ngăn kéo", "/docs/components/drawer", "Sửa hồ sơ", "drawer"],
  ["ngăn kéo nhiều nấc", "/docs/components/drawer", "6 bình luận", "drawer"],
] as const)
  test(`in: ${name} dài hơn tờ giấy ra đủ nội dung`, async ({ page }) => {
    await open(page, path)
    await page
      .getByRole("button", { name: button, exact: true })
      .first()
      .click()
    const popup = page.locator(`[data-slot=${slot}-content]`)
    await settled(popup)
    await popup.locator(`[data-slot=${slot}-body]`).evaluate((el) => {
      for (let i = 0; i < 150; i++) {
        const line = document.createElement("p")
        line.textContent = `Dòng ${i}`
        el.append(line)
      }
    })
    const last = popup.getByText("Dòng 149", { exact: true })
    // Tính từ đầu trang: trang có thể đang cuộn.
    const bottom = (part: Locator) =>
      part.evaluate((el) => el.getBoundingClientRect().bottom + scrollY)
    await print(page)
    const end = await bottom(last)
    expect(end).toBeGreaterThan(PAPER.height * 1.5)
    expect(end).toBeLessThanOrEqual(await bottom(popup))
    expect(end).toBeLessThanOrEqual(
      await page.evaluate(() => document.documentElement.scrollHeight)
    )
    await expect(popup).toHaveCSS("position", /static|relative/)
  })

test("in: hộp thoại đang đóng thì in trang phía sau", async ({ page }) => {
  await open(page, "/docs/components/dialog")
  await page
    .getByRole("button", { name: "Đổi tên", exact: true })
    .first()
    .click()
  const popup = page.locator("[data-slot=dialog-content]")
  await settled(popup)
  // Nút "In" trong hộp thoại đóng nó rồi gọi window.print() ngay: khung còn đang mờ dần. Giữ nguyên lúc đó để xem.
  await page.evaluate(() => {
    const box = document.querySelector("[data-slot=dialog-content]")!
    new MutationObserver(() =>
      requestAnimationFrame(() => {
        if (!box.hasAttribute("data-closed")) return
        for (const run of box.getAnimations()) run.pause()
      })
    ).observe(box, { attributes: true })
  })
  await page.keyboard.press("Escape")
  await expect
    .poll(() =>
      popup.evaluate((el) =>
        el.getAnimations().map((run) => run.playState === "paused")
      )
    )
    .toContain(true)
  await page.emulateMedia({ media: "print" })
  expect(await popup.isVisible()).toBe(false)
  await expect(page.locator("main")).toBeVisible()
})

test("in: menu mở ở trình duyệt khoá trang bằng chiều cao vẫn ra đủ trang", async ({
  page,
}) => {
  await open(page, "/docs/components/menu")
  const height = () => page.evaluate(() => document.body.scrollHeight)
  await print(page)
  const full = await height()
  // Base UI khoá trang như thế này khi trình duyệt không có scrollbar-gutter (Safari trước 18.2).
  await page.evaluate(() => {
    document.documentElement.setAttribute("data-base-ui-scroll-locked", "")
    Object.assign(document.body.style, {
      position: "relative",
      height: "100dvh",
      width: "calc(100vw - 15px)",
      overflow: "hidden",
    })
  })
  expect(
    await page.evaluate(() => document.body.getBoundingClientRect().height)
  ).toBeCloseTo(full, 0)
})

for (const [name, path, slot, part] of [
  [
    "Timeline ngang",
    "/docs/components/timeline",
    "timeline",
    "[data-slot=timeline][data-orientation=horizontal]",
  ],
  ["bảng trong Typeset", "/typeset", "typeset", "[data-slot=typeset] table"],
] as const)
  test(`in: ${name} hiện đủ, không còn cuộn ngang`, async ({ page }) => {
    await open(page, path)
    const cut = () =>
      page.locator(`[data-slot=${slot}]`).evaluateAll((all) =>
        all
          .flatMap((el) => [el, ...el.querySelectorAll("*")])
          .filter((el) => /auto|scroll/.test(getComputedStyle(el).overflowX))
          .filter((el) => el.scrollWidth - el.clientWidth > 2)
          .map((el) => el.tagName)
      )
    // Thêm bước, thêm cột cho rộng hơn cả tờ giấy.
    await page
      .locator(part)
      .first()
      .evaluate((el) => {
        const rows = el instanceof HTMLTableElement ? [...el.rows] : [el]
        for (let i = 0; i < 12; i++)
          for (const row of rows)
            row.append(row.lastElementChild!.cloneNode(true))
      })
    expect((await cut()).length).toBeGreaterThan(0)
    await print(page)
    expect(await cut()).toEqual([])
  })

test("in: ô người dùng đã kéo thấp lại vẫn ra đủ chữ", async ({ page }) => {
  for (const [path, box] of [
    ["/docs/components/textarea", "textarea[data-slot=textarea]"],
    [
      "/docs/components/tag-input",
      "[data-slot=tag-input][data-layout=multi-line]",
    ],
    [
      "/docs/components/rich-text-editor",
      "[data-slot=rich-text-editor-content]",
    ],
  ] as const) {
    await open(page, path)
    const area = page.locator(box).filter({ visible: true }).first()
    await area.scrollIntoViewIfNeeded()
    if (path.endsWith("textarea"))
      await area.fill(Array.from({ length: 12 }, () => "một dòng").join("\n"))
    const hidden = () =>
      area.evaluate((el) => el.scrollHeight - el.clientHeight)
    // Kéo góc ô thì trình duyệt ghi chiều cao vào thuộc tính style.
    await area.evaluate((el) => {
      el.style.minHeight = "0"
      el.style.height = "24px"
    })
    expect(await hidden(), path).toBeGreaterThan(8)
    await print(page)
    expect(await hidden(), path).toBeLessThan(3)
  }
})

test("in: khung chia bỏ chiều cao thì mỗi vùng cao đủ nội dung", async ({
  page,
}) => {
  await open(page, "/docs/components/resizable")
  await print(page)
  const groups = page.locator("[data-slot=resizable-panel-group]")
  await groups.evaluateAll((all) =>
    all.forEach((el) => el.style.setProperty("height", "auto", "important"))
  )
  const low = await page
    .locator("[data-slot=resizable-panel]")
    .evaluateAll(
      (all) =>
        all.filter(
          (el) => el.checkVisibility() && el.scrollHeight - el.clientHeight > 2
        ).length
    )
  expect(low).toBe(0)
})

test("in: thanh chọn hàng của bảng không đè lên hàng nào", async ({ page }) => {
  await open(page, "/view/data-table-01")
  await page.getByRole("row").nth(2).getByRole("checkbox").click()
  const bar = page.locator("[data-slot=bulk-action-bar]")
  await expect(bar).toBeVisible()
  await print(page)
  await expect(bar).toBeHidden()
})

test("in: tiêu đề, nhãn của ô không đứng một mình cuối tờ", async ({
  page,
}) => {
  await open(page, "/docs/components/number-input")
  const breaks = (selector: string) =>
    page.locator(selector).evaluateAll((all) =>
      all
        .filter((el) => el.checkVisibility())
        .map((el) => {
          const s = getComputedStyle(el)
          return `${s.breakInside} ${s.breakAfter}`
        })
    )
  await print(page)
  const fields = await breaks("main [data-slot=field]")
  expect(fields.length).toBeGreaterThan(0)
  expect(new Set(fields)).toEqual(new Set(["avoid auto"]))
  const titles = await breaks("main :is(h2, h3)")
  expect(titles.length).toBeGreaterThan(0)
  expect(titles.filter((value) => !value.endsWith("avoid"))).toEqual([])
  // Tiêu đề có lời dẫn: cả nhóm đi cùng phần sau nó.
  const groups = await breaks(
    "main section > div:first-child:has(> :is(h2, h3))"
  )
  expect(new Set(groups)).toEqual(new Set(["avoid avoid"]))
})

test("in: hộp thoại mang print:hidden thì in trang, không ra tờ trắng", async ({
  page,
}) => {
  await open(page, "/docs/components/dialog")
  await page
    .getByRole("button", { name: "Đổi tên", exact: true })
    .first()
    .click()
  const popup = page.locator("[data-slot=dialog-content]")
  await settled(popup)
  await popup.evaluate((el) => el.classList.add("print:hidden"))
  await print(page)
  await expect(page.locator("main")).toBeVisible()
  await expect(popup).toBeHidden()
})

test("in: menu điều hướng trên điện thoại đang mở thì vẫn in trang", async ({
  page,
}) => {
  await open(page, "/view/dashboard-01")
  await page.setViewportSize({ width: 390, height: 844 })
  await page
    .getByRole("button", { name: /menu|navigation/i })
    .first()
    .click()
  const nav = page.locator("[data-slot=drawer-content]")
  await settled(nav)
  await print(page)
  await expect(nav).toBeHidden()
  await expect(page.locator("main [data-slot=card]").first()).toBeVisible()
})

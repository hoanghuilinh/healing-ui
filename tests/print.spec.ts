import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { eachPopup, POPUP_PAGES } from "./open-popups"
import { settled } from "./settled"
import {
  lostInFirefox,
  spillsInFirefox,
  stuckOnPaper,
  tornOnPaper,
} from "./stuck-on-paper"

// In trang ra giấy, lưu thành PDF: trình duyệt dàn lại trang theo bề rộng tờ giấy, ResizeObserver và sự kiện đổi cỡ đứng yên. Chrome có báo
// media query đổi, useMediaQuery của thư viện bỏ qua lần báo đó (nhóm "in xong" ở cuối tệp in thật để canh việc này).
// Giả lại đúng như vậy bằng media print và khung nhìn rộng bằng tờ giấy.

/** A4 dọc, lề 10 mm. */
const PAPER = { width: 718, height: 1047 }
const LANDSCAPE = { width: 1047, height: 718 }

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
    // Người nghe của trang nghỉ. Không chặn chính sự kiện: ở Firefox, lệnh đổi cỡ của Playwright cũng chờ sự kiện resize này.
    const paused = new WeakMap<object, EventListener>()
    for (const [target, name] of [
      [window, "resize"],
      [MediaQueryList.prototype, "change"],
    ] as const) {
      const { addEventListener: add, removeEventListener: remove } =
        target as EventTarget
      target.addEventListener = function (
        this: EventTarget,
        type: string,
        run: EventListenerOrEventListenerObject,
        options?: boolean | AddEventListenerOptions
      ) {
        if (type !== name) return add.call(this, type, run, options)
        const quiet =
          paused.get(run) ??
          ((event: Event) => {
            if (paper.onPaper) return
            if (typeof run === "function") run.call(event.currentTarget, event)
            else run.handleEvent(event)
          })
        paused.set(run, quiet)
        add.call(this, type, quiet, options)
      }
      target.removeEventListener = function (
        this: EventTarget,
        type: string,
        run: EventListenerOrEventListenerObject,
        options?: boolean | EventListenerOptions
      ) {
        const own = type === name && paused.get(run)
        remove.call(this, type, own || run, options)
      }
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
    // Trình duyệt báo ngay trước khi in, lúc trang còn ở bố cục màn hình. Đổi media bằng lệnh thì không báo.
    window.dispatchEvent(new Event("beforeprint"))
  })
  await page.setViewportSize(size)
  await page.emulateMedia({ media: "print" })
  // Nút, tab chuyển màu từ từ: chờ xong mới đọc. In thật thì trình duyệt lấy ngay màu cuối.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        // Hiệu ứng chạy theo cuộn (mép mờ của Scroll area) không bao giờ xong.
        .filter((a) => a.timeline === document.timeline)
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

// Khung nhiều cột chia nội dung bằng đúng bộ máy chia tờ giấy của trình duyệt, mà đo được từng phần nằm ở đâu: mỗi cột là một tờ.
test(
  "in: hàng tên cột của bảng không đứng một mình ở cuối tờ giấy",
  { tag: "@chromium" },
  async ({ page }) => {
    await open(page, "/docs/components/table")
    await print(page, LANDSCAPE)
    const tables = await page.evaluate(() => {
      const HEIGHT = 600
      const inUse = [
        ...document.querySelectorAll<HTMLTableElement>("main table"),
      ].filter((table) => table.tHead?.checkVisibility() && table.tBodies[0])
      return inUse.map((table) => {
        const { parentElement: home, nextSibling: next } = table
        const width = Math.ceil(table.getBoundingClientRect().width)
        const sheets = document.createElement("div")
        const above = document.createElement("div")
        sheets.style.cssText = `position: absolute; inset: 0 auto auto 0; width: ${3 * width}px; height: ${HEIGHT}px; columns: 3; column-gap: 0; column-fill: auto`
        document.body.append(sheets)
        sheets.append(above, table)
        const sheet = (row: HTMLTableRowElement) => {
          const text = document.createRange()
          text.selectNodeContents(row.cells[0])
          return Math.floor(text.getClientRects()[0].left / width) + 1
        }
        const head = new Set<number>()
        let alone = 0
        for (let top = HEIGHT - 160; top < HEIGHT; top += 4) {
          above.style.height = `${top}px`
          const own = sheet(table.tHead!.rows[0])
          head.add(own)
          if (own !== sheet(table.tBodies[0].rows[0])) alone++
        }
        home!.insertBefore(table, next)
        sheets.remove()
        return {
          name: table.caption?.textContent ?? "không có caption",
          alone,
          sheets: [...head],
        }
      })
    })
    expect(tables.length).toBeGreaterThan(5)
    for (const { name, alone, sheets } of tables) {
      expect(sheets, `${name}: có lúc ở tờ đầu, có lúc sang tờ sau`).toEqual([
        1, 2,
      ])
      expect(alone, `${name}: số vị trí tên cột đứng một mình`).toBe(0)
    }
  }
)

for (const [name, size] of [
  ["dọc", PAPER],
  ["ngang", LANDSCAPE],
] as const)
  test(
    `in: bảng so sánh gói: hàng không bị chia đôi, tên nhóm đi cùng hàng đầu: giấy ${name}`,
    { tag: "@chromium" },
    async ({ page }) => {
      for (const block of ["pricing-03", "pricing-20"]) {
        await open(page, `/view/${block}`)
        await print(page, size)
        const seen = await page.evaluate(({ width, height }) => {
          const sheets = document.createElement("div")
          const above = document.createElement("div")
          sheets.style.cssText = `position: absolute; inset: 0 auto auto 0; width: ${9 * width}px; height: ${height}px; columns: 9; column-gap: 0; column-fill: auto`
          document.body.append(sheets)
          sheets.append(above, document.getElementById("block")!)
          const sheet = (el: Element) =>
            Math.floor((el.getClientRects()[0].left + 1) / width) + 1
          const tables = [...document.querySelectorAll("table")].filter(
            (table) => table.checkVisibility()
          )
          const rows = tables.flatMap((table) =>
            [...table.rows].filter((row) => row.parentElement !== table.tHead)
          )
          const groups = rows.filter((row) =>
            row.querySelector("[scope=rowgroup]")
          )
          const cut = new Set<string>()
          const parted = new Set<string>()
          const nameless = new Set<number>()
          const last = new Set<number>()
          for (let top = 0; top < height; top += 53) {
            above.style.height = `${top}px`
            last.add(sheet(rows.at(-1)!))
            for (const row of rows)
              if (row.getClientRects().length > 1)
                cut.add(row.cells[0].innerText.trim())
            for (const table of tables)
              if (
                table.tHead &&
                table.tHead.getClientRects().length !==
                  new Set(rows.map(sheet)).size
              )
                nameless.add(top)
            for (const group of groups)
              if (sheet(group) !== sheet(group.nextElementSibling!))
                parted.add(group.innerText.trim())
          }
          return {
            rows: rows.length,
            groups: groups.length,
            moved: last.size,
            cut: [...cut],
            parted: [...parted],
            nameless: [...nameless],
          }
        }, size)
        expect(seen.rows, block).toBeGreaterThan(20)
        expect(seen.groups, block).toBeGreaterThan(1)
        expect(seen.moved, `${block}: hàng cuối có lúc sang tờ khác`).toBe(2)
        expect(seen.cut, `${block}: hàng bị chia đôi`).toEqual([])
        expect(seen.parted, `${block}: tên nhóm rời hàng đầu`).toEqual([])
        // Bảng nhiều cột (giấy ngang): tên gói lặp lại ở mỗi tờ. Hàng này cao quá một phần tư tờ thì Chrome không lặp.
        expect(seen.nameless, `${block}: có tờ thiếu tên gói`).toEqual([])
      }
    }
  )

for (const [name, size] of [
  ["dọc", PAPER],
  ["ngang", LANDSCAPE],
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
  // Đầu một khối trong trang thiết lập, nhãn của nhóm ô trong biểu mẫu.
  for (const [path, part] of [
    ["/view/settings-01", "[data-slot=section-header]"],
    ["/view/form-section-01", "[data-slot=section-label]"],
  ] as const) {
    await open(page, path)
    await print(page)
    const heads = await breaks(part)
    expect(heads.length, path).toBeGreaterThan(0)
    expect(new Set(heads), path).toEqual(new Set(["avoid avoid"]))
  }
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

for (const [path, item] of [
  ["/docs/components/carousel", "[data-slot=carousel-item]"],
  ["/view/blog-23", "[data-slot=carousel-item]"],
  ["/view/blog-24", "[data-slot=carousel-item]"],
  ["/view/blog-post-02", "[data-slot=carousel-item]"],
  ["/view/testimonial-06", "[data-slot=carousel-item]"],
  ["/view/team-08", "[data-slot=team-carousel-member]"],
  ["/view/team-12", "[data-slot=team-glass-carousel-member]"],
  ["/view/testimonial-14", "[data-slot=testimonial-glass-cards] li"],
  ["/view/testimonial-16", "[data-slot=testimonial-case-study]"],
] as const)
  test(`in: băng chuyền hiện mọi thẻ, xếp xuống dòng, không còn nút: ${path}`, async ({
    page,
  }) => {
    await open(page, path)
    const items = page.locator(item)
    expect(await items.count()).toBeGreaterThan(1)
    // Nút lùi, tới, hay (testimonial-06) chỉ có dãy chấm.
    const controls = page
      .locator("body")
      .getByRole("button", { name: /previous|next|trước|sau|slide/i })
    expect(await controls.count()).toBeGreaterThan(0)
    await print(page)
    expect(
      await items.evaluateAll((all, width) => {
        const wrong: string[] = []
        const boxes = all.map((el) => el.getBoundingClientRect())
        all.forEach((el, i) => {
          const box = boxes[i]
          if (box.left < -1 || box.right > width + 1) wrong.push(`${i} tràn`)
          if (getComputedStyle(el).breakInside !== "avoid")
            wrong.push(`${i} bị chia đôi`)
          for (let up = el.parentElement; up; up = up.parentElement) {
            const s = getComputedStyle(up)
            const frame = up.getBoundingClientRect()
            if (s.overflowX !== "visible" && box.right > frame.right + 1)
              wrong.push(`${i} bị cắt`)
          }
          boxes.slice(0, i).forEach((other, k) => {
            const x =
              Math.min(box.right, other.right) - Math.max(box.left, other.left)
            const y =
              Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top)
            if (x > 1 && y > 1) wrong.push(`${i} đè ${k}`)
          })
        })
        return wrong
      }, PAPER.width)
    ).toEqual([])
    await expect(controls).toHaveCount(0)
  })

for (const [path, part] of [
  ["/view/blog-08", "h2"],
  ["/view/blog-16", "h2"],
  ["/view/testimonial-13", "blockquote"],
  ["/view/testimonial-15", "figcaption"],
  ["/view/metrics-05", "li p"],
] as const)
  test(`in: phần điện thoại giấu đi vẫn ra giấy đủ: ${path}`, async ({
    page,
  }) => {
    await open(page, path)
    const parts = page.locator(part).filter({ visible: true })
    const wide = await parts.count()
    expect(wide).toBeGreaterThan(3)
    await print(page)
    // Tờ A4 dọc hẹp hơn 768 px nên theo bố cục điện thoại.
    await expect(parts).toHaveCount(wide)
    await expect(page.getByRole("button", { name: "Load more" })).toHaveCount(
      path.startsWith("/view/blog") ? 1 : 0
    )
  })

test("in: lời khách chỉ mở khi rê chuột thì trên giấy luôn mở", async ({
  page,
}) => {
  for (const path of ["/view/testimonial-14", "/view/testimonial-15"]) {
    await open(page, path)
    const low = () =>
      page
        .locator("blockquote")
        .evaluateAll(
          (all) =>
            all.filter((el) => el.checkVisibility() && el.clientHeight < 20)
              .length
        )
    expect(await low(), path).toBeGreaterThan(0)
    await print(page)
    expect(await low(), path).toBe(0)
  }
})

// Mỗi dòng: phần không được chia đôi giữa hai tờ, hay phải đi cùng phần đứng sau.
for (const [name, path, part, property] of [
  ["biểu đồ và chú thích", "/charts", "main figure", "break-inside"],
  [
    "hàng của bảng API",
    "/docs/components/button",
    "main table[role=table] tbody tr",
    "break-inside",
  ],
  [
    "ảnh trong bài viết",
    "/view/blog-post-01",
    "article figure",
    "break-inside",
  ],
  [
    "ảnh, lời trích trong bài viết",
    "/view/blog-post-12",
    "article figure",
    "break-inside",
  ],
  ["tiêu đề trong bài viết", "/view/blog-post-07", "article h2", "break-after"],
  [
    "hình màn hình",
    "/view/features-15",
    "[data-slot=screen-mockup]",
    "break-inside",
  ],
  [
    "hình laptop",
    "/view/features-11",
    "[data-slot=laptop-mockup]",
    "break-inside",
  ],
  [
    "khung hình điện thoại",
    "/view/hero-15",
    "div:has(> [data-slot=iphone-mockup])",
    "break-inside",
  ],
] as const)
  test(`in: ${name} không bị tách giữa hai tờ`, async ({ page }) => {
    await open(page, path)
    await print(page)
    const values = await page
      .locator(part)
      .evaluateAll(
        (all, property) =>
          all
            .filter((el) => el.checkVisibility())
            .map((el) => getComputedStyle(el).getPropertyValue(property)),
        property
      )
    expect(values.length).toBeGreaterThan(0)
    expect(new Set(values)).toEqual(new Set(["avoid"]))
  })

// Khung không bị chia đôi mà có phần nhô ra ngoài: khung sang tờ mới thì phần nhô rớt lại ở cuối tờ trước. Chỗ nhô phải nằm trong hộp của khung
// (viền trong suốt), hoặc trong lề trên của ô lưới.
for (const [name, path, frame, part] of [
  [
    "thẻ ngân hàng",
    "/view/features-23",
    "[data-slot=credit-card-stage]",
    "[data-slot=credit-card]",
  ],
  [
    "thẻ ngân hàng ở hero",
    "/view/hero-26",
    "[data-slot=hero-card-stage]",
    "[data-slot=credit-card]",
  ],
  [
    "đồng hồ tròn dưới biểu đồ",
    "/view/hero-20",
    "div:has(> [data-slot=gauge-card])",
    "[data-slot=gauge-card]",
  ],
  [
    "đồng hồ tròn dưới biểu đồ đường",
    "/view/features-22",
    "div[aria-hidden=true]:has(> div.absolute.rounded-full)",
    ":scope > div",
  ],
  [
    "chú thích trên thẻ giá",
    "/view/pricing-05",
    "li:has(> p.absolute)",
    "p.absolute",
  ],
  [
    "icon trên thẻ giá",
    "/view/pricing-08",
    "li:has([data-slot=featured-icon])",
    "[data-slot=featured-icon]",
  ],
] as const)
  test(`in: phần nhô ra ngoài khung đi cùng tờ với khung: ${name}`, async ({
    page,
  }) => {
    await open(page, path)
    /** Số px nhô ra khỏi khung (kể cả lề trên) của phần nhô nhiều nhất. */
    const over = () =>
      page
        .locator(frame)
        .filter({ visible: true })
        .evaluateAll(
          (all, part) =>
            all.map((el) => {
              const box = el.getBoundingClientRect()
              const top = box.top - parseFloat(getComputedStyle(el).marginTop)
              return Math.max(
                ...[...el.querySelectorAll(part)]
                  // Bản cho màn rộng nằm cạnh bản điện thoại, đang ẩn.
                  .filter((child) => child.checkVisibility())
                  .map((child) => {
                    const c = child.getBoundingClientRect()
                    return Math.max(top - c.top, c.bottom - box.bottom)
                  })
              )
            }),
          part
        )
    await page.setViewportSize(PAPER)
    const screen = await over()
    expect(screen.length).toBeGreaterThan(0)
    expect(Math.max(...screen)).toBeGreaterThan(4)
    await print(page)
    expect(Math.max(...(await over()))).toBeLessThanOrEqual(1)
  })

// Firefox không chia được khung flex, grid có overflow hidden hay auto sang hai tờ: nó cắt ngang dòng chữ.
for (const [slug, slots] of [
  ["card", ["card"]],
  ["scroll-area", ["scroll-area"]],
  ["list", ["list"]],
  ["message-scroller", ["message-scroller"]],
  ["bubble", ["bubble-body"]],
  ["resizable", ["resizable-panel-group"]],
  ["code-block", ["code-block", "code-block-content", "code-block-tabs"]],
  ["event-calendar", ["event-calendar"]],
] as const)
  test(`in: khung bo góc vẫn chia được sang tờ sau: ${slug}`, async ({
    page,
  }) => {
    await open(page, `/docs/components/${slug}`)
    const frames = page.locator(
      slots.map((slot) => `main [data-slot=${slot}]`).join(", ")
    )
    const solid = () =>
      frames.evaluateAll(
        (all) =>
          all.filter((el) => {
            const s = getComputedStyle(el)
            return (
              el.checkVisibility() &&
              /flex|grid/.test(s.display) &&
              !/visible|clip/.test(s.overflowY)
            )
          }).length
      )
    expect(await solid()).toBeGreaterThan(0)
    await print(page)
    expect(await solid()).toBe(0)
  })

test("in: danh sách sự kiện của lịch dài hơn một tờ không bị cắt ngang", async ({
  page,
}) => {
  await open(page, "/docs/components/event-calendar")
  const item = page
    .locator("main [data-slot=event-calendar-agenda-item]")
    .filter({ visible: true })
    .first()
  // Lưới dài hơn một tờ thì Firefox cắt hàng ở mép tờ: trên giấy không còn lưới nào bọc sự kiện.
  const grids = () =>
    item.evaluate((el) => {
      let count = 0
      const calendar = el.closest("[data-slot=event-calendar]")
      for (let up = el.parentElement!; up !== calendar; up = up.parentElement!)
        if (/grid/.test(getComputedStyle(up).display)) count += 1
      return count
    })
  expect(await grids()).toBeGreaterThan(0)
  await print(page)
  expect(await grids()).toBe(0)
  await expect(item.locator("xpath=..")).toHaveCSS("break-inside", "avoid")
  // Lịch cao theo nội dung thì không giấu gì: không cần print:h-auto vẫn chia được sang tờ sau.
  await expect(
    item.locator("xpath=ancestor::*[@data-slot='event-calendar']")
  ).toHaveCSS("break-inside", "auto")
})

// Lưới nhiều hàng là con trực tiếp của cột flex: khi lưới sang tờ sau, Firefox vẫn đặt phần đứng sau ở chỗ cũ, đè lên thẻ cuối.
for (const [name, blocks] of [
  ["blog", "blog-01 blog-05 blog-07 blog-08 blog-10 blog-11 blog-14"],
  ["blog có một hàng thẻ", "blog-18 blog-19 blog-21 testimonial-15"],
  ["liên hệ, hỏi đáp", "contact-13 contact-20 contact-28 faq-05 faq-06 faq-07"],
  [
    "giới thiệu tính năng",
    "features-11 features-15 features-16 features-17 features-18 features-26",
  ],
  ["thẻ tab, số liệu", "features-31 features-35 features-38 metrics-07"],
] as const)
  test(`in: phần đứng sau lưới thẻ không đè lên thẻ cuối: ${name}`, async ({
    page,
  }) => {
    test.slow()
    const found: string[] = []
    for (const block of blocks.split(" ")) {
      await open(page, `/view/${block}`)
      await print(page)
      const bad = await page.locator("body *").evaluateAll((all) =>
        all
          .filter((el) => {
            // Con trực tiếp của shadow root (nextjs-portal) không có phần tử cha.
            if (!el.parentElement) return false
            const parent = getComputedStyle(el.parentElement)
            if (getComputedStyle(el).display !== "grid") return false
            if (!/flex/.test(parent.display)) return false
            if (parent.flexDirection !== "column") return false
            const box = el.getBoundingClientRect()
            const rows = new Set(
              [...el.children].map((c) =>
                Math.round(c.getBoundingClientRect().top)
              )
            )
            if (rows.size < 2 || box.height < 160) return false
            return [...el.parentElement.children].some(
              (next) =>
                next !== el &&
                next.getBoundingClientRect().height > 0 &&
                next.getBoundingClientRect().top >= box.bottom - 1
            )
          })
          .map((el) => el.className)
      )
      for (const grid of bad) found.push(`${block}: ${grid}`)
    }
    expect(found).toEqual([])
  })

test("in: Firefox được thêm một phần tử rộng hơn tờ giấy để container query có hiệu lực", async ({
  page,
  browserName,
}) => {
  await open(page, "/view/form-section-01")
  await print(page)
  const [content, width] = await page.evaluate(() => {
    const s = getComputedStyle(document.documentElement, "::after")
    return [s.content, parseFloat(s.width)] as const
  })
  if (browserName === "firefox")
    expect(width).toBe(
      await page.evaluate(() => document.documentElement.clientWidth + 3)
    )
  else expect(content).toBe("none")
  // Trình duyệt khác: không thêm gì, trang không rộng hơn tờ giấy.
  if (browserName !== "firefox")
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(PAPER.width)
})

test("in: hình máy trong thư mẫu không làm cả trang co lại", async ({
  page,
}) => {
  for (const [path, frame] of [
    ["/view/email-template-08", "div:has(> [data-slot=laptop-mockup])"],
    [
      "/view/email-template-10",
      "div:has(> div > div > [data-slot=iphone-mockup])",
    ],
  ] as const) {
    await open(page, path)
    await print(page)
    // Chrome tính cả các lớp absolute chưa thu nhỏ của hình máy là tràn tờ giấy.
    await expect(page.locator(frame).first()).toHaveCSS("contain", "size")
  }
})

const SCROLLERS = [
  ["message-scroller", "[data-slot=message-scroller-viewport]"],
  ["scroll-area", "[data-slot=scroll-area-viewport]"],
  ["event-calendar", "[data-slot=event-calendar-time-grid] .overflow-y-auto"],
] as const

/** Vùng cuộn đầu tiên của trang, đã cuộn tới giữa. Phần tử nằm gần mép trên của nó mang `data-scan`. */
async function halfway(page: Page, part: string) {
  const box = page.locator(`main ${part}`).filter({ visible: true }).first()
  await box.evaluate((el) => {
    el.scrollTop = Math.round((el.scrollHeight - el.clientHeight) / 2)
  })
  // Khung chat xem lại chỗ đọc sau mỗi lần cuộn.
  await page.waitForTimeout(300)
  await box.evaluate((el) => {
    const top = el.getBoundingClientRect().top
    const near = [...el.querySelectorAll("*")].find(
      (child) =>
        !child.closest("svg") &&
        child.childElementCount === 0 &&
        child.checkVisibility() &&
        child.getBoundingClientRect().top > top + 8
    )
    near!.setAttribute("data-scan", "")
  })
  return box
}

const offset = (box: Locator) =>
  box.evaluate((el) =>
    Math.round(
      el.querySelector("[data-scan]")!.getBoundingClientRect().top -
        el.getBoundingClientRect().top
    )
  )

for (const [slug, part] of SCROLLERS)
  test(`in: vùng cuộn ra đúng phần đang thấy, khung giữ nguyên một khối: ${slug}`, async ({
    page,
  }) => {
    await open(page, `/docs/components/${slug}`)
    const box = await halfway(page, part)
    const screen = await offset(box)
    // Tờ giấy rộng bằng màn hình: chữ không ngắt dòng lại, nên vị trí phải bằng nhau.
    await print(page, { width: 1280, height: 720 })
    expect(Math.abs((await offset(box)) - screen)).toBeLessThanOrEqual(1)
    // Khung cuộn vắt qua hai tờ thì Chrome xé nội dung trước, trừ phần đã cuộn sau, nên trên giấy không được là khung cuộn.
    await expect(box).toHaveCSS("overflow-y", "clip")
    await expect(
      box.locator("xpath=ancestor::*[contains(@class, 'print-frame ')][1]")
    ).toHaveCSS("break-inside", "avoid")
  })

test("in: vùng đang cuộn ngang ra đúng phần đang thấy", async ({ page }) => {
  await open(page, "/docs/components/scroll-area")
  const box = page.locator("main [data-slot=scroll-area-viewport]")
  const places = () =>
    box.evaluateAll((all) =>
      all
        .filter((el) => el.scrollWidth > el.clientWidth + 20)
        .map((el) => {
          const child = [...el.querySelectorAll("*")].at(-1)!
          return Math.round(
            child.getBoundingClientRect().left - el.getBoundingClientRect().left
          )
        })
    )
  const start = await places()
  expect(start.length).toBeGreaterThan(0)
  await box.evaluateAll((all) => {
    for (const el of all)
      el.scrollLeft = Math.round((el.scrollWidth - el.clientWidth) * 0.6)
  })
  const screen = await places()
  expect(screen).not.toEqual(start)
  await print(page, { width: 1280, height: 720 })
  const paper = await places()
  expect(paper).toHaveLength(screen.length)
  for (const [index, left] of paper.entries())
    expect(Math.abs(left - screen[index])).toBeLessThanOrEqual(1)
})

for (const [slug, part] of SCROLLERS)
  test(`in: khung bọc có print:h-auto thì vùng cuộn in hết nội dung: ${slug}`, async ({
    page,
  }) => {
    await open(page, `/docs/components/${slug}`)
    const box = await halfway(page, part)
    const root = box.locator(
      "xpath=ancestor::*[contains(@class, 'print-frame ')][1]"
    )
    await root.evaluate((el) => el.parentElement!.classList.add("print:h-auto"))
    const full = await box.evaluate((el) => el.scrollHeight)
    await print(page, { width: 1280, height: 720 })
    const height = await box.evaluate((el) => el.getBoundingClientRect().height)
    expect(height).toBeGreaterThanOrEqual(full - 1)
    // Từ dòng đầu, không phải từ chỗ đã cuộn; và khung bo góc cao theo.
    expect(
      await box.evaluate((el) => {
        const first = [...el.children].find((child) => child.checkVisibility())!
        return Math.round(
          first.getBoundingClientRect().top - el.getBoundingClientRect().top
        )
      })
    ).toBeGreaterThanOrEqual(0)
    expect(
      await root.evaluate((el) => el.getBoundingClientRect().height)
    ).toBeGreaterThanOrEqual(height)
  })

test("in: khung cắt, khung cuộn tự dựng có print:h-auto thì cao đủ nội dung", async ({
  page,
}) => {
  await open(page, "/docs/components/scroll-area")
  const kinds = [
    "overflow-hidden",
    "overflow-y-auto",
    "overflow-y-auto print:overflow-visible",
  ]
  await page.evaluate((list) => {
    for (const kind of list) {
      const frame = document.createElement("div")
      frame.className = `h-72 print:h-auto ${kind}`
      frame.dataset.frame = kind
      for (let i = 0; i < 40; i += 1) {
        const line = document.createElement("p")
        line.textContent = `Dòng ${i}`
        frame.append(line)
      }
      document.querySelector("main")!.prepend(frame)
    }
  }, kinds)
  const read = () =>
    page.locator("[data-frame]").evaluateAll((all) =>
      all.map((el) => ({
        kind: (el as HTMLElement).dataset.frame,
        overflow: getComputedStyle(el).overflowY,
        whole: el.scrollHeight - el.clientHeight < 1,
      }))
    )
  expect((await read()).map((frame) => frame.whole)).toEqual([
    false,
    false,
    false,
  ])
  await print(page)
  // Còn là khung cắt hay khung cuộn thì Chrome bỏ mấy dòng cuối ở mép tờ, và in xong thì đưa chỗ đang cuộn về đầu.
  expect(await read()).toEqual([
    { kind: kinds[2], overflow: "visible", whole: true },
    { kind: kinds[1], overflow: "clip", whole: true },
    { kind: kinds[0], overflow: "clip", whole: true },
  ])
})

test("in: lịch tháng: hàng đầu đi cùng lưới ngày, không tuần nào bị chia đôi", async ({
  page,
}) => {
  await open(page, "/docs/components/event-calendar")
  await print(page)
  const calendar = page
    .locator("[data-slot=event-calendar][data-view=month]")
    .first()
  const breaks = (part: string) =>
    calendar.locator(part).evaluateAll((all) => [
      ...new Set(
        all.map((el) => {
          const s = getComputedStyle(el)
          return `${s.breakInside} ${s.breakAfter}`
        })
      ),
    ])
  // Chỉ có break-after thì Chrome vẫn xé đôi chính hàng đầu.
  expect(await breaks("header")).toEqual(["avoid avoid"])
  expect(await breaks("tbody td")).toEqual(["avoid auto"])
})

for (const view of ["week", "day"])
  test(`in: lưới giờ của lịch xếp thành hàng flex, cột vẫn thẳng với tên ngày: ${view}`, async ({
    page,
  }) => {
    await open(page, "/docs/components/event-calendar")
    await print(page, LANDSCAPE)
    const calendar = page
      .locator(`[data-slot=event-calendar][data-view=${view}]`)
      .first()
    const found = await calendar.evaluate((root) => {
      const hours = root.querySelector("[role=region] > div")!
      const lefts = (row: Element) =>
        [...row.children]
          .filter(
            (el) =>
              el.checkVisibility() &&
              getComputedStyle(el).position !== "absolute"
          )
          .map((el) => el.getBoundingClientRect())
          .map((box) => [box.left, box.right])
      // Hàng cả ngày luôn có đủ cột giờ và các cột ngày; ở lịch ngày, hàng tên ngày không in.
      const days = [
        ...root.querySelectorAll("[data-slot=event-calendar-time-grid] *"),
      ].find(
        (el) =>
          el !== hours &&
          getComputedStyle(el).display === "grid" &&
          el.checkVisibility() &&
          !hours.contains(el)
      )!
      const [a, b] = [lefts(hours), lefts(days)]
      return {
        display: getComputedStyle(hours).display,
        columns: [a.length, b.length],
        apart: Math.max(
          ...a.flatMap((edges, i) =>
            edges.map((x, side) => Math.abs(x - (b[i]?.[side] ?? Infinity)))
          )
        ),
      }
    })
    // Firefox đẩy cả lưới một hàng sang tờ sau khi phần còn lại của tờ không đủ: khung đóng chỉ còn in ra khoảng trống.
    expect(found.display).toBe("flex")
    const count = view === "week" ? 8 : 2
    expect(found.columns).toEqual([count, count])
    expect(found.apart).toBeLessThan(1.5)
  })

test("in: khung ảnh có chữ của block nằm trọn trong một tờ giấy ngang", async ({
  page,
}) => {
  test.slow()
  for (const [name, part] of [
    ["testimonial-07", "div.bg-primary-solid"],
    ["testimonial-08", "div.bg-primary-solid"],
    ["cta-20", "[data-slot=quote-image]"],
    ["cta-21", "[data-slot=quote-image]"],
    ["cta-22", "[data-slot=quote-image]"],
    ["cta-23", "[data-slot=quote-image]"],
    ["content-07", "figure"],
  ] as const) {
    await open(page, `/view/${name}`)
    await print(page, LANDSCAPE)
    const box = page.locator(`#block ${part}`).first()
    expect.soft((await box.boundingBox())!.height, name).toBeCloseTo(560, 0)
    await expect.soft(box, name).toHaveCSS("break-inside", "avoid")
  }
})

test("in: lề dưới của block không thành tờ trắng trên giấy ngang", async ({
  page,
}) => {
  test.slow()
  // Lề dưới không vừa phần còn lại của tờ thì sang cả tờ sau. Các block này bớt lề thì vừa một tờ.
  for (const name of [
    "content-01",
    "cta-08",
    "cta-12",
    "cta-17",
    "cta-21",
    "cta-23",
    "log-in-09",
    "log-in-13",
    "log-in-14",
    "newsletter-06",
    "newsletter-10",
    "pricing-04",
    "pricing-08",
    "sign-up-07",
    "sign-up-12",
    "sign-up-14",
    "sign-up-15",
    "sign-up-16",
    "testimonial-08",
    "testimonial-09",
  ]) {
    await open(page, `/view/${name}`)
    await print(page, LANDSCAPE)
    expect
      .soft((await page.locator("#block").boundingBox())!.height, name)
      .toBeLessThanOrEqual(LANDSCAPE.height)
  }
})

test("in: hình máy vẽ bằng thẻ div là một khối liền, không bị chia đôi", async ({
  page,
}) => {
  for (const [path, slot] of [
    ["/view/features-15", "screen-mockup"],
    ["/view/features-11", "laptop-mockup"],
    ["/view/hero-15", "iphone-mockup"],
  ] as const) {
    await open(page, path)
    await print(page)
    // Riêng break-inside: avoid thì Chrome vẫn chia hình đã thu nhỏ.
    const device = page
      .locator(`[data-slot=${slot}]`)
      .filter({ visible: true })
      .first()
    await expect(device).toHaveCSS("contain", "size")
  }
})

test("in: thẻ nằm trọn trong một tờ, thẻ chứa bảng thì chia được", async ({
  page,
}) => {
  const values = () =>
    page
      .locator("[data-slot=card]")
      .filter({ visible: true })
      .evaluateAll((all) => [
        ...new Set(all.map((el) => getComputedStyle(el).breakInside)),
      ])
  await open(page, "/view/metric-card-01")
  await print(page)
  expect(await values()).toEqual(["avoid"])
  await open(page, "/view/data-table-01")
  await print(page)
  expect(await values()).toEqual(["auto"])
})

for (const [name, size, pages] of [
  [
    "component nhỏ",
    PAPER,
    "/docs/components/badge /docs/components/badge-group /docs/components/bar-list /docs/components/count-badge /docs/components/icon-button-group /docs/components/inline-field /docs/components/kbd /docs/components/progress /docs/components/search-bar /docs/components/segmented-control /docs/components/switch /docs/components/time-slot",
  ],
  [
    "chỗ đặt ảnh, logo của block",
    PAPER,
    "blog-05 blog-post-05 careers-04 contact-15 cta-16 email-template-03 email-template-05 faq-08 hero-01 log-in-05 metrics-08 sign-up-17 testimonial-04",
  ],
  [
    "chỗ đặt ảnh, logo của block trên giấy ngang",
    LANDSCAPE,
    "blog-16 blog-post-10 email-template-05 log-in-07 sign-up-18",
  ],
] as const)
  test(
    `in: hộp nhỏ không bị xé đôi ở mép tờ: ${name}`,
    { tag: "@chromium" },
    async ({ page }) => {
      test.slow()
      const found: string[] = []
      for (const item of pages.split(" ")) {
        const path = item.startsWith("/") ? item : `/view/${item}`
        await open(page, path)
        await print(page, size)
        // Trang docs giữ cả ví dụ trong một tờ: gỡ ra để thử đúng component, như khi nó đứng trong trang của người dùng.
        await page.addStyleTag({
          content:
            "main section > :not([data-slot], pre) { break-inside: auto !important }",
        })
        const { boxes, torn } = await tornOnPaper(
          page,
          size,
          path.startsWith("/docs")
            ? { tallest: 60, within: "[data-slot]" }
            : { tallest: 400 }
        )
        expect(boxes, path).toBeGreaterThan(3)
        for (const box of torn) found.push(`${path}: ${box}`)
      }
      expect(found).toEqual([])
    }
  )

// Dòng chữ rơi trúng mép tờ thì sang tờ sau, khung phải cao thêm. Khung không cao thêm được thì phần đứng sau đè lên dòng cuối.
for (const [name, size, pages] of [
  [
    "ô đăng ký, biểu mẫu",
    PAPER,
    "blog-04 blog-05 newsletter-02 not-found-03 not-found-07 hero-01 hero-02 hero-19 inline-cta-01 contact-02 contact-13 form-section-01 log-in-01 sign-up-04",
  ],
  [
    "thẻ, cột chữ",
    PAPER,
    "dashboard-01 metric-card-01 metric-card-07 metric-card-09 testimonial-08 testimonial-12 blog-12 footer-07 metrics-02 contact-17 features-07 features-22 features-30 blog-post-07",
  ],
  [
    "giấy ngang",
    LANDSCAPE,
    "dashboard-01 pricing-01 pricing-02 team-13 not-found-12 log-in-14 cta-06 cta-20 metrics-06 blog-06 hero-20 settings-01",
  ],
  [
    "trang docs",
    PAPER,
    "/docs/components/button /docs/components/avatar /docs/components/tabs /docs/components/message-scroller /docs/components/code-block /docs/colors /docs/rtl",
  ],
] as const)
  test(
    `in: khung vắt qua hai tờ cao thêm được: ${name}`,
    { tag: "@chromium" },
    async ({ page }) => {
      test.slow()
      const found: string[] = []
      for (const item of pages.split(" ")) {
        const path = item.startsWith("/") ? item : `/view/${item}`
        await open(page, path)
        await print(page, size)
        for (const frame of [
          ...(await stuckOnPaper(page, size.height)),
          ...(await lostInFirefox(page, size.height)),
        ])
          found.push(`${path}: ${frame}`)
      }
      expect(found).toEqual([])
    }
  )

test("in: ví dụ dài hơn một tờ trong trang docs không bị Firefox bỏ mất phần sau", async ({
  page,
}) => {
  const found: string[] = []
  for (const slug of ["event-calendar", "carousel", "card"]) {
    await open(page, `/docs/components/${slug}`)
    await print(page)
    for (const part of await lostInFirefox(page, PAPER.height))
      found.push(`${slug}: ${part}`)
  }
  expect(found).toEqual([])
})

// Từ đây là lần in thật: chỉ Chromium có lệnh in ra PDF. In xong, màn hình phải y như trước lúc in.
// Firefox chia cả phần vẽ đang bị khung che sang tờ sau, thành tờ trắng ở cuối.
for (const [name, size] of [
  ["giấy dọc", PAPER],
  ["giấy ngang", LANDSCAPE],
] as const)
  test(`in: hình máy, hoạ tiết nền bị khung che không làm Firefox in thừa tờ trắng: ${name}`, async ({
    page,
  }) => {
    test.slow()
    const found: string[] = []
    for (const block of "cta-07 cta-09 features-18 features-19 features-20 features-28 features-30 hero-05 hero-07 hero-15 hero-29 newsletter-10 not-found-03 not-found-06 not-found-07".split(
      " "
    )) {
      await open(page, `/view/${block}`)
      await print(page, size)
      for (const part of await spillsInFirefox(page))
        found.push(`${block}: ${part}`)
    }
    expect(found).toEqual([])
  })

test.describe("in xong", { tag: "@chromium" }, () => {
  /** In ra PDF, rồi chờ trang xử lý xong các sự kiện của lần in. Trả về số tờ. */
  async function printForReal(page: Page, landscape = false) {
    // open() đặt cứng media là màn hình: còn đặt thì tờ giấy cũng ra theo màn hình.
    await page.emulateMedia({ media: null })
    await page.evaluate(() => {
      const printed = new Promise((done) =>
        window.addEventListener("afterprint", () => setTimeout(done, 300), {
          once: true,
        })
      )
      Object.assign(window, { printed })
    })
    const pdf = await page.pdf({ format: "A4", landscape })
    await page.evaluate(
      () => (window as unknown as { printed: Promise<void> }).printed
    )
    return pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length
  }

  for (const [name, landscape, blocks] of [
    ["giấy dọc", false, "app-shell-01 log-in-01 not-found-07 sign-up-16"],
    ["giấy ngang", true, "not-found-07 not-found-12"],
  ] as const)
    test(`trang cao bằng màn hình có thêm thanh đầu trang thì không ra thêm tờ trắng: ${name}`, async ({
      page,
    }) => {
      for (const block of blocks.split(" ")) {
        await open(page, `/view/${block}`)
        await page.evaluate(() => {
          const bar = document.createElement("div")
          bar.style.height = "80px"
          document.body.prepend(bar)
        })
        expect(await printForReal(page, landscape), block).toBe(1)
      }
    })

  for (const view of ["agenda", "month"])
    test(`khung để nguyên mà phần khuất rất dài thì không ra thêm tờ trắng: ${view}`, async ({
      page,
    }) => {
      await open(page, "/docs/components/event-calendar")
      await page.evaluate((name) => {
        const calendar = document.querySelector(
          `[data-slot=event-calendar][data-view=${name}]`
        )!
        const frame = document.createElement("div")
        frame.style.height = "720px"
        frame.append(calendar)
        // Chỉ còn khung này trong trang, đứng gần cuối tờ giấy.
        for (const el of document.body.children)
          if (el instanceof HTMLElement) el.style.display = "none"
        document.body.append(frame)
        // Danh sách của docs ngắn: chép thêm cho dài hơn hai tờ.
        const row = calendar.querySelector("ul > li")
        for (let i = 0; row && i < 60; i += 1)
          row.parentElement!.append(row.cloneNode(true))
      }, view)
      expect(await printForReal(page)).toBe(1)
    })

  test("nhóm menu đang mở, ô đang gõ còn nguyên", async ({ page }) => {
    // Lúc in, Chrome so media query với khổ giấy rồi báo cho trang. Nghe theo thì thanh bên bị thay bằng bản điện thoại, in xong dựng lại
    // từ đầu.
    await open(page, "/view/dashboard-01")
    const sidebar = page.locator("[data-slot=sidebar]")
    const closed = sidebar
      .locator("button[aria-expanded=false]:not([aria-haspopup])")
      .first()
    const name = (await closed.innerText()).trim()
    await closed.click()
    const group = sidebar.getByRole("button", { name, expanded: true })
    await expect(group).toBeVisible()
    await printForReal(page)
    await expect(group).toBeVisible()

    await open(page, "/view/assistant-02")
    const prompt = page.locator("[data-slot=drawer-panel]").getByRole("textbox")
    await prompt.fill("Which tasks are late?")
    await printForReal(page)
    await expect(prompt).toBeFocused()
    await expect(prompt).toHaveValue("Which tasks are late?")
  })

  for (const opened of [false, true])
    test(`vùng cuộn đứng đúng chỗ cũ${opened ? ", cả khi khung mở hết trên giấy" : ""}`, async ({
      page,
    }) => {
      test.slow()
      for (const path of [
        "/view/dashboard-01",
        "/view/chat-01",
        "/docs/components/code-block",
        "/docs/components/message-scroller",
        "/docs/components/scroll-area",
        "/docs/components/event-calendar",
      ]) {
        await open(page, path)
        await page.locator("body *").evaluateAll((all, opened) => {
          for (const el of all) {
            if (!el.checkVisibility()) continue
            const s = getComputedStyle(el)
            const down =
              /auto|scroll/.test(s.overflowY) &&
              el.scrollHeight > el.clientHeight + 20
            const across =
              /auto|scroll/.test(s.overflowX) &&
              el.scrollWidth > el.clientWidth + 20
            if (!down && !across) continue
            if (opened) el.parentElement?.classList.add("print:h-auto")
            el.scrollTop = Math.round((el.scrollHeight - el.clientHeight) * 0.6)
            el.scrollLeft = Math.round((el.scrollWidth - el.clientWidth) * 0.6)
            el.setAttribute("data-scan", "")
          }
        }, opened)
        await page.waitForTimeout(300)
        const places = () =>
          page
            .locator("[data-scan]")
            .evaluateAll((all) =>
              all.map((el) => [
                Math.round(el.scrollLeft),
                Math.round(el.scrollTop),
              ])
            )
        const before = await places()
        expect(before.length, path).toBeGreaterThan(0)
        await printForReal(page)
        expect(await places(), path).toEqual(before)
      }
    })
})

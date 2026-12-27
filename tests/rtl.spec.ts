import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"
import { mirrored, shuffled, steady, still } from "./mirror"
import { settled } from "./settled"

// Trang viết từ phải sang trái (tiếng Ả Rập, tiếng Do Thái): phím, cử chỉ, khung nổi, tên dài, số và mã, bố cục sau khi thao tác. Chỗ đứng
// của mọi ví dụ, block, khung nổi lúc vừa mở do tests/rtl-mirror.spec.ts canh.

type Direction = "ltr" | "rtl"

const section = (page: Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

/** Mở trang docs của một component hoặc một block ở chiều đã chọn. */
async function open(page: Page, path: string, dir: Direction = "rtl") {
  await page.emulateMedia({ reducedMotion: "reduce" })
  const block = path.startsWith("/view/")
  await page.goto(
    block
      ? `${path}${dir === "rtl" ? "?dir=rtl" : ""}`
      : `/docs/components/${path}`
  )
  await page.waitForLoadState("networkidle")
  await hydrated(page, block ? "#block *:not(svg *)" : undefined)
  if (block || dir === "ltr") return
  // Bấm bằng bàn phím: lần focus sau đó vẫn được tính là đi bằng phím.
  await page.getByRole("button", { name: "Phải sang trái" }).press("Enter")
}

test.describe("trang thử", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.goto("/review/rtl")
    await page.waitForLoadState("networkidle")
    await hydrated(page)
  })

  /** Chữ `name` nằm đâu trong khung cắt của nó: thấy chữ đầu, chữ cuối không, đứng sát mép nào. Bỏ bản đang ẩn. */
  const placed = (root: Locator, name: string) =>
    root.evaluate((root, name) => {
      const found = []
      const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
        if (node.nodeValue !== name) continue
        let frame = node.parentElement!
        while (
          frame !== root &&
          getComputedStyle(frame).textOverflow !== "ellipsis"
        )
          frame = frame.parentElement!
        const box = frame.getBoundingClientRect()
        if (!box.width) continue
        const letter = (at: number) => {
          const range = document.createRange()
          range.setStart(node!, at)
          range.setEnd(node!, at + 1)
          return range.getBoundingClientRect()
        }
        const seen = ({ left, right }: DOMRect) =>
          left >= box.left - 1 && right <= box.right + 1
        const all = document.createRange()
        all.selectNodeContents(node)
        const text = all.getBoundingClientRect()
        found.push({
          first: seen(letter(0)),
          last: seen(letter(name.length - 1)),
          left: Math.abs(text.left - box.left) < 1.5,
          right: Math.abs(text.right - box.right) < 1.5,
        })
      }
      return found
    }, name)

  for (const dir of ["ltr", "rtl"] as const) {
    const [short, long] =
      dir === "ltr"
        ? [
            "تقرير.pdf",
            "التقرير السنوي النهائي لجميع الأقسام مع الملاحق والجداول التفصيلية.pdf",
          ]
        : [
            "report.pdf",
            "annual-report-of-all-departments-with-appendix-and-tables.pdf",
          ]
    // Tên viết bằng chữ của chiều kia: chữ Ả Rập ở trang trái sang phải, chữ Latin ở trang phải sang trái.
    const SHORT = expect.objectContaining({
      first: true,
      last: true,
      [dir === "ltr" ? "left" : "right"]: true,
    })
    const LONG = expect.objectContaining({ first: true, last: false })

    test(`tên dài mất phần cuối, giữ phần đầu; tên ngắn đứng ở đầu dòng (${dir})`, async ({
      page,
    }) => {
      const names = page.getByRole("region", { name: `Tên riêng, ${dir}` })
      for (const id of [
        "attachment",
        "file-upload",
        "message",
        "message-file",
        "message-image",
        "tree",
      ]) {
        const place = (length: string) =>
          names.locator(`[data-length=${length}] [data-case=${id}]`)
        expect(await placed(place("short"), short), id).toEqual([SHORT])
        expect(await placed(place("long"), long), id).toEqual([LONG])
      }
      // Tên và mô tả của từng phòng.
      const rooms = names.locator("[data-case=resource]")
      expect(await placed(rooms, short)).toEqual([SHORT, SHORT])
      expect(await placed(rooms, long)).toEqual([LONG, LONG])
      // Tên và email trong menu tài khoản.
      for (const [length, name, want] of [
        ["short", short, SHORT],
        ["long", long, LONG],
      ] as const) {
        await names
          .getByRole("button", { name: `Tài khoản, ${dir}, ${length}` })
          .click()
        const menu = page.getByRole("menu")
        await settled(menu)
        expect(await placed(menu, name)).toEqual([want, want])
        await page.keyboard.press("Escape")
        await expect(menu).toHaveCount(0)
      }
    })
  }

  for (const dir of ["ltr", "rtl"] as const)
    test(`tin nhắn đọc và canh theo ngôn ngữ của chính nó (${dir})`, async ({
      page,
    }) => {
      const chat = page.getByRole("region", { name: `Tin nhắn, ${dir}` })
      /** Từng đoạn chữ có dấu chấm cuối câu: chữ đầu nằm sát mép nào, dấu chấm đứng bên nào của chữ cuối. */
      const read = (root: Locator) =>
        root.evaluate((root) => {
          const found: string[] = []
          const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
          for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
            let from = 0
            for (const text of node.nodeValue!.split("\n")) {
              const start = from
              from += text.length + 1
              if (!text.endsWith(".")) continue
              const letter = (at: number) => {
                const range = document.createRange()
                range.setStart(node!, start + at)
                range.setEnd(node!, start + at + 1)
                return range.getBoundingClientRect()
              }
              const line = node.parentElement!.getBoundingClientRect()
              const first = letter(0)
              const edge =
                first.left - line.left < 2
                  ? "trái"
                  : line.right - first.right < 2
                    ? "phải"
                    : "giữa"
              const [last, stop] = [-2, -1].map((i) => letter(text.length + i))
              const side = stop!.left > last!.left ? "phải" : "trái"
              found.push(`bắt đầu ở mép ${edge}, dấu chấm ở bên ${side}`)
            }
          }
          return found
        })
      const LATIN = "bắt đầu ở mép trái, dấu chấm ở bên phải"
      const ARABIC = "bắt đầu ở mép phải, dấu chấm ở bên trái"
      const [other, own] = dir === "ltr" ? [ARABIC, LATIN] : [LATIN, ARABIC]
      const part = (id: string) => chat.locator(`[data-case=${id}]`)
      expect(await read(part("bubble"))).toEqual([other])
      // Câu trích và tin trả lời.
      expect(await read(part("message"))).toEqual([other, other])
      // Hai đoạn hai ngôn ngữ trong một tin.
      expect(await read(part("assistant-message"))).toEqual([other, own])
      // Chữ trong ô soạn không đo từng chữ được: đọc và canh theo chữ gõ vào, còn trống thì con trỏ ở đầu ô của trang.
      const field = part("prompt-input").getByRole("textbox")
      await expect(field).toHaveCSS("unicode-bidi", "plaintext")
      await expect(field).toHaveCSS("text-align", "start")
      await field.fill("")
      await expect(field).toHaveCSS(
        "text-align",
        dir === "ltr" ? "left" : "right"
      )
      expect(
        await field.evaluate(
          (el) => getComputedStyle(el, "::placeholder").unicodeBidi
        )
      ).toBe("plaintext")
    })

  test("số và mã giữ thứ tự, đơn vị và câu theo chiều của trang", async ({
    page,
  }) => {
    const rows = page
      .getByRole("region", { name: "Số và mã" })
      .locator("tbody tr")
    /** Từng chữ trong hai ô của mỗi hàng, đọc từ trái sang phải như mắt thấy. */
    const seen = await rows.evaluateAll((rows) =>
      rows.map((row) => [
        (row as HTMLElement).dataset.text!,
        ...[...row.children].map((cell) => {
          const letters: [number, string][] = []
          const nodes = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT)
          for (let node = nodes.nextNode(); node; node = nodes.nextNode())
            for (const [i, letter] of [...node.nodeValue!].entries()) {
              const range = document.createRange()
              range.setStart(node, i)
              range.setEnd(node, i + 1)
              letters.push([range.getBoundingClientRect().left, letter])
            }
          return letters
            .sort((a, b) => a[0] - b[0])
            .map(([, letter]) => letter)
            .join("")
            .trim()
        }),
      ])
    )
    // Cột cuối: trình duyệt tự xếp, để thấy chữ nào cần component giữ lại.
    expect(seen).toEqual([
      ["+5", "+5", "5+"],
      ["99+", "99+", "+99"],
      ["−27%", "−27%", "27%−"],
      ["+12.5%", "+12.5%", "12.5%+"],
      ["16 / 9", "16 / 9", "9 / 16"],
      ["+84 912 345 678", "+84 912 345 678", "678 345 912 84+"],
      ["(555) 000-0000", "(555) 000-0000", "000-0000 )555("],
      ["4242 4242 4242 4242", "4242 4242 4242 4242", "4242 4242 4242 4242"],
      ["@olivia", "@olivia", "olivia@"],
      ["#general", "#general", "general#"],
      ["/pricing", "/pricing", "pricing/"],
      ["+3 more", "more +3", "more 3+"],
      ["-50.000 đ", "đ -50.000", "đ 50.000-"],
      ["10:30", "10:30", "10:30"],
      ["$10", "$10", "$10"],
      ["72%", "72%", "72%"],
      ["°C", "°C", "C°"],
      ["24 °C", "24 °C", "C° 24"],
      ["10:30 – 11:30", "11:30 – 10:30", "11:30 – 10:30"],
      ["Team plan", "Team plan", "Team plan"],
    ])
  })

  test("số có dấu giữ thứ tự ở mọi chỗ component nhận chữ", async ({
    page,
  }) => {
    // Phép đo có nhìn ra chữ sai thứ tự: cột để nguyên cho trình duyệt xếp.
    expect(
      await shuffled(page.getByRole("region", { name: "Số và mã" }))
    ).toContain("+5")
    const cases = page
      .getByRole("region", { name: "Số trong component" })
      .locator("> [data-case]")
    const names = await cases.evaluateAll((all) =>
      all.map((el) => (el as HTMLElement).dataset.case!)
    )
    expect(names.length).toBeGreaterThan(100)
    const wrong: string[] = []
    for (const [i, name] of names.entries())
      for (const text of await shuffled(cases.nth(i)))
        wrong.push(`${name}: ${text}`)
    expect(wrong).toEqual([])
    // Giá trị đứng cạnh trong vòng chọn vẽ bằng ::before, không đo từng chữ được: phải tự đọc theo chiều của chính nó.
    expect(
      await cases
        .nth(names.indexOf("wheel-picker"))
        .locator('[data-label^="+"]')
        .evaluateAll((all) =>
          all.map((el) => getComputedStyle(el, "::before").unicodeBidi)
        )
    ).toEqual(["plaintext", "plaintext"])
  })

  test("số có dấu giữ thứ tự trong khung nổi", async ({ page }) => {
    test.slow()
    const wrong: string[] = []
    const part = (name: string) =>
      page
        .getByRole("region", { name: "Số trong component" })
        .locator(`> [data-case="${name}"]`)
    const check = async (name: string, popup: Locator, text: string) => {
      await settled(popup)
      await expect(popup.getByText(text).first(), name).toBeVisible()
      for (const bad of await shuffled(popup)) wrong.push(`${name}: ${bad}`)
    }
    for (const [name, text] of [
      ["select", "+2"],
      ["combobox", "+2"],
      ["menu", "+2"],
      ["select-label", "#general"],
      ["combobox-label", "#general"],
      ["menu-label", "#general"],
      ["popover", "#general"],
      ["dialog", "#general"],
      ["drawer", "#general"],
      ["drawer-actions", "#general"],
      ["tour", "#general"],
      ["navigation-menu", "#general"],
    ] as const) {
      await part(name).locator("button, [role=combobox]").first().click()
      const popup = page.locator(
        "[data-base-ui-portal] :is([role=listbox], [role=dialog], [role=menu], [data-slot=navigation-menu-popup]):visible"
      )
      await check(name, popup.first(), text)
      await page.keyboard.press("Escape")
      await expect(popup).toHaveCount(0)
    }
    await part("tooltip").getByRole("button").hover()
    await check("tooltip", page.locator("[data-slot=tooltip-content]"), "+5")
    await part("tracker").locator("[data-mark]").hover()
    await check(
      "tracker",
      page.locator("[data-base-ui-portal] [data-slot=chart-tooltip]"),
      "+5"
    )
    expect(wrong).toEqual([])
  })

  test("hai chiều lồng nhau: icon theo dir gần nhất", async ({ page }) => {
    const arrows = page
      .getByRole("region", { name: "Hai chiều lồng nhau" })
      .getByTestId("arrow")
    expect(
      await arrows.evaluateAll((all) =>
        all.map((el) => getComputedStyle(el).scale)
      )
    ).toEqual(["none", "-1 1", "none", "-1 1"])
  })
})

test.describe("phím mũi tên đi theo chiều nhìn thấy", () => {
  test("Calendar: ← là ngày kế tiếp", async ({ page }) => {
    await open(page, "calendar")
    const day = (name: string) =>
      section(page, "single").getByRole("button", { name })
    await day("Thursday, October 8, 2026").focus()
    await page.keyboard.press("ArrowLeft")
    await expect(day("Friday, October 9, 2026")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ArrowRight")
    await expect(day("Wednesday, October 7, 2026")).toBeFocused()
  })

  test("Carousel: ← là slide kế tiếp, slide đó hiện trong khung", async ({
    page,
  }) => {
    await open(page, "carousel")
    const region = page.getByRole("region", { name: "Chủ đề nổi bật" })
    const dot = (n: number) =>
      region.getByRole("button", { name: `Go to slide ${n}` })
    const slide = region.getByRole("group", { name: "2 of 5" })
    const view = region.locator("[data-slot=carousel-content]")
    const inView = async () => {
      const [a, b] = [await slide.boundingBox(), await view.boundingBox()]
      return Math.round(a!.x - b!.x)
    }
    await region.getByRole("button", { name: "Next slide" }).focus()
    await page.keyboard.press("ArrowLeft")
    await expect(dot(2)).toHaveAttribute("aria-current", "true")
    await expect.poll(inView).toBe(0)
    await page.keyboard.press("ArrowRight")
    await expect(dot(1)).toHaveAttribute("aria-current", "true")
    await region.getByRole("button", { name: "Next slide" }).click()
    await expect(dot(2)).toHaveAttribute("aria-current", "true")
    await expect.poll(inView).toBe(0)
  })

  test("Tree view: ← mở nhánh, → thu nhánh và về mục cha", async ({ page }) => {
    await open(page, "tree-view")
    const tree = page.getByRole("tree", { name: "Tệp dự án", exact: true })
    const item = (name: string) =>
      tree.getByRole("treeitem", { name, exact: true })
    await tree.focus()
    await expect(item("button.tsx")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(item("components")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(item("components")).toHaveAttribute("aria-expanded", "false")
    await page.keyboard.press("ArrowLeft")
    await expect(item("components")).toHaveAttribute("aria-expanded", "true")
    await page.keyboard.press("ArrowLeft")
    await expect(item("button.tsx")).toBeFocused()
  })

  test("Tag input: → vào thẻ đứng trước ô, ← về ô", async ({ page }) => {
    await open(page, "tag-input")
    const input = page.getByRole("textbox", { name: "Nhãn", exact: true })
    const remove = page
      .locator("[data-slot=field]")
      .first()
      .getByRole("button", { name: /^Remove/ })
    await input.focus()
    await page.keyboard.press("ArrowRight")
    await expect(remove.last()).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(remove.nth(-2)).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.press("ArrowLeft")
    await expect(input).toBeFocused()
  })

  test("Menu: ← mở menu con ở bên trái, → đóng", async ({ page }) => {
    await open(page, "menu")
    await page.getByRole("button", { name: "Tệp" }).click()
    const sub = page.getByRole("menuitem", { name: "Chia sẻ" })
    await expect(page.getByRole("menu")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await expect(sub).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    const link = page.getByRole("menuitem", { name: "Sao chép link" })
    await expect(link).toBeFocused()
    const [row, menu] = [
      await sub.boundingBox(),
      await page.locator("[data-slot=menu-sub-content]").boundingBox(),
    ]
    expect(menu!.x + menu!.width).toBeLessThanOrEqual(row!.x)
    await page.keyboard.press("ArrowRight")
    await expect(link).toBeHidden()
    await expect(sub).toBeFocused()
  })

  test("Tabs có nút cuộn: nút bên trái cuộn tới tab sau", async ({ page }) => {
    await open(page, "tabs")
    const list = page.getByRole("tablist", { name: "Các tháng" })
    const row = section(page, "scroll")
    const [left, right] = [
      row.getByRole("button", { name: "Scroll left" }),
      row.getByRole("button", { name: "Scroll right" }),
    ]
    await expect(right).toBeDisabled()
    await expect(left).toBeEnabled()
    expect((await left.boundingBox())!.x).toBeLessThan(
      (await right.boundingBox())!.x
    )
    await expect(async () => {
      await left.click({ timeout: 500 })
      await expect(left).toBeDisabled({ timeout: 300 })
    }).toPass()
    await expect(right).toBeEnabled()
    const [last, view] = [
      await list.getByRole("tab").last().boundingBox(),
      await list.boundingBox(),
    ]
    expect(last!.x).toBeGreaterThanOrEqual(view!.x - 1)
  })

  test("Input OTP: ô đầu ở bên trái, mũi tên đi theo ô", async ({ page }) => {
    await open(page, "input-otp")
    const slots = section(page, "examples")
      .locator("[data-slot=input-otp]")
      .first()
      .getByRole("textbox")
    const x = (n: number) =>
      slots.nth(n).evaluate((el) => el.getBoundingClientRect().x)
    expect(await x(0)).toBeLessThan(await x(1))
    await slots.first().focus()
    await page.keyboard.type("123")
    await expect(slots.nth(3)).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await expect(slots.nth(2)).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(slots.nth(3)).toBeFocused()
  })

  test("Time picker: cột giờ đứng bên trái cột phút", async ({ page }) => {
    await open(page, "time-picker")
    await section(page, "examples").getByRole("combobox").first().click()
    const x = async (name: string) =>
      (await page.getByRole("listbox", { name }).first().boundingBox())!.x
    await expect(page.getByRole("listbox", { name: "Hour" })).toBeVisible()
    await settled(
      page
        .getByRole("listbox", { name: "Hour" })
        .locator("xpath=ancestor::*[@data-open][1]")
    )
    expect(await x("Hour")).toBeLessThan(await x("Minute"))
  })

  test("Audio player: thanh tua chạy từ trái sang, → tua tới", async ({
    page,
  }) => {
    await open(page, "audio-player")
    // Hai cách vẽ thanh tua: dạng sóng, và Slider khi không có đỉnh sóng.
    for (const bar of ["audio-waveform", "slider"]) {
      const player = page
        .locator("[data-slot=audio-player]")
        .filter({ has: page.locator(`[data-slot=${bar}]`) })
        .first()
      const x = async (el: Locator) => (await el.boundingBox())!.x
      expect(
        await x(player.getByRole("button", { name: "Play", exact: true }))
      ).toBeLessThan(await x(player.locator(`[data-slot=${bar}]`).first()))
      const seek = player.getByRole("slider", { name: "Seek" })
      const at = async () => Number(await seek.inputValue())
      await seek.focus()
      const from = await at()
      await page.keyboard.press("ArrowRight")
      await expect.poll(at, bar).toBeGreaterThan(from)
    }
  })

  test("Tracker chạy từ phải sang trái: ← là ô kế tiếp", async ({ page }) => {
    await open(page, "tracker")
    const marks = page.locator("[data-slot=chart-marks]").first()
    const spoken = marks.locator("[aria-live]")
    const at = () =>
      marks
        .locator("[data-active]")
        .evaluate((el) => el.getBoundingClientRect().x)
    await marks.focus()
    const first = await spoken.textContent()
    const from = await at()
    await page.keyboard.press("ArrowLeft")
    await expect(spoken).not.toHaveText(first!)
    expect(await at()).toBeLessThan(from)
    await page.keyboard.press("ArrowRight")
    await expect(spoken).toHaveText(first!)
  })

  test("Heatmap giữ chiều trái sang phải: → vẫn là cột bên phải", async ({
    page,
  }) => {
    await open(page, "heatmap")
    const map = page.locator("[data-slot=heatmap]").first()
    const marks = map.locator("[data-slot=chart-marks]")
    const spoken = map.locator("[aria-live]").first()
    await marks.focus()
    const first = await spoken.textContent()
    await page.keyboard.press("ArrowRight")
    await expect(spoken).toHaveText("Mon, 01, Visits 11")
    await page.keyboard.press("ArrowLeft")
    await expect(spoken).toHaveText(first!)
  })
})

test("List: vuốt dòng sang phải lộ hành động ở cuối dòng", async ({ page }) => {
  await open(page, "list")
  const row = section(page, "swipe")
    .locator("[data-slot=list-item-row]")
    .first()
  const item = section(page, "swipe").locator("[data-slot=list-item]").first()
  await row.scrollIntoViewIfNeeded()
  const box = (await row.boundingBox())!
  const y = box.y + box.height / 2
  await page.mouse.move(box.x + 60, y)
  await page.mouse.down()
  await page.mouse.move(box.x + 120, y, { steps: 5 })
  await page.mouse.move(box.x + 180, y, { steps: 5 })
  await page.mouse.up()
  await expect(item).toHaveAttribute("data-swipe", "trailing")
  await expect
    .poll(async () => (await row.boundingBox())!.x)
    .toBeCloseTo(box.x + 144, 0)
  // Nút lộ ra ở mép trái, trong khoảng dòng vừa nhường.
  const remove = section(page, "swipe").getByRole("button", { name: "Xoá" })
  const button = (await remove.first().boundingBox())!
  expect(button.x).toBeGreaterThanOrEqual(box.x - 1)
  expect(button.x + button.width).toBeLessThanOrEqual(box.x + 145)
})

test("Toast: không đặt position thì hiện ở góc dưới bên trái, chữ theo trang", async ({
  page,
}) => {
  await open(page, "toast")
  await page.getByRole("button", { name: "Toast mặc định" }).click()
  const list = page.locator("[data-sonner-toaster]")
  const card = list.getByText("Đã lưu bản nháp")
  await expect(card).toBeVisible()
  await expect(list).toHaveAttribute("data-x-position", "left")
  await expect(list).toHaveAttribute("data-y-position", "bottom")
  await expect(card).toHaveCSS("direction", "rtl")
  await settled(card.locator("xpath=ancestor::li"))
  const box = (await card.locator("xpath=ancestor::li").boundingBox())!
  expect(box.x).toBeLessThan(100)
})

test("Sidebar chỉ có icon: tooltip mở về phía nội dung", async ({ page }) => {
  for (const dir of ["ltr", "rtl"] as const) {
    await page.setViewportSize({ width: 1280, height: 900 })
    await open(page, "/view/sidebar-05", dir)
    const button = page
      .locator("[data-slot=sidebar] [data-slot=sidebar-menu-button]")
      .first()
    await button.hover()
    const tip = page.locator("[data-slot=tooltip-content]")
    await settled(tip)
    const [from, to] = [await button.boundingBox(), await tip.boundingBox()]
    if (dir === "ltr")
      expect(to!.x).toBeGreaterThanOrEqual(from!.x + from!.width)
    else expect(to!.x + to!.width).toBeLessThanOrEqual(from!.x)
  }
})

test("Sidebar trên điện thoại: ngăn kéo ở mép phải, nút đóng bên trái nó", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await open(page, "/view/sidebar-01")
  await page.getByRole("button", { name: "Open menu" }).click()
  const drawer = page.getByRole("dialog")
  await settled(drawer)
  const [box, close] = [
    await drawer.boundingBox(),
    await page.getByRole("button", { name: "Close menu" }).boundingBox(),
  ]
  expect(box!.x + box!.width).toBe(390)
  expect(close!.x + close!.width).toBeLessThanOrEqual(box!.x)
})

for (const [block, cards] of [
  ["testimonial-14", "testimonials"],
  ["testimonial-16", "case studies"],
  ["team-08", "team members"],
  ["team-12", "team members"],
])
  test(`${block}: nút mũi tên cuộn tới thẻ kế tiếp ở bên trái`, async ({
    page,
  }) => {
    // Khung hẹp: còn đủ chỗ cuộn trọn một thẻ.
    await page.setViewportSize({ width: 800, height: 900 })
    await open(page, `/view/${block}`)
    const row = page.locator("#block ul").first()
    const card = (n: number) => row.locator("> li").nth(n)
    const right = async (n: number) => {
      const box = (await card(n).boundingBox())!
      return Math.round(box.x + box.width)
    }
    const start = await right(0)
    expect(await right(1)).toBeLessThan(start)
    const button = (name: string) =>
      page.getByRole("button", { name: `${name} ${cards}` }).first()
    await button("Next").click()
    await expect.poll(() => right(1)).toBe(start)
    await button("Previous").click()
    await expect.poll(() => right(0)).toBe(start)
  })

/** Thao tác giống nhau ở hai chiều: bố cục sau đó vẫn phải là hình soi gương. */
const ACTIONS: [
  name: string,
  path: string,
  act: (page: Page) => Promise<void>,
][] = [
  [
    "Accordion mở thêm mục",
    "accordion",
    (page) =>
      section(page, "type")
        .locator("button[aria-expanded=false]")
        .nth(0)
        .click(),
  ],
  [
    "Calendar sang tháng sau",
    "calendar",
    (page) =>
      section(page, "single").getByRole("button", { name: /^Next/ }).click(),
  ],
  [
    "Carousel sang slide kế tiếp",
    "carousel",
    (page) =>
      page
        .getByRole("region", { name: "Chủ đề nổi bật" })
        .getByRole("button", { name: "Next slide" })
        .click(),
  ],
  [
    "Gantt chart thu nhóm",
    "gantt-chart",
    (page) => page.getByRole("button", { name: "Research" }).first().click(),
  ],
  [
    "Tree view thu nhánh",
    "tree-view",
    (page) =>
      page
        .getByRole("tree", { name: "Tệp dự án", exact: true })
        .locator("[data-slot=tree-view-arrow]")
        .first()
        .click(),
  ],
  [
    "Segmented control đổi mục",
    "segmented-control",
    (page) =>
      section(page, "basic").getByRole("radio").last().click({ force: true }),
  ],
  [
    "Tabs đổi tab",
    "tabs",
    async (page) => {
      for (const list of await section(page, "type").getByRole("tablist").all())
        await list.getByRole("tab").nth(1).click()
    },
  ],
  [
    "Slider tăng giá trị",
    "slider",
    async (page) => {
      await section(page, "range").getByRole("slider").first().focus()
      for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowUp")
    },
  ],
  [
    "Pagination sang trang khác",
    "pagination",
    (page) =>
      section(page, "page").getByRole("button", { name: /^Next/ }).click(),
  ],
  [
    "Sidebar thu gọn còn icon",
    "sidebar",
    (page) => page.keyboard.press("Control+b"),
  ],
]

for (const [name, path, act] of ACTIONS)
  test(`soi gương sau khi thao tác: ${name}`, async ({ page }) => {
    await still(page)
    await page.setViewportSize({ width: 1280, height: 900 })
    const block = path.startsWith("/view/")
    const root = page.locator(
      block ? "#block" : "section[aria-labelledby=examples]"
    )
    await open(page, path, "ltr")
    const start = await steady(page, root)
    await act(page)
    const left = await steady(page, root)
    expect(left, "thao tác không đổi gì").not.toEqual(start)
    await open(page, path, "rtl")
    await act(page)
    const right = await steady(page, root)
    expect(mirrored(left, right)).toEqual([])
  })

test.describe("xem ở chiều phải sang trái", () => {
  test("trang block mở với ?dir=rtl thì đúng chiều trước khi React chạy", async ({
    page,
  }) => {
    await page.route("**/_next/static/**/*.js*", (route) => route.abort())
    await page.goto("/view/cta-01?dir=rtl")
    await expect(page.locator("#block")).toHaveCSS("direction", "rtl")
    await page.goto("/view/cta-01")
    await expect(page.locator("#block")).toHaveCSS("direction", "ltr")
  })

  test("nút ở khung xem block đổi chiều tại chỗ, không tải lại khung", async ({
    page,
  }) => {
    await page.goto("/blocks/cta")
    await page.waitForLoadState("networkidle")
    const viewer = page.locator("[data-slot=block-viewer]").first()
    const frame = viewer.locator("iframe").contentFrame()
    const html = frame.locator("html")
    await html.evaluate((el) => el.setAttribute("data-opened", "once"))
    const toggle = viewer.getByRole("button", { name: "Phải sang trái" })
    const own = viewer.getByRole("link", { name: /^Mở riêng/ })
    await expect(own).toHaveAttribute("href", /^\/view\/[a-z0-9-]+$/)
    await toggle.click()
    await expect(html).toHaveAttribute("dir", "rtl")
    await expect(frame.locator("#block")).toHaveCSS("direction", "rtl")
    await expect(own).toHaveAttribute("href", /\?dir=rtl$/)
    await toggle.click()
    await expect(html).not.toHaveAttribute("dir", /.*/)
    await expect(html).toHaveAttribute("data-opened", "once")
  })

  test("trang Right to left: ba ngôn ngữ đổi chiều, chữ số, ngày đầu tuần", async ({
    page,
  }) => {
    await page.goto("/docs/rtl")
    await page.waitForLoadState("networkidle")
    await hydrated(page)
    const demo = page.locator("[data-slot=rtl-demo]")
    const phone = demo.locator("[data-slot=input-group]")
    const firstDay = demo.getByRole("columnheader").first()
    for (const [name, dir, percent, day, label] of [
      ["العربية", "rtl", /^٧٢٪/, "السبت", "رقم الهاتف"],
      ["עברית", "rtl", /^72%/, "יום ראשון", "מספר טלפון"],
      ["English", "ltr", /^72%/, "Sunday", "Phone number"],
    ] as const) {
      await page.getByRole("radio", { name }).click({ force: true })
      await expect(demo).toHaveCSS("direction", dir)
      await expect(demo.getByText(percent)).toBeVisible()
      await expect(firstDay).toHaveAttribute("abbr", day)
      await expect(demo.getByRole("textbox", { name: label })).toBeVisible()
      // Mã vùng luôn đứng bên trái số điện thoại.
      const [code, number] = [
        await phone.locator("[data-slot=input-group-addon]").boundingBox(),
        await phone.getByRole("textbox").boundingBox(),
      ]
      expect(code!.x).toBeLessThan(number!.x)
      const arrow = demo.locator("button svg[data-icon=arrow-right]")
      await expect(arrow).toHaveCSS("scale", dir === "rtl" ? "-1 1" : "none")
    }
  })
})

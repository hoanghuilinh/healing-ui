import { expect, test, type Locator, type Page } from "@playwright/test"

import { token } from "./colors"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Icon có biến màu riêng, thường nhạt hơn chữ một bậc (docs/ui-rules.md B31). Màu đọc từ Figma, tính cả những ô icon đang ẩn.
type Row = [host: string, icon: string, color: string, hover?: string]

const HOVER = (name: string) => `${name}-hover`
const both = (host: string, icon: string, color: string): Row => [
  host,
  icon,
  color,
  HOVER(color),
]

const BUTTON = "[data-slot=button-icon] svg"
const ADDON = "[data-slot=input-group-addon] > svg"
const COLORS: Record<string, Row[]> = {
  "/review/button": [
    ...["secondary", "secondary-subtle", "tertiary"].flatMap((name) => [
      both(`#hierarchy [data-hierarchy=${name}]`, BUTTON, "fg-quaternary"),
      [
        `#danger [data-hierarchy=${name}]`,
        BUTTON,
        "fg-error-secondary",
        "fg-error-primary",
      ] as Row,
      [
        `#disabled [data-hierarchy=${name}]`,
        BUTTON,
        "fg-quaternary",
        "fg-quaternary",
      ] as Row,
    ]),
    ...["secondary-brand", "tertiary-brand"].map((name) =>
      both(`#hierarchy [data-hierarchy=${name}]`, BUTTON, "fg-brand-secondary")
    ),
    // Vòng quay thay cho chữ nên theo màu chữ.
    ["#loading [data-hierarchy=secondary]", "svg", "text-secondary"],
    ["#loading [data-hierarchy=tertiary-brand]", "svg", "text-brand-secondary"],
  ],
  "/review/icon-button": [
    both("#hierarchy [data-hierarchy=secondary]", BUTTON, "fg-quaternary"),
    both(
      "#hierarchy [data-hierarchy=tertiary-brand]",
      BUTTON,
      "fg-brand-secondary"
    ),
    [
      "#danger [data-hierarchy=tertiary]",
      BUTTON,
      "fg-error-secondary",
      "fg-error-primary",
    ],
  ],
  "/docs/components/link": [
    both(
      "main [data-slot=link][href='#icon']:nth-child(1)",
      "svg",
      "fg-brand-secondary"
    ),
    both("main button[data-slot=link]", "svg", "fg-quaternary"),
  ],
  "/review/chip": [
    // Icon giữ nguyên khi trỏ vào, chỉ dấu chọn đậm lên.
    [
      "#chip-gray [data-size=sm]:not([data-pressed])",
      "[data-slot=chip-icon] svg",
      "fg-quaternary",
      "fg-quaternary",
    ],
    [
      "#chip-gray [data-size=sm][data-pressed]",
      "[data-slot=chip-icon] svg",
      "fg-brand-secondary",
      "fg-brand-secondary",
    ],
    [
      "#chip-gray [data-size=sm][data-pressed]",
      "[data-slot=chip-check]",
      "fg-brand-primary",
      "fg-brand-secondary-hover",
    ],
  ],
  "/review/metric-trend": [
    ["#arrow [data-trend=positive]", "svg", "fg-success-secondary"],
    ["#arrow [data-trend=negative]", "svg", "fg-error-secondary"],
    ["#outline [data-trend=neutral]", "svg", "fg-tertiary"],
    ["#soft [data-trend=negative]", "svg", "fg-error-primary"],
  ],
  "/review/tag": [
    [
      "#states [data-invalid]",
      "[data-slot=tag-remove] svg",
      "fg-error-secondary",
    ],
  ],
  "/review/file-upload-item": [
    ["#bar-in-progress", "[data-icon=cloud-upload]", "fg-quaternary"],
    ["#bar-complete", "[data-icon=circle-check]", "fg-success-primary"],
    ["#bar-error", "[data-icon=circle-xmark]", "fg-error-primary"],
  ],
  "/review/nav-item": [
    both(
      "#md [data-slot=sidebar-menu-button]:not([data-active])",
      "svg",
      "fg-quaternary"
    ),
    [
      "#badge [data-active]",
      "[data-icon=plus]",
      "fg-secondary",
      "fg-secondary",
    ],
    ["#badge [data-active]", "[data-icon=chevron-down]", "fg-quaternary"],
  ],
  "/review/nav-button": [
    both(
      "#states [data-slot=navigation-menu-link]:not([data-active])",
      "svg",
      "fg-quaternary"
    ),
    [
      "#states [data-slot=navigation-menu-link][data-active]",
      "svg",
      "fg-quaternary-hover",
    ],
  ],
  // Mục trong khung mở của Navigation menu.
  "/review/nav-menu-item": [
    both(
      "[data-review-row] [data-slot=navigation-menu-link]",
      "svg",
      "fg-quaternary"
    ),
  ],
  "/review/button-group": [
    both("#icon-leading button", "svg", "fg-quaternary"),
    both("#icon-only button", "svg", "fg-tertiary"),
    [
      "#icon-stepper button[data-disabled]",
      "svg",
      "fg-tertiary",
      "fg-tertiary",
    ],
  ],
  "/docs/components/table": [
    both("main [data-slot=table-head] button", "svg", "fg-quaternary"),
  ],
  "/review/inline-select": [
    both("#default button", "[data-icon=plus]", "fg-quaternary"),
    both("#default button", "[data-slot=select-icon] svg", "fg-quaternary"),
    ["#disabled button", "[data-icon=plus]", "fg-quaternary", "fg-quaternary"],
  ],
  // Rê vào thì chỉ mũi tên đậm lên.
  "/docs/components/accordion": [
    [
      "main [data-slot=accordion-trigger]:has([data-icon=gear])",
      "[data-icon=gear]",
      "fg-quaternary",
      "fg-quaternary",
    ],
    both(
      "main [data-slot=accordion-trigger]:has([data-icon=gear])",
      "[data-slot=accordion-chevron]",
      "fg-quaternary"
    ),
  ],
  "/review/system-banner": [
    both("#md-light [data-slot=alert-close]", "svg", "fg-tertiary"),
  ],
  "/docs/components/password-input": [
    both("[data-slot=password-input] [aria-pressed]", "svg", "fg-tertiary"),
  ],
  "/docs/components/kbd": [
    ["main [data-slot=kbd-group]:has(> svg)", ":scope > svg", "fg-quaternary"],
  ],
}

for (const [url, rows] of Object.entries(COLORS))
  test(`màu icon như trong Figma: ${url}`, async ({ page }) => {
    await page.goto(url)
    await ready(page)
    for (const [host, icon, color, hover] of rows) {
      const el = page.locator(host).first()
      const svg = el.locator(icon).first()
      const now = () => svg.evaluate((node) => getComputedStyle(node).color)
      await page.mouse.move(0, 0)
      await expect
        .poll(now, { message: `${host} ${icon}` })
        .toBe(await token(page, `--color-${color}`))
      if (!hover) continue
      await el.hover({ force: true })
      await expect
        .poll(now, { message: `${host} ${icon}, đang trỏ` })
        .toBe(await token(page, `--color-${hover}`))
    }
  })

// Cỡ icon theo size, đọc từ Figma (bảng ở docs/ui-rules.md B31). Trang nêu ở đây phải có đủ các size: thiếu thì ca thử báo.
type Sizes = Record<string, number>
const FIELD: Sizes = { xs: 16, sm: 16, md: 20, lg: 20 }
const BUTTONS: Sizes = { "2xs": 16, xs: 16, sm: 20, md: 20, lg: 20, xl: 20 }
const CHIP: Sizes = { "3xs": 16, xs: 16, sm: 16, md: 20 }
const slot = (name: string) => `[data-slot=${name}]`
const SIZES: [url: string, host: string, icon: string, sizes: Sizes][] = [
  ["/review/button", slot("button"), BUTTON, BUTTONS],
  ["/review/icon-button", slot("icon-button"), BUTTON, BUTTONS],
  [
    "/review/button-utility",
    slot("button-utility"),
    "svg",
    { "4xs": 16, "3xs": 16, "2xs": 16, xs: 20 },
  ],
  [
    "/review/close-button",
    slot("close-button"),
    "svg",
    {
      ...{ "5xs": 12, "4xs": 12, "3xs": 16, "2xs": 16, xs: 16 },
      ...{ sm: 20, md: 20, lg: 20, xl: 24 },
    },
  ],
  ["/review/toggle", slot("toggle"), "svg", { xs: 16, sm: 20, md: 20, lg: 20 }],
  ["/review/input-group", slot("input-group"), "[data-icon=magnifier]", FIELD],
  ["/review/input-group", slot("password-input"), "[aria-pressed] svg", FIELD],
  [
    "/review/input-group",
    slot("input-group"),
    `${slot("select-icon")} svg`,
    { xs: 12, sm: 12, md: 16, lg: 16 },
  ],
  ["/docs/components/date-input", "[data-date-input]", ADDON, FIELD],
  [
    "/docs/components/password-input",
    slot("password-input"),
    "[aria-pressed] svg",
    FIELD,
  ],
  ["/review/combobox", slot("combobox-input-group"), ADDON, FIELD],
  [
    "/review/number-input",
    `${slot("number-input")}[data-controls=horizontal]`,
    "button svg",
    { xs: 16, sm: 20, md: 20, lg: 20 },
  ],
  [
    "/review/number-input",
    `${slot("number-input")}[data-controls=vertical]`,
    "button svg",
    { xs: 12, sm: 12, md: 12, lg: 14 },
  ],
  [
    "/review/select",
    slot("select-trigger"),
    `${slot("select-icon")} svg`,
    { xs: 16, sm: 16, md: 16, lg: 20 },
  ],
  [
    "/review/select",
    `#leading ${slot("select-trigger")}`,
    "[data-icon=user]",
    FIELD,
  ],
  [
    "/review/inline-select",
    slot("select-trigger"),
    "[data-icon=plus]",
    { sm: 16, md: 20 },
  ],
  ["/review/chip", slot("chip"), slot("chip-check"), CHIP],
  ["/review/chip", slot("suggestion-chip"), "svg", CHIP],
  [
    "/review/chip",
    slot("dropdown-chip"),
    `${slot("dropdown-chip-clear")} svg`,
    { "3xs": 12, xs: 12, sm: 12, md: 16 },
  ],
  [
    "/review/tab",
    slot("tabs-list"),
    `${slot("tabs-trigger")} svg`,
    { sm: 16, md: 16, lg: 20 },
  ],
]

for (const url of new Set(SIZES.map(([at]) => at)))
  test(`cỡ icon theo size như trong Figma: ${url}`, async ({ page }) => {
    await page.goto(url)
    await ready(page)
    for (const [, host, icon, sizes] of SIZES.filter(([at]) => at === url))
      for (const [size, width] of Object.entries(sizes))
        expect(
          await page
            .locator(`${host}[data-size="${size}"]`)
            .locator(icon)
            .evaluateAll((all) => [
              ...new Set(all.map((el) => getComputedStyle(el).width)),
            ]),
          `${host} ${icon}, size ${size}`
        ).toEqual([`${width}px`])
  })

// Không trang nào bày Select, Combobox có icon ở đủ mọi size: đặt một icon chưa có cỡ vào ô và vào dòng menu rồi đo.
for (const name of ["select", "combobox"])
  test(`${name}: icon trong ô và trong menu 16 px ở xs, sm, 20 px ở md, lg`, async ({
    page,
  }) => {
    await page.goto(`/docs/components/${name}`)
    await ready(page)
    const value = name === "select" ? "select-value" : "combobox-trigger-value"
    const width = (place: Locator) =>
      place.evaluate((el) => {
        el.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 18 18"></svg>')
        const icon = el.lastElementChild!
        const size = getComputedStyle(icon).width
        icon.remove()
        return size
      })
    for (const [size, px] of Object.entries(FIELD)) {
      const box = page
        .locator("section[aria-labelledby=sizes]")
        .locator(`${slot(`${name}-trigger`)}[data-size=${size}]`)
      expect(await width(box.locator(slot(value))), `ô ${size}`).toBe(`${px}px`)
      await box.click()
      const menu = page.locator(`${slot(`${name}-content`)}[data-size=${size}]`)
      await settled(menu)
      expect(
        await width(menu.locator(slot(`${name}-item`)).first()),
        `dòng menu ${size}`
      ).toBe(`${px}px`)
      await page.keyboard.press("Escape")
      await expect(menu).toBeHidden()
    }
  })

// .Dot của Figma: chấm 8 px nằm trong khung 10 px, nhờ vậy chữ đứng cách chấm thêm 1 px. Component cha tự thêm khung.
for (const [url, host, opener] of [
  ["/docs/components/select", slot("select-value")],
  ["/docs/components/select", slot("select-item"), slot("select-trigger")],
  ["/docs/components/combobox", slot("combobox-trigger-value")],
  [
    "/docs/components/combobox",
    slot("combobox-item"),
    slot("combobox-trigger"),
  ],
  ["/docs/components/button-group", slot("button-group-item-content")],
  ["/docs/components/tag", `${slot("tag")} > :has(> ${slot("dot")})`],
] as [string, string, string?][])
  test(`chấm trước chữ có khung 1 px mỗi bên: ${host} (${url})`, async ({
    page,
  }) => {
    await page.goto(url)
    await ready(page)
    if (opener) {
      await page.locator(`main ${opener}`).first().click()
      await settled(page.locator("[role=listbox]").first())
    }
    const width = await page
      .locator(host)
      .first()
      .evaluate((el) => {
        el.insertAdjacentHTML(
          "beforeend",
          '<span data-slot="dot" class="inline-flex shrink-0 before:block before:size-2"></span>'
        )
        const dot = el.lastElementChild!
        const { width } = dot.getBoundingClientRect()
        dot.remove()
        return width
      })
    expect(width).toBe(10)
  })

test("mũi tên giữa hai phím bấm lần lượt: 16 px, không lật ở trang viết từ phải sang trái", async ({
  page,
}) => {
  await page.goto("/docs/components/kbd")
  await ready(page)
  const arrow = page.locator("[data-slot=kbd-group] > svg").first()
  const look = () =>
    arrow.evaluate((el) => {
      const [before, , after] = [...el.parentElement!.children].filter(
        (part) => !part.matches(".sr-only")
      )
      const { width, scale } = getComputedStyle(el)
      const inOrder =
        before!.getBoundingClientRect().right <=
          el.getBoundingClientRect().left &&
        el.getBoundingClientRect().right <= after!.getBoundingClientRect().left
      return { width, scale, inOrder }
    })
  expect(await look()).toEqual({ width: "16px", scale: "none", inOrder: true })
  await page.evaluate(() => (document.documentElement.dir = "rtl"))
  expect(await look()).toEqual({ width: "16px", scale: "none", inOrder: true })
})

test("Card nền brand: chỉ nút trong suốt ở góc có icon trắng, phần có nền riêng giữ màu của nó", async ({
  page,
}) => {
  await page.goto("/review/card")
  await ready(page)
  const card = page.locator("#brand [data-slot=card]").first()
  const more = card.getByRole("button", { name: "Thêm" })
  const color = (selector: string) =>
    card
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).color)
  const white = await token(page, "--color-fg-on-brand-solid")
  expect(await color("[data-slot=card-action] svg")).toBe(white)
  await more.hover()
  await expect
    .poll(() => more.evaluate((el) => getComputedStyle(el).backgroundColor))
    .toBe(await token(page, "--color-bg-overlay-ghost-hover"))
  expect(await color("[data-slot=card-action] svg")).toBe(white)
  // Nút nền trắng ở footer, đặt thêm một icon: màu như khi nút đứng ngoài thẻ.
  const save = card.getByRole("button", { name: "Save" })
  await save.evaluate((el) => {
    const icon = document.createElement("span")
    icon.dataset.slot = "button-icon"
    icon.innerHTML = '<svg viewBox="0 0 18 18" width="24" height="24"></svg>'
    el.prepend(icon)
  })
  expect(await color("[data-slot=card-footer] svg")).toBe(
    await token(page, "--color-fg-quaternary")
  )
  // Menu góc của thẻ không header.
  const corner = page.locator("#brand [data-slot=card-corner-action] svg")
  expect(await corner.evaluate((el) => getComputedStyle(el).color)).toBe(white)
})

// Component đặt trong component khác giữ nguyên cỡ và màu icon của nó: luật của khung ngoài chỉ áp cho icon của chính khung.
const PARTS = {
  Badge: ["/docs/components/badge", "[data-slot=badge]:has(svg)"],
  Checkbox: [
    "/docs/components/checkbox",
    "[data-slot=checkbox][data-checked]:has(svg)",
  ],
  Kbd: ["/docs/components/kbd", "[data-slot=kbd]:has(svg)"],
  "Featured icon": [
    "/docs/components/featured-icon",
    "[data-slot=featured-icon]:has(svg)",
  ],
  Button: [
    "/docs/components/button",
    "[data-slot=button][data-hierarchy=primary]:has([data-slot=button-icon] svg)",
  ],
} as const

// opener: nút mở khung nổi chứa các ô cần thử (mặc định: khung nằm sẵn trong trang).
const HOSTS: [url: string, slots: string[], opener?: string][] = [
  ["/docs/components/accordion", ["accordion-trigger"]],
  ["/docs/components/breadcrumb", ["breadcrumb-link", "breadcrumb-page"]],
  ["/docs/components/button", ["button"]],
  ["/docs/components/button-group", ["button-group-item"]],
  ["/docs/components/code-block", ["code-block-title"]],
  ["/docs/components/combobox", ["combobox-trigger-value"]],
  ["/docs/components/command-menu", ["command-menu-item"]],
  ["/docs/components/dialog", ["dialog-footer-leading"]],
  ["/docs/components/fab", ["fab"]],
  ["/docs/components/input-group", ["input-group", "input-group-addon"]],
  ["/docs/components/link", ["link"]],
  ["/docs/components/marker", ["marker"]],
  ["/docs/components/menu", ["menu-item"], "[data-slot=menu-trigger]"],
  ["/docs/components/navigation-menu", ["navigation-menu-link"]],
  ["/review/nav-menu-item", ["navigation-menu-link"]],
  ["/docs/components/segmented-control", ["segmented-control-item"]],
  ["/docs/components/select", ["select-value"]],
  ["/docs/components/select", ["select-item"], "[data-slot=select-trigger]"],
  ["/docs/components/sidebar", ["sidebar-menu-button", "sidebar-rail-button"]],
  ["/docs/components/tabs", ["tabs-trigger"]],
  ["/review/header-nav-button", ["navigation-menu-trigger"]],
]

/** HTML của từng phần, lấy từ trang docs của nó (mọi trang dùng chung một tệp CSS). */
async function parts(page: Page) {
  const found: Record<string, string> = {
    // Nhiều component đặt cỡ và màu ngay trên icon của nó, không qua luật của khung.
    "Component tự đặt cỡ trên icon":
      '<span data-slot="other"><svg class="size-3 text-fg-error-primary" viewBox="0 0 18 18"></svg></span>',
  }
  for (const [name, [url, selector]] of Object.entries(PARTS)) {
    const html = await (await page.request.get(url)).text()
    found[name] = await page.evaluate(
      ([source, sel]) =>
        new DOMParser()
          .parseFromString(source!, "text/html")
          .querySelector(sel!)?.outerHTML ?? "",
      [html, selector]
    )
    expect(found[name], `không thấy ${name} ở ${url}`).not.toBe("")
  }
  return found
}

/** Đặt từng phần vào từng khung (mỗi bộ class một lần) rồi so icon với lúc đứng ngoài. */
const look = (page: Page, slots: string[], inside: Record<string, string>) =>
  page.evaluate(
    ({ slots, inside }) => {
      const still = document.createElement("style")
      still.textContent = "* { transition: none !important }"
      document.head.append(still)
      const RAW = '<svg viewBox="0 0 18 18" width="30" height="30"></svg>'
      const OWN = RAW.replace("<svg", '<svg class="text-fg-success-primary"')
      const measure = (host: Element, html: string) => {
        host.insertAdjacentHTML("beforeend", html)
        const part = host.lastElementChild!
        const svg = part.matches("svg") ? part : part.querySelector("svg")!
        const { width, color } = getComputedStyle(svg)
        part.remove()
        return { width, color }
      }
      const text = (r: { width: string; color: string }) =>
        `${r.width} ${r.color}`
      const wrong: string[] = []
      const seen: Record<string, number> = {}
      const free = Object.entries(inside).map(
        ([name, html]) =>
          [name, html, text(measure(document.body, html))] as const
      )
      const green = measure(document.body, OWN).color
      for (const slot of slots) {
        const kinds = new Set<string>()
        for (const host of document.querySelectorAll(
          `:is(main, [role=menu], [role=listbox], [data-slot=navigation-menu-popup]) [data-slot="${slot}"]`
        )) {
          const kind = `${host.parentElement!.className} > ${host.className}`
          // Ô giá trị chỉ dành cho trình đọc màn hình rộng 1 px, icon trong đó không ai thấy.
          if (kinds.has(kind) || host.getBoundingClientRect().width < 2)
            continue
          kinds.add(kind)
          const say = (what: string) => wrong.push(`${slot}: ${what}`)
          for (const [name, html, alone] of free) {
            // Nút trong nút, trong link là HTML sai.
            if (name === "Button" && host.matches("button, a")) continue
            const now = text(measure(host, html))
            if (now !== alone) say(`${name} ${alone} thành ${now}`)
          }
          const raw = measure(host, RAW)
          // Khung thật sự lo cỡ icon của nó, nếu không thì phép thử trên không nói lên điều gì.
          if (raw.width === "30px") say("icon của khung không có cỡ")
          if (measure(host, OWN).color !== green)
            say("icon có class màu riêng bị đè màu")
          // Khung cùng kiểu nằm trong nhau: icon ở khung trong như ở khung ngoài.
          if (host.className.includes(",&)_svg")) {
            const twin = host.appendChild(host.cloneNode(false) as Element)
            const inner = text(measure(twin, RAW))
            twin.remove()
            if (inner !== text(raw))
              say(`khung cùng kiểu bên trong: ${text(raw)} thành ${inner}`)
          }
          // Nơi dùng đổi cỡ bằng className thì cỡ đó thắng. Khung đặt cỡ bằng [&>svg] thì cn gộp, không cần thử ở đây.
          if (!host.className.includes("[&>svg]:size-")) {
            host.classList.add("[&_svg]:size-6")
            if (measure(host, RAW).width !== "24px")
              say("class [&_svg]:size-6 của nơi dùng không thắng")
            host.classList.remove("[&_svg]:size-6")
          }
        }
        seen[slot] = kinds.size
      }
      still.remove()
      return { wrong, seen }
    },
    { slots, inside }
  )

for (const [url, slots, opener] of HOSTS)
  test(`icon của component nằm bên trong giữ cỡ và màu: ${slots.join(", ")} (${url})`, async ({
    page,
  }) => {
    await page.goto(url)
    await ready(page)
    if (opener) {
      await page.locator(`main ${opener}`).first().click()
      await settled(page.locator("[role=menu], [role=listbox]").first())
    }
    const { wrong, seen } = await look(page, slots, await parts(page))
    for (const slot of slots)
      expect(seen[slot], `không thấy ${slot} ở ${url}`).toBeGreaterThan(0)
    expect(wrong).toEqual([])
  })

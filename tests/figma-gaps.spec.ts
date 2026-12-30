import { expect, test } from "@playwright/test"

import { hydrated } from "./hydrated"

// Khe và đệm đọc từ component set trong Figma, đo bằng px trên trang duyệt. Ảnh so có thể được chụp lại sau một lần sửa khác,
// khi đó chữ dịch 1, 2 px lọt qua mà không ai để ý; con số ở đây thì không tự đổi theo.
// Lệch 1 px ở đây gần như luôn do viền: khung có viền ăn vào đệm (Tag, Menubar) hay cộng thêm (Kbd), xem docs/lessons.md.

/** Hộp của một phần tử, hoặc của đoạn chữ nằm ngay trong nó khi viết "chữ <css>". */
type Box = {
  x: number
  right: number
  y: number
  bottom: number
  height: number
}

type Check = {
  name: string
  /** Biến thể thứ mấy (từ 0) của hàng nào: "hàng số". */
  at: string
  parts: string[]
  read: (...boxes: Box[]) => number[]
  want: number[]
}

const middle = (box: Box) => (box.y + box.bottom) / 2

const PAGES: Record<string, Check[]> = {
  kbd: [
    ...(
      [
        ["sm", "word 0", 5],
        ["md", "word 1", 7],
      ] as const
    ).map(([size, at, pad]) => ({
      name: `Kbd ${size}: đệm hai đầu, gồm viền`,
      at,
      parts: ["[data-slot=kbd]", "chữ [data-slot=kbd] span"],
      read: (kbd: Box, text: Box) => [text.x - kbd.x, kbd.right - text.right],
      want: [pad, pad],
    })),
    {
      name: "Kbd: ký hiệu và chữ của một phím viết liền",
      at: "default 0",
      parts: ["span > span > span[aria-hidden]", "chữ span > span:has(> span)"],
      read: (sign, letter) => [letter.x - sign.right],
      want: [0],
    },
  ],
  menubar: [
    {
      name: "Menubar md: mục đầu cách khung 4, các mục cách nhau 2",
      at: "md 0",
      parts: [
        "[data-slot=menubar]",
        "[data-slot=menubar-trigger]",
        "[data-slot=menubar-trigger] + [data-slot=menubar-trigger]",
      ],
      read: (bar, first, second) => [first.x - bar.x, second.x - first.right],
      want: [4, 2],
    },
  ],
  tag: (
    [
      ["sm", 6],
      ["md", 8],
      ["lg", 10],
    ] as const
  ).map(([size, pad]) => ({
    name: `Tag ${size}: đệm hai đầu, gồm viền`,
    at: `${size} 0`,
    parts: ["[data-slot=tag]", "chữ [data-slot=tag-label]"],
    read: (tag, text) => [text.x - tag.x, tag.right - text.right],
    want: [pad, pad],
  })),
  tab: (
    [
      ["md", "default 0", 6],
      ["lg", "lg 0", 8],
    ] as const
  ).map(([size, at, gap]) => ({
    name: `Tab ${size}: icon cách mép 10, cách chữ ${gap}`,
    at,
    parts: ["[role=tab]", "[role=tab] svg", "chữ [role=tab]"],
    read: (tab, icon, text) => [icon.x - tab.x, text.x - icon.right],
    want: [10, gap],
  })),
  progress: [
    {
      name: "Progress: chữ trên và chữ dưới đều cách thanh 8",
      at: "label-sm 1",
      parts: ["[data-slot=progress-value]", "[data-slot=progress-track]"],
      read: (value, track) => [track.y - value.bottom],
      want: [8],
    },
    {
      name: "Progress: phần trăm nằm dưới",
      at: "label-sm 2",
      parts: ["[data-slot=progress-value]", "[data-slot=progress-track]"],
      read: (value, track) => [value.y - track.bottom],
      want: [8],
    },
    {
      name: "Progress: bong bóng trên cao 32, cách thanh 8",
      at: "label-sm 3",
      parts: ["[data-slot=progress-bubble]", "[data-slot=progress-track]"],
      read: (bubble, track) => [bubble.height, track.y - bubble.bottom],
      want: [32, 8],
    },
    {
      name: "Progress: bong bóng dưới cao 32, cách thanh 8",
      at: "label-sm 4",
      parts: ["[data-slot=progress-bubble]", "[data-slot=progress-track]"],
      read: (bubble, track) => [bubble.height, bubble.y - track.bottom],
      want: [32, 8],
    },
  ],
  "progress-circle": [
    {
      name: "Progress nửa vòng tròn: chân số cách đáy vòng 5",
      at: "half-circle 2",
      parts: ["[data-slot=progress-value]", "[data-slot=progress-ring]"],
      read: (value, ring) => [ring.bottom - value.bottom],
      want: [5],
    },
  ],
  "tag-input": [
    {
      name: "Tag input: thẻ dưới ô cách ô 8, cách nhau 6",
      at: "outer-md 0",
      parts: [
        "[data-slot=tag-input]",
        "li [data-slot=tag]",
        "li + li [data-slot=tag]",
      ],
      read: (input, first, second) => [
        first.y - input.bottom,
        second.x - first.right,
      ],
      want: [8, 6],
    },
  ],
  ...Object.fromEntries(
    ["checkbox", "radio", "switch"].map((page) => [
      page,
      [
        {
          name: `${page} sm: mô tả nằm liền dưới nhãn`,
          at: "text 0",
          parts: ["[data-slot=field-label]", "[data-slot=field-description]"],
          read: (label: Box, note: Box) => [note.y - label.bottom],
          want: [0],
        },
        {
          name: `${page} md: mô tả cách nhãn 2`,
          at: "text 1",
          parts: ["[data-slot=field-label]", "[data-slot=field-description]"],
          read: (label: Box, note: Box) => [note.y - label.bottom],
          want: [2],
        },
      ],
    ])
  ),
  "choice-card": [
    ...(
      [
        ["sm", 8],
        ["md", 12],
      ] as const
    ).map(([size, gap]) => ({
      name: `Choice card ${size}: ô chọn đứng trước cách chữ ${gap}, ngang giữa dòng tiêu đề`,
      at: `radio-${size} 0`,
      parts: ["[role=radio]", "[data-slot=field-label]"],
      read: (control: Box, label: Box) => [
        label.x - control.right,
        middle(control) - middle(label),
      ],
      want: [gap, 0],
    })),
    {
      name: "Choice card sm: icon cách chữ 12, ô chọn đứng sau ngang mép trên",
      at: "icon 0",
      parts: [
        "[data-slot=choice-card-icon]",
        "[data-slot=field-label]",
        "[role=radio]",
      ],
      read: (icon, label, control) => [
        label.x - icon.right,
        control.y - icon.y,
      ],
      want: [12, 0],
    },
  ],
  "input-group": [
    {
      name: "Input group: chữ gắn đầu ô cách hai bên bằng nhau",
      at: "placeholder 4",
      parts: [
        "[data-slot=input-group]",
        "chữ [data-slot=input-group-text] bdi",
        "[data-slot=input-group-control]",
      ],
      read: (group, text, input) => [text.x - group.x, input.x - text.right],
      want: [12, 12],
    },
  ],
  "number-input": [
    {
      name: "Number input dọc: hai mũi tên cùng cách vạch ngăn",
      at: "v-filled 1",
      parts: [
        "[data-slot=number-input-increment] svg",
        "[data-slot=number-input-increment] + span",
        "[data-slot=number-input-decrement] svg",
      ],
      read: (up, line, down) => [line.y - up.bottom, down.y - line.bottom],
      want: [1.5, 1.5],
    },
  ],
}

for (const [name, checks] of Object.entries(PAGES))
  test(`khe và đệm đúng như Figma: ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/review/${name}`)
    await hydrated(page)
    await page.evaluate(() => document.fonts.ready)
    for (const { name: what, at, parts, read, want } of checks) {
      const [row, index] = at.split(" ") as [string, string]
      const boxes = await page
        .locator(`#${row} > *`)
        .nth(Number(index))
        .evaluate(
          (root, parts) =>
            parts.map((part) => {
              const text = part.startsWith("chữ ")
              const css = part.replace("chữ ", "")
              const el = root.matches(css) ? root : root.querySelector(css)
              if (!el) throw new Error(`không thấy ${css}`)
              const range = document.createRange()
              range.selectNodeContents(
                (text &&
                  [...el.childNodes].find(
                    (n) => n.nodeType === 3 && n.textContent!.trim()
                  )) ||
                  el
              )
              const { x, right, y, bottom, height } = (
                text ? range : el
              ).getBoundingClientRect()
              return { x, right, y, bottom, height }
            }),
          parts
        )
      const got = read(...boxes)
      for (const [i, value] of got.entries())
        expect
          .soft(Math.abs(value - want[i]!), `${what}: ${got} thay vì ${want}`)
          .toBeLessThan(0.7)
    }
  })

import { readdirSync, readFileSync } from "node:fs"

import { expect, test } from "@playwright/test"

import {
  FIGMA_MODES,
  FIGMA_STYLES,
  FIGMA_VARIABLES,
} from "../src/lib/figma-names"
import { ready } from "./hydrated"

// Trang docs Figma: tên bên Figma phải có thật trong tệp token xuất từ Figma (tokens/), class cùng dòng phải thật sự dùng token đó.

type Figma = { codeSyntax?: string; code?: string }
type Node = { [key: string]: unknown }
type Collection = {
  $extensions: { "com.figma": { collection?: string; modes?: string[] } }
}

/** Mọi token của một tệp: đường dẫn như tên trong Figma, kèm tên bên mã. */
function leaves(node: Node, path: string[] = []): [string, Figma][] {
  if ("$value" in node) {
    const { "com.figma": figma } = node.$extensions as { "com.figma": Figma }
    return [[path.join("/"), figma]]
  }
  return Object.entries(node)
    .filter(([key]) => !key.startsWith("$"))
    .flatMap(([key, child]) => leaves(child as Node, [...path, key]))
}
const read = (file: string) =>
  JSON.parse(readFileSync(`tokens/${file}`, "utf8")) as Node
const FILES = readdirSync("tokens").filter((file) => file.endsWith(".json"))

/** Tên biến CSS mà một style Figma dùng, theo tên của style. */
function behind(style: string): string {
  const exported = [
    ...leaves(read("styles/effects.json")),
    ...leaves(read("styles/gradients.json")),
  ]
  const found = exported.find(([name]) => name === style)
  if (found) return found[1].code!
  const [, kind, size] = style.match(/(Text|Display) (\w+)/)!
  return `--font-size-${kind.toLowerCase()}-${size}`
}

test("trang Figma: biến, collection, mode nêu trong bảng có thật trong Figma", () => {
  const names = new Set(
    FILES.flatMap((file) => leaves(read(file))).map(([, f]) => f.codeSyntax)
  )
  expect(
    FIGMA_VARIABLES.map(([, variable]) => variable).filter((v) => !names.has(v))
  ).toEqual([])

  const collections = new Map(
    FILES.map((file) => {
      const { collection, modes } = (read(file) as unknown as Collection)
        .$extensions["com.figma"]
      return [collection, modes ?? []]
    })
  )
  for (const [collection, modes] of FIGMA_MODES) {
    const shown = modes.replace("…", "").split(", ")
    expect(collections.get(collection), collection).toEqual(
      expect.arrayContaining(shown)
    )
    // Dấu ba chấm chỉ có khi bảng không kể hết.
    expect(modes.endsWith("…"), collection).toBe(
      shown.length < collections.get(collection)!.length
    )
  }
})

test("trang Figma: class trong bảng đổi theo đúng biến, style cùng dòng", async ({
  page,
}) => {
  await page.goto("/docs/figma")
  await ready(page)
  const rows = [
    ...FIGMA_VARIABLES.flatMap(([, variable, classes]) =>
      classes.map((cls) => [cls, variable] as const)
    ),
    ...FIGMA_STYLES.map(
      ([style, classes]) =>
        [classes.replace("focus-visible:", ""), behind(style)] as const
    ),
  ]
  // Đặt cho biến một giá trị lạ rồi xem kiểu của phần tử mang class có đổi không.
  const deaf = await page.evaluate((list) => {
    const odd = (name: string) =>
      name.startsWith("--color")
        ? "rgb(1, 2, 3)"
        : name.startsWith("--easing")
          ? "steps(3)"
          : name.startsWith("--duration")
            ? "7777ms"
            : name.startsWith("--gradient")
              ? "linear-gradient(rgb(1, 2, 3), rgb(3, 2, 1))"
              : "77px"
    const frame = document.body.appendChild(document.createElement("div"))
    const look = (el: Element) => {
      const style = getComputedStyle(el)
      return [...style]
        .filter((name) => !name.startsWith("--"))
        .map((name) => style.getPropertyValue(name))
        .join("|")
    }
    const missed = list.filter(([classes, variable]) => {
      const el = frame.appendChild(document.createElement("div"))
      el.className = classes
      // Tailwind chép giá trị của bóng vào class để đổi được màu bóng, nên so với phần tử dùng thẳng token.
      if (variable.startsWith("--shadow")) {
        const plain = frame.appendChild(document.createElement("div"))
        plain.style.boxShadow = `var(${variable})`
        return !getComputedStyle(el).boxShadow.endsWith(
          getComputedStyle(plain).boxShadow
        )
      }
      const before = look(el)
      el.style.setProperty(variable, odd(variable))
      return look(el) === before
    })
    frame.remove()
    return missed
  }, rows)
  expect(deaf).toEqual([])

  // Độ đậm là chữ cuối trong tên text style.
  const WEIGHTS = {
    Regular: "400",
    Medium: "500",
    Semibold: "600",
    Bold: "700",
  }
  for (const [style, classes] of FIGMA_STYLES) {
    const weight = WEIGHTS[style.split(/[/-]/).at(-1) as keyof typeof WEIGHTS]
    if (!weight) continue
    const shown = await page.evaluate((cls) => {
      const el = document.body.appendChild(document.createElement("div"))
      el.className = cls
      const { fontWeight } = getComputedStyle(el)
      el.remove()
      return fontWeight
    }, classes)
    expect(shown, style).toBe(weight)
  }
})

test("trang Figma: chọn mode bằng thuộc tính ghi trong bảng thì token đổi theo", async ({
  page,
}) => {
  await page.goto("/docs/figma")
  await ready(page)
  const attributes = FIGMA_MODES.flatMap(([, , code]) => [
    ...code.matchAll(/(data-[a-z]+)="([a-z-]+)"/g),
  ])
  expect(attributes).toHaveLength(5)
  for (const [, name, value] of attributes) {
    const changed = await page.evaluate(
      ([name, value]) => {
        const frame = document.body.appendChild(document.createElement("div"))
        const look = () => {
          const style = getComputedStyle(frame)
          return (
            [
              "--color-bg-brand-solid",
              "--color-bg-secondary",
              "--color-bg-primary",
              "--button-radius-md",
              "--font-family-body",
            ]
              .map((token) => style.getPropertyValue(token))
              .join("|") + style.colorScheme
          )
        }
        const before = look()
        frame.setAttribute(name, value)
        const after = look()
        frame.remove()
        return before !== after
      },
      [name, value]
    )
    expect(changed, `${name}="${value}"`).toBe(true)
  }
})

test("trang Figma: khung mẫu trên trang đúng là khung của đoạn mã", async ({
  page,
}) => {
  await page.goto("/docs/figma")
  await ready(page)
  const shown = await page
    .locator("[data-figma-example] > section")
    .evaluate((el) =>
      [el, ...el.querySelectorAll("div, h3, p")]
        .filter((n) => !n.closest("button"))
        .map((n) => n.className)
    )
  const code = await page
    .locator("#example ~ * pre, section:has(#example) pre")
    .last()
    .textContent()
  const written = [...code!.matchAll(/className="([^"]+)"/g)].map((m) => m[1])
  expect(shown).toEqual(written)
})

import { expect, test, type Locator, type Page } from "@playwright/test"

import {
  moveTreeItem,
  tickTreeItem,
  treeTicks,
  type TreeMove,
} from "../registry/healing/lib/tree"
import { ready } from "./hydrated"
import { holdClock } from "./page-clock"
import { settled } from "./settled"
import { standOn } from "./stand-on"
import { inFullView } from "./full-view"

// Chuyển chỗ một mục của Tree view: kéo tay kéo, Alt cùng phím mũi tên, menu của tay kéo (WCAG 2.5.7), và dữ liệu cây ở lib/tree.
const PAGE = "/review/tree-view-move"

type Node = { value: string; children?: readonly Node[] }
const DATA: readonly Node[] = [
  { value: "a", children: [{ value: "a1" }, { value: "a2" }] },
  { value: "b", children: [{ value: "b1" }] },
  { value: "c" },
]
/** Cây viết gọn: a(a1 a2) b(b1) c. */
const brief = (items: readonly Node[]): string =>
  items
    .map(({ value, children }) =>
      children ? `${value}(${brief(children)})` : value
    )
    .join(" ")

test("lib/tree: moveTreeItem đặt trước, sau, vào trong; không sửa cây cũ", () => {
  const moved = (
    value: string,
    position: TreeMove["position"],
    target: string
  ) => brief(moveTreeItem(DATA, { value, position, target }))

  expect(moved("c", "before", "a")).toBe("c a(a1 a2) b(b1)")
  expect(moved("a", "after", "b")).toBe("b(b1) a(a1 a2) c")
  expect(moved("a2", "before", "a1")).toBe("a(a2 a1) b(b1) c")
  expect(moved("a1", "after", "a")).toBe("a(a2) a1 b(b1) c")
  expect(moved("b", "inside", "a")).toBe("a(a1 a2 b(b1)) c")
  expect(moved("b1", "inside", "c")).toBe("a(a1 a2) b() c(b1)")
  expect(brief(DATA)).toBe("a(a1 a2) b(b1) c")

  // Nhánh không đổi giữ nguyên tham chiếu, để React.memo của nơi dùng không vẽ lại.
  const next = moveTreeItem(DATA, {
    value: "c",
    position: "before",
    target: "a",
  })
  expect(next[1]).toBe(DATA[0])
  expect(next[2]).toBe(DATA[1])
})

test("lib/tree: chuyển vào chính nó, vào mục con, tới mục không có thì cây giữ nguyên", () => {
  for (const move of [
    { value: "a", position: "inside", target: "a" },
    { value: "a", position: "after", target: "a1" },
    { value: "a", position: "before", target: "x" },
    { value: "x", position: "before", target: "a" },
  ] as const)
    expect(moveTreeItem(DATA, move), JSON.stringify(move)).toBe(DATA)
})

test("lib/tree: ô chọn của nhánh theo các mục bên trong, mục khoá giữ riêng", () => {
  const items = [
    {
      value: "a",
      children: [
        { value: "a1" },
        { value: "a2", children: [{ value: "x" }, { value: "y" }] },
        { value: "a3", disabled: true },
      ],
    },
    { value: "b" },
  ]
  const ticks = (selected: string[]) => {
    const { on, mixed } = treeTicks(items, selected)
    return [[...on].sort().join(" "), [...mixed].sort().join(" ")]
  }
  expect(ticks([])).toEqual(["", ""])
  expect(ticks(["x"])).toEqual(["x", "a a2"])
  // Mọi mục bên trong đã chọn thì nhánh cũng là đã chọn; a3 bị khoá nên không tính.
  expect(ticks(["x", "y"])).toEqual(["a2 x y", "a"])
  expect(ticks(["a1", "x", "y"])).toEqual(["a a1 a2 x y", ""])
  // Chọn nhánh là chọn mọi mục bên trong, trừ mục khoá.
  expect(ticks(["a"])).toEqual(["a a1 a2 x y", ""])
  expect(ticks(["a3"])).toEqual(["a3", ""])

  expect(tickTreeItem(items, [], "a2")).toEqual(["a2", "x", "y"])
  expect(tickTreeItem(items, ["x"], "a")).toEqual(["a", "a1", "a2", "x", "y"])
  // Bỏ một mục trong nhánh đang chọn hết: các mục còn lại vẫn được chọn.
  expect(tickTreeItem(items, ["a"], "x")).toEqual(["a1", "y"])
  expect(tickTreeItem(items, ["a", "a3"], "a")).toEqual(["a3"])
  // Mục cây không biết chỉ đổi chính nó.
  expect(tickTreeItem(items, ["b"], "z")).toEqual(["b", "z"])
})

const treeOf = (scope: Page | Locator, name: string) =>
  scope.getByRole("tree", { name, exact: true })
const itemOf = (tree: Locator, value: string) =>
  tree.locator(`[role=treeitem][data-value="${value}"]`)
const rowOf = (tree: Locator, value: string) =>
  itemOf(tree, value).locator("> [data-slot=tree-view-row]")
const gripOf = (tree: Locator, value: string) =>
  rowOf(tree, value).locator("[data-slot=tree-view-handle]")
/** Các mục đang thấy, mỗi cấp thêm một dấu chấm: ["A", ".A1", "..A1a"]. */
const shape = (tree: Locator) =>
  tree
    .getByRole("treeitem")
    .evaluateAll((els) =>
      els.map(
        (el) =>
          ".".repeat(Number(el.getAttribute("aria-level")) - 1) +
          (el as HTMLElement).dataset.label
      )
    )
/** Câu báo cho trình đọc màn hình. */
const said = (tree: Locator) =>
  tree.locator("xpath=following-sibling::*[@role='status']")
/** Các lần onMove được gọi. */
const moves = (tree: Locator) => tree.locator("xpath=following-sibling::output")

const START = ["A", ".A1", ".A2", "B", "C", ".C1", "D", "E"]

async function open(page: Page, name = "Cây chính") {
  await page.goto(PAGE)
  await ready(page)
  return treeOf(page, name)
}

test("bàn phím: Alt cùng mũi tên chuyển lên xuống, vào ra; focus theo mục và có câu báo", async ({
  page,
}) => {
  const tree = await open(page)
  await expect.poll(() => shape(tree)).toEqual(START)
  await tree.focus()
  await page.keyboard.press("ArrowDown")
  const a1 = itemOf(tree, "A1")
  await expect(a1).toBeFocused()
  // Tên của mục không kéo theo tên tay kéo nằm trong nó.
  await expect(a1).toHaveAccessibleName("A1")

  await page.keyboard.press("Alt+ArrowDown")
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A2", ".A1", "B", "C", ".C1", "D", "E"])
  await expect(a1).toBeFocused()
  await expect(said(tree)).toHaveText("A1 moved to 2 of 2 in A")

  // Vào mục phía trên: thành mục con cuối cùng của nó, nhánh đó mở ra. Mục là một phần tử mới trong DOM mà focus vẫn theo.
  await page.keyboard.press("Alt+ArrowRight")
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A2", "..A1", "B", "C", ".C1", "D", "E"])
  await expect(a1).toBeFocused()
  expect(await a1.evaluate((el) => el.matches(":focus-visible"))).toBe(true)
  await expect(said(tree)).toHaveText("A1 moved to 1 of 1 in A2")

  // Ra khỏi nhánh: đứng ngay sau nhánh đó; hai lần thì ra tới cấp ngoài cùng.
  await page.keyboard.press("Alt+ArrowLeft")
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A2", ".A1", "B", "C", ".C1", "D", "E"])
  await page.keyboard.press("Alt+ArrowLeft")
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A2", "A1", "B", "C", ".C1", "D", "E"])
  await expect(a1).toBeFocused()
  await expect(said(tree)).toHaveText("A1 moved to 2 of 6")
  // Đúng một điểm Tab sau mọi lần chuyển.
  await expect(tree.locator("[role=treeitem][tabindex='0']")).toHaveCount(1)
  await expect(tree).not.toHaveAttribute("tabindex", "0")
})

test("bàn phím: hết chỗ, mục khoá, mục đứng yên thì không chuyển và có báo", async ({
  page,
}) => {
  const tree = await open(page)
  await page.evaluate(() => {
    window.addEventListener("keydown", (e) => {
      document.body.dataset.kept = String(e.defaultPrevented)
    })
  })
  const refuse = async (value: string, key: string) => {
    await itemOf(tree, value).focus()
    await page.keyboard.press(key)
    await expect(said(tree)).toHaveText(`${value} can’t move there`)
    // Cây giữ phím cả khi không chuyển được: Alt cùng ← mà để lọt là trình duyệt quay lại trang trước.
    await expect(page.locator("body")).toHaveAttribute("data-kept", "true")
  }
  await refuse("A", "Alt+ArrowUp")
  await refuse("E", "Alt+ArrowDown")
  await refuse("A", "Alt+ArrowLeft")
  await refuse("C", "Alt+ArrowUp")
  await refuse("D", "Alt+ArrowUp")
  await expect(moves(tree)).toHaveText("")
  // Đang bị khoá thì không nhận thêm mục nào.
  await itemOf(tree, "E").focus()
  await page.keyboard.press("Alt+ArrowUp")
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", "C", ".C1", "E", "D"])
  await refuse("E", "Alt+ArrowRight")
  await expect(moves(tree)).toHaveText("E before D")
  // Mục khoá và mục đứng yên không có tay kéo.
  await expect(gripOf(tree, "C")).toHaveCount(0)
  await expect(gripOf(tree, "D")).toHaveCount(0)
  await expect(gripOf(tree, "E")).toHaveCount(1)
})

test("menu của tay kéo: bấm liền nhiều lần, menu đứng yên; vào ra thì đóng, focus về tay kéo", async ({
  page,
}) => {
  const tree = await open(page)
  // Tay run vài px trong lúc bấm vẫn là bấm, không phải kéo.
  await rowOf(tree, "E").hover()
  const grip = (await gripOf(tree, "E").boundingBox())!
  await page.mouse.move(grip.x + 10, grip.y + 10)
  await page.mouse.down()
  await page.mouse.move(grip.x + 12, grip.y + 12)
  await page.mouse.up()
  const menu = page.getByRole("menu", { name: "Move E" })
  await settled(menu)
  const place = await menu.boundingBox()
  const option = (name: string) => menu.getByRole("menuitem", { name })
  await expect(option("Move down")).toBeDisabled()
  await expect(option("Move out")).toBeDisabled()
  await expect(option("Move into D")).toBeEnabled()

  await option("Move up").click()
  await option("Move up").click()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", "E", "C", ".C1", "D"])
  await expect(said(tree)).toHaveText("E moved to 3 of 5")
  // Đã chuyển hai chỗ: dòng Vào, Ra nói tên các mục đang ở quanh nó, menu không chạy theo.
  await expect(option("Move into B")).toBeEnabled()
  expect(await menu.boundingBox()).toEqual(place)

  await option("Move into B").click()
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", ".B1", ".E", "C", ".C1", "D"])
  await expect(gripOf(tree, "E")).toBeFocused()
  await expect(moves(tree)).toHaveText("E before D, E before C, E inside B")
})

test("menu của tay kéo: chỉ dùng phím", async ({ page }) => {
  const tree = await open(page)
  await itemOf(tree, "B").focus()
  // Tab từ mục tới tay kéo của chính nó, Tab nữa thì ra khỏi cây.
  await page.keyboard.press("Tab")
  await expect(gripOf(tree, "B")).toBeFocused()
  await expect(gripOf(tree, "B")).toHaveCSS("opacity", "1")
  await page.keyboard.press("Enter")
  const menu = page.getByRole("menu", { name: "Move B" })
  await settled(menu)
  await expect(menu.getByRole("menuitem", { name: "Move up" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect
    .poll(() => shape(tree))
    .toEqual(["B", "A", ".A1", ".A2", "C", ".C1", "D", "E"])
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(gripOf(tree, "B")).toBeFocused()
  // Phím trên tay kéo không phải phím của mục: Space mở menu, không chọn mục.
  await page.keyboard.press("Space")
  await settled(page.getByRole("menu", { name: "Move B" }))
  await expect(tree.locator("[aria-selected=true]")).toHaveCount(0)
})

/** Nhấn chuột ở tay kéo rồi đi tới điểm cho trước; chưa thả. */
async function carry(
  page: Page,
  tree: Locator,
  value: string,
  to: { x: number; y: number }
) {
  await rowOf(tree, value).hover()
  const box = (await gripOf(tree, value).boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 8 })
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}
/** Điểm trên một hàng: phần nào của chiều cao (0 mép trên, 1 mép dưới), ngang bằng tay kéo để giữ nguyên cấp. */
async function on(tree: Locator, value: string, part: number, dx = 0) {
  const row = (await rowOf(tree, value).boundingBox())!
  return { x: row.x + row.width - 16 + dx, y: row.y + row.height * part }
}
const drop = (tree: Locator) => tree.locator("[data-slot=tree-view-drop]")

test("kéo bằng chuột: khe giữa hai hàng, vào trong một mục, đổi cấp bằng cách kéo ngang", async ({
  page,
}) => {
  const tree = await open(page)
  // Mép trên của A2: khe giữa A1 và A2.
  await carry(page, tree, "E", await on(tree, "A2", 0.1))
  await expect(drop(tree)).toHaveAttribute("data-position", "before")
  await expect(itemOf(tree, "E")).toHaveAttribute("data-dragging")
  await expect(page.locator("[data-slot=tree-view-preview]")).toHaveText("E")
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".E", ".A2", "B", "C", ".C1", "D"])
  await expect(said(tree)).toHaveText("E moved to 2 of 3 in A")
  await expect(itemOf(tree, "E")).toBeFocused()
  expect(
    await itemOf(tree, "E").evaluate((el) => el.matches(":focus-visible")),
    "thả bằng chuột thì không vẽ viền focus"
  ).toBe(false)
  await expect(drop(tree)).toHaveCount(0)
  await expect(page.locator("[data-slot=tree-view-preview]")).toHaveCount(0)

  // Giữa hàng B: vào trong B, nhánh đang đóng mở ra.
  await carry(page, tree, "E", await on(tree, "B", 0.5))
  await expect(drop(tree)).toHaveAttribute("data-position", "inside")
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", ".B1", ".E", "C", ".C1", "D"])

  // Dưới mục cuối của B: giữ cấp 2 thì vẫn ở chỗ cũ, kéo sang trái một cấp thì ra ngoài.
  const start = await carry(page, tree, "E", await on(tree, "E", 0.9))
  await expect(drop(tree)).toHaveCount(0)
  await page.mouse.move(start.x - 24, start.y + 4, { steps: 4 })
  await expect(drop(tree)).toHaveAttribute("data-position", "before")
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", ".B1", "E", "C", ".C1", "D"])
  await expect(moves(tree)).toHaveText("E before A2, E inside B, E before C")
})

test("viết từ phải sang trái: Alt cùng ← là vào, kéo sang phải là ra, vạch và menu soi gương", async ({
  page,
}) => {
  const tree = await open(page)
  /** Kéo E vào giữa A1 và A2: vạch cách mép trái, mép phải của cây bao nhiêu. Tay kéo ở cuối hàng, bên trái khi viết từ phải sang trái. */
  const line = async (rtl: boolean, edges: number[]) => {
    const row = (await rowOf(tree, "A2").boundingBox())!
    const x = rtl ? row.x + 16 : row.x + row.width - 16
    await carry(page, tree, "E", { x, y: row.y + 3 })
    // Trên đường đi vạch còn ở các hàng khác: hỏi tới khi nó tới nơi.
    await expect
      .poll(() =>
        tree.evaluate((el) => {
          const line = el
            .querySelector("[data-slot=tree-view-drop]")
            ?.getBoundingClientRect()
          const frame = el.getBoundingClientRect()
          return (
            line &&
            [line.left - frame.left, frame.right - line.right].map(Math.round)
          )
        })
      )
      .toEqual(edges)
    await page.keyboard.press("Escape")
    await page.mouse.up()
  }
  // Vạch của cấp 2 thụt vào 32 px.
  await line(false, [32, 0])
  await page.evaluate(() => {
    document.documentElement.dir = "rtl"
  })
  await line(true, [0, 32])

  const e = itemOf(tree, "E")
  await e.focus()
  await page.keyboard.press("Alt+ArrowLeft")
  const inside = ["A", ".A1", ".A2", "B", "C", ".C1", "D", ".E"]
  await expect.poll(() => shape(tree)).toEqual(inside)
  await page.keyboard.press("Alt+ArrowRight")
  await expect.poll(() => shape(tree)).toEqual(START)

  // Menu của tay kéo: mở về bên trái, phím ghi trong menu là phím chạy thật.
  await rowOf(tree, "E").hover()
  await gripOf(tree, "E").click()
  const menu = page.getByRole("menu", { name: "Move E" })
  await settled(menu)
  const [list, grip] = [
    (await menu.boundingBox())!,
    (await gripOf(tree, "E").boundingBox())!,
  ]
  expect(list.x + list.width).toBeLessThanOrEqual(grip.x)
  const into = menu.getByRole("menuitem", { name: "Move into D" })
  await expect(into).toHaveAttribute("aria-keyshortcuts", "Alt+ArrowLeft")
  await expect(into).toContainText("←")
  await into.click()
  await expect.poll(() => shape(tree)).toEqual(inside)
  await expect(page.getByRole("menu")).toHaveCount(0)

  // Dưới mục cuối của D: kéo sang phải một cấp thì ra ngoài.
  const row = (await rowOf(tree, "E").boundingBox())!
  const from = await carry(page, tree, "E", {
    x: row.x + 16,
    y: row.y + row.height * 0.9,
  })
  await expect(drop(tree)).toHaveCount(0)
  await page.mouse.move(from.x + 24, from.y + 4, { steps: 4 })
  await expect(drop(tree)).toHaveAttribute("data-position", "after")
  await page.mouse.up()
  await expect.poll(() => shape(tree)).toEqual(START)
})

test("kéo bằng chuột: trước hàng đầu, sau hàng cuối, trước mục liền trên", async ({
  page,
}) => {
  const tree = await open(page)
  // B lên trước A: A là mục liền trên B, đây vẫn là một chỗ mới.
  await carry(page, tree, "B", await on(tree, "A", 0.1))
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["B", "A", ".A1", ".A2", "C", ".C1", "D", "E"])
  // Dưới hàng cuối, quá đáy cây một chút: vẫn là cuối cây.
  const box = (await tree.boundingBox())!
  await carry(page, tree, "B", {
    x: box.x + box.width - 16,
    y: box.y + box.height + 20,
  })
  await expect(drop(tree)).toHaveAttribute("data-position", "after")
  // Vạch nằm trọn trong cây, không làm khung cuộn dài thêm.
  const line = (await drop(tree).boundingBox())!
  expect(line.y + line.height).toBeLessThanOrEqual(box.y + box.height)
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "C", ".C1", "D", "E", "B"])
})

test("kéo bằng chuột: thả ngoài cây, thả tại chỗ, Escape thì không đổi gì, cũng không thành bấm", async ({
  page,
}) => {
  const tree = await open(page)
  const box = (await tree.boundingBox())!
  // Ra ngoài cây hơn 48 px.
  await carry(page, tree, "B", { x: box.x + box.width + 90, y: box.y + 60 })
  await expect(page.locator("[data-slot=tree-view-preview]")).toBeVisible()
  await expect(drop(tree)).toHaveCount(0)
  await page.mouse.up()
  // Đi một vòng rồi về đúng chỗ.
  await carry(page, tree, "B", await on(tree, "A2", 0.1))
  await expect(drop(tree)).toHaveCount(1)
  const back = await on(tree, "B", 0.5)
  await page.mouse.move(back.x, back.y, { steps: 4 })
  await expect(drop(tree)).toHaveCount(0)
  await page.mouse.up()
  // Escape: hết kéo ngay, kể cả khi chưa thả chuột.
  await carry(page, tree, "B", await on(tree, "A2", 0.1))
  await expect(drop(tree)).toHaveCount(1)
  await page.keyboard.press("Escape")
  await expect(drop(tree)).toHaveCount(0)
  await expect(page.locator("[data-slot=tree-view-preview]")).toHaveCount(0)
  await page.mouse.up()
  await page.waitForTimeout(150)

  await expect(moves(tree)).toHaveText("")
  expect(await shape(tree)).toEqual(START)
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(tree.locator("[aria-selected=true]")).toHaveCount(0)
  await expect(itemOf(tree, "B")).toHaveAttribute("aria-expanded", "false")
})

test("kéo bằng chuột: không vào được mục khoá và mục con của chính nó", async ({
  page,
}) => {
  const tree = await open(page)
  // Giữa hàng C (khoá): chỉ còn khe trên hoặc khe dưới; khe dưới C là bên trong C nên cũng không được.
  await carry(page, tree, "E", await on(tree, "C", 0.4))
  await expect(drop(tree)).toHaveAttribute("data-position", "before")
  const under = await on(tree, "C", 0.7)
  await page.mouse.move(under.x, under.y, { steps: 3 })
  await expect(drop(tree)).toHaveCount(0)
  await page.keyboard.press("Escape")
  await page.mouse.up()

  // A mang theo A1, A2: trên các hàng đó không có chỗ đặt.
  await carry(page, tree, "A", await on(tree, "A2", 0.5))
  await expect(page.locator("[data-slot=tree-view-preview]")).toBeVisible()
  await expect(drop(tree)).toHaveCount(0)
  await page.keyboard.press("Escape")
  await page.mouse.up()
})

test("kéo bằng chuột: dừng trên nhánh đóng 0,6 giây thì nhánh mở, đặt được vào trong", async ({
  page,
}) => {
  const tree = await holdClock(page, () => open(page))
  await carry(page, tree, "E", await on(tree, "B", 0.5))
  await page.clock.runFor(550)
  await expect(itemOf(tree, "B")).toHaveAttribute("aria-expanded", "false")
  await page.clock.runFor(150)
  await expect(itemOf(tree, "B")).toHaveAttribute("aria-expanded", "true")
  // Đưa tiếp vào trước mục con vừa hiện ra.
  const child = await on(tree, "B1", 0.1)
  await page.mouse.move(child.x, child.y, { steps: 3 })
  await page.clock.runFor(50)
  await expect(drop(tree)).toHaveAttribute("data-position", "before")
  await page.mouse.up()
  await expect
    .poll(() => shape(tree))
    .toEqual(["A", ".A1", ".A2", "B", ".E", ".B1", "C", ".C1", "D"])
})

test("kéo tới mép khung cuộn thì khung tự cuộn, trang đứng yên", async ({
  page,
}) => {
  const tree = await open(page, "Cây dài")
  const box = (await tree.boundingBox())!
  await carry(page, tree, "Mục 2", {
    x: box.x + box.width - 30,
    y: box.y + box.height - 6,
  })
  await expect
    .poll(() => tree.evaluate((el) => el.scrollTop), { timeout: 10_000 })
    .toBeGreaterThan(600)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  await page.mouse.up()
  // Tới một chỗ ở cuối danh sách, chỗ lúc đầu không thấy (khung dừng ở đâu tuỳ máy: giữa hai mục, hoặc giữa một mục là vào trong).
  await expect(said(tree)).toHaveText(
    /^Mục 2 moved to ((2\d|30) of 30|1 of 1 in Mục (2\d|30))$/
  )
  // Thả ngay ở hàng đang khuất một phần: khung cuộn thêm để thấy trọn mục vừa tới.
  await inFullView(rowOf(tree, "Mục 2"))
})

test("chuyển bằng menu ra khỏi phần đang thấy: khung cuộn theo mục, menu đứng yên", async ({
  page,
}) => {
  const tree = await open(page, "Cây dài")
  await itemOf(tree, "Mục 7").evaluate((el) =>
    el.scrollIntoView({ block: "end", behavior: "instant" })
  )
  await rowOf(tree, "Mục 7").hover()
  await gripOf(tree, "Mục 7").click()
  const menu = page.getByRole("menu", { name: "Move Mục 7" })
  await settled(menu)
  const { x, y } = (await menu.boundingBox())!
  for (const place of [8, 9, 10]) {
    await menu.getByRole("menuitem", { name: "Move down" }).click()
    await expect(said(tree)).toHaveText(`Mục 7 moved to ${place} of 30`)
    await inFullView(rowOf(tree, "Mục 7"))
  }
  // Bề rộng theo chữ ("Move into Mục 10" dài hơn "Move into Mục 6"), chỗ đứng thì không đổi.
  expect(await menu.boundingBox()).toMatchObject({ x, y })
})

test("nhánh mở ra giữa lúc kéo làm cây dài quá khung: vẫn tự cuộn", async ({
  page,
}) => {
  const tree = await open(page, "Cây dài dần")
  await carry(page, tree, "Tệp", await on(tree, "Kho", 0.5))
  await expect(itemOf(tree, "Kho")).toHaveAttribute("aria-expanded", "true")
  const box = (await tree.boundingBox())!
  await page.mouse.move(box.x + box.width - 30, box.y + box.height - 6, {
    steps: 4,
  })
  await expect
    .poll(() => tree.evaluate((el) => el.scrollTop), { timeout: 10_000 })
    .toBeGreaterThan(600)
  await page.keyboard.press("Escape")
  await page.mouse.up()
  await expect(moves(tree)).toHaveText("")
})

test("trong Dialog: Escape chỉ huỷ lần kéo, lần sau mới đóng Dialog", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Mở Dialog" }).click()
  const dialog = page.getByRole("dialog", { name: "Sắp xếp" })
  await settled(dialog)
  const tree = treeOf(dialog, "Cây trong Dialog")
  await carry(page, tree, "E", await on(tree, "A2", 0.1))
  await expect(drop(tree)).toHaveCount(1)
  await page.keyboard.press("Escape")
  await expect(drop(tree)).toHaveCount(0)
  await page.mouse.up()
  await page.waitForTimeout(400)
  await expect(dialog).toBeVisible()
  await expect(moves(tree)).toHaveText("")

  await carry(page, tree, "E", await on(tree, "A2", 0.1))
  await page.mouse.up()
  await expect(said(tree)).toHaveText("E moved to 2 of 3 in A")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
})

test("dữ liệu đổi trễ: vẫn báo khi mục tới nơi, không giật focus của người đã sang chỗ khác", async ({
  page,
}) => {
  const tree = await holdClock(page, () => open(page, "Đổi trễ"))
  const later = () => page.clock.runFor(500)
  await itemOf(tree, "E").focus()
  await page.keyboard.press("Alt+ArrowUp")
  await expect(moves(tree)).toHaveText("E before D")
  await expect(said(tree)).toHaveText("")
  await later()
  await expect(said(tree)).toHaveText("E moved to 4 of 5")
  await expect(itemOf(tree, "E")).toBeFocused()

  await page.keyboard.press("Alt+ArrowLeft")
  await expect(said(tree)).toHaveText("E can’t move there")
  await itemOf(tree, "A2").focus()
  await page.keyboard.press("Alt+ArrowLeft")
  const other = page.getByRole("button", { name: "Mở Dialog" })
  await other.focus()
  await later()
  await expect(said(tree)).toHaveText("A2 moved to 2 of 6")
  await expect(other).toBeFocused()
})

test("mục đang giữ focus bị xoá: focus sang mục cùng chỗ, cây còn đúng một điểm Tab", async ({
  page,
}) => {
  const tree = await open(page)
  await itemOf(tree, "A1").focus()
  await page.keyboard.press("Delete")
  await expect(itemOf(tree, "A2")).toBeFocused()
  await expect(tree.locator("[role=treeitem][tabindex='0']")).toHaveCount(1)
  await expect(tree).not.toHaveAttribute("tabindex", "0")
  // Mục cuối cây: focus về mục cuối còn lại.
  await itemOf(tree, "E").focus()
  await page.keyboard.press("Delete")
  await expect(itemOf(tree, "D")).toBeFocused()
  // Shift và Tab ra khỏi cây được.
  await page.keyboard.press("Shift+Tab")
  await expect(tree.locator(":focus")).toHaveCount(0)
})

test("mục giữ điểm Tab bị xoá từ bên ngoài: focus ở yên, vẫn Tab vào cây được", async ({
  page,
}) => {
  const tree = await open(page)
  await itemOf(tree, "E").focus()
  const remove = page.getByRole("button", { name: "Xoá E" })
  // Bấm bằng phím: vừa bấm chuột vào nút thì Shift Tab của Safari đứng yên ở nút đó, trang trống cũng vậy.
  await standOn(remove)
  await page.keyboard.press("Enter")
  await expect(itemOf(tree, "E")).toHaveCount(0)
  await expect(remove).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(itemOf(tree, "A")).toBeFocused()
})

test.describe("tương phản cao", () => {
  test.use({ forcedColors: "active" })
  test("chỗ sẽ đặt vẽ bằng Highlight", async ({ page }) => {
    const tree = await open(page)
    const highlight = await page.evaluate(() => {
      const probe = document.createElement("div")
      probe.style.color = "Highlight"
      document.body.append(probe)
      const { color } = getComputedStyle(probe)
      probe.remove()
      return color
    })
    await carry(page, tree, "E", await on(tree, "A2", 0.1))
    await expect(drop(tree)).toHaveCSS("border-top-color", highlight)
    const middle = await on(tree, "B", 0.5)
    await page.mouse.move(middle.x, middle.y, { steps: 3 })
    await expect(drop(tree)).toHaveAttribute("data-position", "inside")
    await expect(drop(tree)).toHaveCSS("border-left-color", highlight)
    await page.mouse.up()
  })
})

test("menu của tay kéo: màn rộng thì mở bên phải, màn hẹp thì mở dưới hàng, không che mục đang chuyển", async ({
  page,
}) => {
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 700 })
    const tree = await open(page)
    await rowOf(tree, "A2").hover()
    await gripOf(tree, "A2").click()
    const menu = page.getByRole("menu", { name: "Move A2" })
    await settled(menu)
    const row = (await rowOf(tree, "A2").boundingBox())!
    const box = (await menu.boundingBox())!
    if (width === 1280) expect(box.x).toBeGreaterThan(row.x + row.width)
    else
      expect(box.y, `rộng ${width}`).toBeGreaterThanOrEqual(
        row.y + row.height - 4
      )
    expect(box.x).toBeGreaterThanOrEqual(8)
    expect(box.x + box.width).toBeLessThanOrEqual(width - 8)
  }
})

test.describe("màn hình chạm", { tag: "@chromium" }, () => {
  test.use({ hasTouch: true, isMobile: true })
  test("tay kéo luôn hiện; chạm thì mở menu, kéo thì chuyển mục và trang không cuộn", async ({
    page,
  }) => {
    const tree = await open(page)
    await expect(gripOf(tree, "B")).toHaveCSS("opacity", "1")
    await gripOf(tree, "B").tap()
    const menu = page.getByRole("menu", { name: "Move B" })
    await settled(menu)
    // Màn hình chạm không có phím Alt.
    await expect(menu.locator("[data-slot=menu-shortcut]").first()).toBeHidden()
    await menu.getByRole("menuitem", { name: "Move up" }).tap()
    await expect
      .poll(() => shape(tree))
      .toEqual(["B", "A", ".A1", ".A2", "C", ".C1", "D", "E"])
    await page.keyboard.press("Escape")
    await expect(page.getByRole("menu")).toHaveCount(0)

    const grip = (await gripOf(tree, "E").boundingBox())!
    const from = { x: grip.x + 12, y: grip.y + 12 }
    const to = await on(tree, "A2", 0.1)
    const cdp = await page.context().newCDPSession(page)
    const touch = (type: string, points: { x: number; y: number }[]) =>
      cdp.send("Input.dispatchTouchEvent", {
        type: type as "touchStart",
        touchPoints: points,
      })
    await touch("touchStart", [from])
    for (let step = 1; step <= 10; step++) {
      await touch("touchMove", [
        {
          x: from.x + ((to.x - from.x) * step) / 10,
          y: from.y + ((to.y - from.y) * step) / 10,
        },
      ])
      await page.waitForTimeout(16)
    }
    await expect(drop(tree)).toHaveAttribute("data-position", "before")
    // Bản xem trước nằm phía trên ngón tay.
    const chip = (await page
      .locator("[data-slot=tree-view-preview]")
      .boundingBox())!
    expect(chip.y + chip.height).toBeLessThan(to.y)
    await touch("touchEnd", [])
    await expect
      .poll(() => shape(tree))
      .toEqual(["B", "A", ".A1", ".E", ".A2", "C", ".C1", "D"])
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
    await expect(page.getByRole("menu")).toHaveCount(0)
  })
})

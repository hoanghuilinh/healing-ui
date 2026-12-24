import { expect, test, type Locator } from "@playwright/test"

import { token } from "./colors"

// Tree view theo APG: một điểm Tab, mũi tên, mở thu, về cha, Home End, gõ chữ, chọn, chọn nhiều. Chuyển chỗ: tests/tree-move.spec.ts.
const PAGE = "/docs/components/tree-view"
const LAB = "/review/tree-view-move"

test("tree view: phím theo APG", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const tree = page.getByRole("tree", { name: "Tệp dự án", exact: true })
  const item = (name: string) => tree.getByRole("treeitem", { name, exact: true })
  // Tab vào cây: tới mục đã chọn, sau đó chỉ một mục có tabindex 0.
  await tree.focus()
  await expect(item("button.tsx")).toBeFocused()
  await expect(tree.locator("[role=treeitem][tabindex='0']")).toHaveCount(1)
  await expect(tree).not.toHaveAttribute("tabindex", "0")
  await expect(item("button.tsx")).toHaveAttribute("aria-selected", "true")
  await expect(item("button.tsx")).toHaveAttribute("aria-level", "3")
  await page.keyboard.press("ArrowDown")
  await expect(item("dialog.tsx")).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(item("components")).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(item("components")).toHaveAttribute("aria-expanded", "false")
  await expect(item("dialog.tsx")).toHaveCount(0)
  await page.keyboard.press("ArrowRight")
  await expect(item("components")).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowRight")
  await expect(item("button.tsx")).toBeFocused()
  await page.keyboard.press("End")
  await expect(item("pnpm-lock.yaml")).toBeFocused()
  await page.keyboard.press("Home")
  await expect(item("src")).toBeFocused()
  await page.keyboard.press("r")
  await expect(item("README.md")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(item("README.md")).toHaveAttribute("aria-selected", "true")
  await expect(item("button.tsx")).toHaveAttribute("aria-selected", "false")
  // Cao 32 (sm).
  expect((await item("README.md").locator("[data-slot=tree-view-row]").boundingBox())?.height).toBe(32)
})

test("tree view: chọn nhiều, nhánh theo các mục bên trong", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const tree = page.getByRole("tree", { name: "Danh mục" })
  // Tên của nhánh chỉ có nhãn và số đếm, không kéo theo tên các mục con.
  const item = (name: string) => tree.getByRole("treeitem", { name, exact: true })
  const fashion = item("Thời trang 3")
  const home = item("Nhà cửa 2")
  const box = (el: Locator) => el.locator("> [data-slot=tree-view-row] [data-slot=tree-view-box]")
  await expect(tree).toHaveAttribute("aria-multiselectable", "true")
  // Mới chọn Áo: nhánh ở trạng thái chọn một phần, có nền của mục đã chọn như Figma.
  await expect(fashion).toHaveAttribute("aria-checked", "mixed")
  await expect(fashion.locator("> [data-slot=tree-view-row]")).toHaveCSS("background-color", await token(page, "--color-bg-secondary"))
  await item("Quần").click()
  await item("Giày").click()
  await expect(fashion).toHaveAttribute("aria-checked", "true")
  // Bấm hàng của nhánh chỉ mở, thu; bấm ô chọn mới chọn cả nhánh.
  await home.click()
  await expect(home).toHaveAttribute("aria-expanded", "true")
  await expect(home).toHaveAttribute("aria-checked", "false")
  await box(home).click()
  await expect(home).toHaveAttribute("aria-expanded", "true")
  await expect(item("Bếp")).toHaveAttribute("aria-checked", "true")
  await expect(item("Phòng tắm")).toHaveAttribute("aria-checked", "true")
  // Bỏ một mục: nhánh về một phần. Space ở nhánh một phần thì chọn hết, thêm lần nữa thì bỏ hết.
  await item("Bếp").click()
  await expect(home).toHaveAttribute("aria-checked", "mixed")
  await home.focus()
  await page.keyboard.press("Space")
  await expect(home).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Space")
  await expect(home).toHaveAttribute("aria-checked", "false")
  await expect(item("Phòng tắm")).toHaveAttribute("aria-checked", "false")
  await expect(tree.locator("[aria-selected]")).toHaveCount(0)
})

test("tree view: cascade nhận dữ liệu cây, tắt được, mục khoá giữ riêng", async ({ page }) => {
  await page.goto(LAB)
  await page.waitForLoadState("networkidle")
  const checked = (tree: Locator) =>
    tree.getByRole("treeitem").evaluateAll((els) => els.map((el) => `${el.getAttribute("data-value")} ${el.getAttribute("aria-checked")}`))
  const press = (tree: Locator, value: string) => tree.locator(`[data-value="${value}"] > [data-slot=tree-view-row] [data-slot=tree-view-box]`).click()
  // Mục nằm trong component riêng của nơi dùng: cây đọc cấu trúc từ cascade.
  const fromData = page.getByRole("tree", { name: "Đọc từ dữ liệu" })
  await press(fromData, "Vùng 1")
  expect(await checked(fromData)).toEqual(["Vùng 1 true", "Kho 1 true", "Kho 2 false", "Kho 3 true", "Vùng 2 false"])
  await press(fromData, "Kho 3")
  expect(await checked(fromData)).toEqual(["Vùng 1 mixed", "Kho 1 true", "Kho 2 false", "Kho 3 false", "Vùng 2 false"])
  // cascade={false}: mỗi mục một ô.
  const apart = page.getByRole("tree", { name: "Chọn riêng" })
  await press(apart, "Vùng 1")
  expect(await checked(apart)).toEqual(["Vùng 1 true", "Kho 1 false", "Kho 2 false", "Kho 3 false", "Vùng 2 false"])
})

test("tree view: bấm chevron chỉ mở, thu; nút ở cuối hàng làm việc của nó", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const tree = page.getByRole("tree", { name: "Tệp dự án", exact: true })
  const lib = tree.locator("[data-value=lib]")
  await lib.locator("[data-slot=tree-view-arrow]").first().click()
  await expect(lib).toHaveAttribute("aria-expanded", "true")
  await expect(lib).toHaveAttribute("aria-selected", "false")
  await lib.getByText("lib", { exact: true }).click()
  await expect(lib).toHaveAttribute("aria-expanded", "false")
  await expect(lib).toHaveAttribute("aria-selected", "true")

  await page.goto(LAB)
  await page.waitForLoadState("networkidle")
  const branch = page.getByRole("tree", { name: "Có nút" }).getByRole("treeitem")
  const button = branch.getByRole("button", { name: "Xoá" })
  await button.click()
  await button.press("Enter")
  await button.press("Space")
  await expect(branch).toHaveAttribute("aria-expanded", "false")
  await expect(branch).toHaveAttribute("aria-selected", "false")
  await branch.press("Enter")
  await expect(branch).toHaveAttribute("aria-selected", "true")
})

test("tree view: số đo theo Figma (bo 6, icon cách chữ)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  // Figma .Tree view item: bo 6; icon cách chữ 6 (sm), 8 (md).
  const gap = (name: string) =>
    page
      .getByRole("tree", { name, exact: true })
      .locator("[data-slot=tree-view-row] > span.flex-1")
      .first()
      .evaluate((el) => getComputedStyle(el).columnGap)
  const row = page.getByRole("tree", { name: "Tệp dự án", exact: true }).locator("[data-slot=tree-view-row]").first()
  await expect(row).toHaveCSS("border-top-left-radius", "6px")
  expect(await gap("Tệp dự án")).toBe("6px")
  expect(await gap("Tệp dự án (md)")).toBe("8px")
})

test("tree view: mỗi cấp lùi 24, đường nối liền nét từ chevron của nhánh tới mục cuối (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [name, height, bend] of [["Tệp dự án", 32, 10], ["Tệp dự án (md)", 36, 12]] as const) {
    const rows = await page.getByRole("tree", { name, exact: true }).evaluate((tree) => {
      const left = tree.getBoundingClientRect().left
      const px = (value: string) => parseFloat(value)
      return Array.from(tree.querySelectorAll("[role=treeitem]"), (li) => {
        const row = li.firstElementChild as HTMLElement
        const item = li.getBoundingClientRect()
        const rect = row.getBoundingClientRect()
        const line = getComputedStyle(li, "::after")
        const elbow = getComputedStyle(row, "::before")
        const drawn = (style: CSSStyleDeclaration) => style.content !== "none" && style.display !== "none"
        const kind = drawn(line) ? "line" : drawn(elbow) ? "elbow" : null
        const style = kind === "line" ? line : elbow
        return {
          level: Number(li.getAttribute("aria-level")),
          first: li === li.parentElement!.firstElementChild,
          last: li === li.parentElement!.lastElementChild,
          mark: row.firstElementChild!.getBoundingClientRect().left - left,
          top: rect.top,
          bottom: rect.bottom,
          kind,
          x: px(style.left),
          from: kind === "line" ? item.top + px(style.top) : rect.top + px(style.top),
          to: kind === "line" ? item.bottom - px(style.bottom) : rect.bottom - px(style.bottom),
          width: px(style.width),
          color: style.borderLeftColor,
        }
      })
    })
    const color = await page.evaluate(() => {
      const probe = document.createElement("div")
      probe.style.color = "var(--color-border-primary)"
      document.body.append(probe)
      const value = getComputedStyle(probe).color
      probe.remove()
      return value
    })
    expect(rows.length).toBeGreaterThan(6)
    rows.forEach((row, i) => {
      // Chevron (hoặc chỗ trống của nó) của cấp n bắt đầu ở 8 + 24 (n - 1).
      expect(row.mark, `${name} hàng ${i + 1}`).toBe(8 + 24 * (row.level - 1))
      expect(row.kind, `${name} hàng ${i + 1}`).toBe(row.level === 1 ? null : row.last ? "elbow" : "line")
      if (row.level === 1) return
      // Thẳng tâm chevron của nhánh cha, bắt đầu ngay dưới hàng trên, đoạn sau nối đúng chỗ đoạn trước dừng.
      expect(row.x + 0.5).toBe(8 + 24 * (row.level - 2) + 8)
      expect(row.color).toBe(color)
      const before = rows.slice(0, i).findLast((other) => other.level <= row.level)!
      expect(row.from).toBe(row.first ? before.bottom - 3 : before.to)
      if (row.last) {
        expect(row.to - 0.5).toBe(row.top + height / 2)
        expect(row.width).toBe(bend)
      }
    })
  }
})

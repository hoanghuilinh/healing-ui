import { expect, test } from "@playwright/test"

// Tree view theo APG: một điểm Tab, mũi tên, mở thu, về cha, Home End, gõ chữ, chọn, chọn nhiều.
const PAGE = "/docs/components/tree-view"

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

test("tree view: chọn nhiều và bấm chuột", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const tree = page.getByRole("tree", { name: "Danh mục" })
  await expect(tree).toHaveAttribute("aria-multiselectable", "true")
  await tree.getByRole("treeitem", { name: "Quần" }).click()
  await expect(tree.locator("[aria-selected=true]")).toHaveCount(2)
  await tree.getByRole("treeitem", { name: /Nhà cửa/ }).click()
  await expect(tree.getByRole("treeitem", { name: "Bếp" })).toBeVisible()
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

import { expect, test } from "@playwright/test"

// Avatar group (docs/mapping/avatar-group.md): cỡ Avatar và độ chồng theo Figma, ô +N,
// nút thêm có tên và tooltip, bản compact (khung pill, số đếm là chữ).

const PAGE = "/docs/components/avatar-group"

test("avatar group: cỡ, độ chồng, ô +N, nút thêm", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, px, overlap] of [
    ["sm", 24, 4],
    ["md", 32, 8],
    ["lg", 40, 12],
  ] as const) {
    const group = page.getByRole("group", { name: `Ví dụ cỡ ${size}` })
    const items = group.locator("[data-slot=avatar]")
    await expect(items).toHaveCount(5)
    const a = await items.nth(0).boundingBox()
    const b = await items.nth(1).boundingBox()
    expect(a!.height).toBe(px)
    expect(Math.round(b!.x - a!.x)).toBe(px - overlap)
    const add = group.getByRole("button", { name: "Add people" })
    await expect(add).toHaveCSS("border-top-style", "dashed")
    const box = await add.boundingBox()
    expect(box!.height).toBe(px)
    // Nút thêm cách danh sách 8 px.
    const last = await items.nth(4).boundingBox()
    expect(Math.round(box!.x - (last!.x + last!.width))).toBe(8)
  }

  const main = page.getByRole("group", { name: "Thành viên dự án" })
  await expect(main.locator("[data-slot=avatar]")).toHaveCount(6)
  await expect(main.getByText("và 5 người khác")).toBeAttached()
  const add = main.getByRole("button", { name: "Add people" })
  await add.focus()
  await expect(page.getByRole("tooltip")).toHaveText("Add people")

  await expect(page.getByRole("group", { name: "Nhóm đã đủ người" }).getByRole("button")).toBeDisabled()
})

test("avatar group: compact", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, h, avatar] of [
    ["sm", 28, 24],
    ["md", 36, 32],
    ["lg", 44, 40],
  ] as const) {
    const group = page.getByRole("group", { name: `Người xem, cỡ ${size}`, exact: true })
    expect((await group.boundingBox())!.height).toBe(h)
    await expect(group).toHaveCSS("border-radius", "9999px")
    const items = group.locator("[data-slot=avatar]")
    await expect(items).toHaveCount(3)
    const a = await items.nth(0).boundingBox()
    const b = await items.nth(1).boundingBox()
    expect(a!.height).toBe(avatar)
    expect(Math.round(b!.x - a!.x)).toBe(avatar - 2)
    // Số đếm là chữ, cách avatar 6, 8, 10 px.
    await expect(group.locator("[data-slot=avatar-group-count]")).toHaveText("+4và 4 người khác")
    const stroke = page.getByRole("group", { name: `Người xem có viền, cỡ ${size}` })
    await expect(stroke).toHaveCSS("box-shadow", /rgb/)
  }
})

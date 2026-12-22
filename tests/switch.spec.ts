import { expect, test } from "@playwright/test"

// Hành vi Switch (docs/mapping/switch.md): role switch, Space bật tắt, bấm nhãn bật tắt; rãnh và núm theo Figma
// (sm 36 × 20 núm 16, md 44 × 24 núm 20, lg 52 × 28 núm 24; ultra rộng thêm 4, núm 24, 30, 35); lỗi bật nền error-solid.

const PAGE = "/docs/components/switch"

test("switch: role switch, Space bật tắt, bấm nhãn bật tắt", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sw = page.getByRole("switch", { name: "Chế độ tối" })
  await expect(sw).toHaveAttribute("aria-checked", "false")
  await sw.focus()
  await page.keyboard.press("Space")
  await expect(sw).toHaveAttribute("aria-checked", "true")
  await page.getByText("Chế độ tối", { exact: true }).click()
  await expect(sw).toHaveAttribute("aria-checked", "false")
})

test("switch: kích thước rãnh, núm theo size và variant; bật thì núm sát phải", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const rows = await page.locator('section[aria-labelledby="variant"] [data-slot=switch]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      const t = e.querySelector("[data-slot=switch-thumb]")!.getBoundingClientRect()
      return [e.getAttribute("data-variant"), e.getAttribute("data-size"), r.width, r.height, Math.round(t.width), Math.round(r.right - t.right)]
    })
  )
  const want: Record<string, [number, number, number]> = {
    "default/sm": [36, 20, 16], "default/md": [44, 24, 20], "default/lg": [52, 28, 24],
    "ultra/sm": [40, 20, 24], "ultra/md": [48, 24, 30], "ultra/lg": [56, 28, 35],
    "glossy/sm": [36, 20, 16], "glossy/md": [44, 24, 20], "glossy/lg": [52, 28, 24],
  }
  expect(rows).toHaveLength(18)
  for (const [i, [v, s, w, h, tw, gapRight]] of rows.entries()) {
    expect([w, h, tw]).toEqual(want[`${v}/${s}`])
    // Hàng mẫu: tắt rồi bật; bật thì núm cách mép phải 2 px (chờ hết hiệu ứng trượt đã xong khi trang tải).
    if (i % 2 === 1) expect(gapRight).toBe(2)
  }
})

test("switch: lỗi bật nền error-solid, tắt viền border-error; khoá mờ 50%", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const color = (v: string) =>
    page.evaluate((x) => {
      const p = document.createElement("p")
      p.style.color = `var(${x})`
      document.body.append(p)
      const c = getComputedStyle(p).color
      p.remove()
      return c
    }, v)
  const errOn = page.getByRole("switch", { name: "Lỗi, bật" })
  expect(await errOn.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await color("--color-bg-error-solid"))
  const errOff = page.getByRole("switch", { name: "Chia sẻ vị trí" })
  expect(await errOff.evaluate((e) => getComputedStyle(e).boxShadow)).toContain(await color("--color-border-error"))
  expect(await page.getByRole("switch", { name: "Khoá, tắt" }).evaluate((e) => getComputedStyle(e).opacity)).toBe("0.5")
})

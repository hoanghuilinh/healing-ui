import { expect, test } from "@playwright/test"

// Hành vi Link (không phụ thuộc điểm ảnh): href ra thẻ a, không href ra button, khoá, mở tab mới, size, màu.
// Số đo: docs/mapping/link.md.
const PAGE = "/docs/components/link"

test("link: href là thẻ a gạch chân; không href là button", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const a = page.getByRole("link", { name: "Liên kết", exact: true })
  await expect(a).toHaveAttribute("href", "#hierarchy")
  expect(await a.evaluate((el) => getComputedStyle(el).textDecorationLine)).toBe("underline")
  const b = page.getByRole("button", { name: "Sửa" })
  await expect(b).toHaveAttribute("type", "button")
})

test("link: mở tab mới có rel và chữ đọc thêm", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const a = page.getByRole("link", { name: "Mở Figma (opens in a new tab)" })
  await expect(a).toHaveAttribute("rel", /noopener noreferrer/)
  await expect(a).toHaveAttribute("target", "_blank")
})

test("link: khoá thì không còn href, aria-disabled; button disabled", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const a = page.getByRole("link", { name: "Tải hoá đơn" })
  await expect(a).toHaveAttribute("aria-disabled", "true")
  expect(await a.getAttribute("href")).toBeNull()
  await expect(page.getByRole("button", { name: "Đặt làm mặc định" })).toBeDisabled()
})

test("link: size xs, sm, md là 12, 14, 16 px; icon 16, 20, 20; màu theo hierarchy", async ({ page }) => {
  await page.goto("/review/link")
  await page.waitForLoadState("networkidle")
  const links = page.locator("#size [data-slot=link]")
  for (const [i, fs, icon] of [[0, "12px", 16], [1, "14px", 20], [2, "16px", 20]] as const) {
    const l = links.nth(i)
    expect(await l.evaluate((el) => getComputedStyle(el).fontSize)).toBe(fs)
    expect(Math.round((await l.locator("svg").boundingBox())!.width)).toBe(icon)
  }
  const color = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).color)
  const token = (name: string) =>
    page.evaluate((n) => {
      const d = document.createElement("div")
      d.style.color = `var(${n})`
      document.body.append(d)
      const v = getComputedStyle(d).color
      d.remove()
      return v
    }, name)
  expect(await color("#hierarchy [data-slot=link] >> nth=0")).toBe(await token("--color-text-brand-secondary"))
  expect(await color("#hierarchy [data-slot=link] >> nth=1")).toBe(await token("--color-text-tertiary"))
  expect(await color("#disabled [data-slot=link] >> nth=0")).toBe(await token("--color-text-disabled"))
})

test("link: render dùng Next Link, giữ class", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const a = page.getByRole("link", { name: "Trang Button" })
  await expect(a).toHaveAttribute("href", "/docs/components/button")
  await expect(a).toHaveAttribute("data-slot", "link")
})

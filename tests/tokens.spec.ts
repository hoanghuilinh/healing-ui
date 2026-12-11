// Kiểm CSS sinh từ token khớp giá trị Figma, kể cả khi lồng chủ đề 3 cấp (brand, neutral, tối).
import { expect, test } from "@playwright/test"

import { loadTokens, resolveColor, toHex } from "../scripts/lib/tokens.ts"

const all = loadTokens()
const hex = (path: string, ctx: Record<string, string>) => toHex(resolveColor(all, "color", path, ctx))
const BG = "Colors/Background/bg-primary"
const TEXT2 = "Colors/Text/text-secondary"
const SOLID = "Colors/Background/bg-brand-solid"

// "rgb(1, 2, 3)" -> "#010203"
const toHexCss = (rgb: string) =>
  "#" +
  rgb
    .match(/\d+/g)!
    .slice(0, 3)
    .map((n) => Number(n).toString(16).padStart(2, "0"))
    .join("")

test("chủ đề lồng 3 cấp khớp Figma", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/docs/colors")
  const style = (id: string, prop: "backgroundColor" | "color", child?: string) =>
    page
      .getByTestId(id)
      .locator(child ?? ":scope")
      .first()
      .evaluate((el, p) => getComputedStyle(el)[p as "color"], prop)
      .then(toHexCss)

  const n1 = { color: "Light", brand: "Orange", neutral: "Neutral" }
  const n2 = { ...n1, neutral: "Stone" }
  const n3 = { ...n2, color: "Dark" }

  expect(await style("nest-1", "backgroundColor")).toBe(hex(BG, n1))
  expect(await style("nest-1", "backgroundColor", ":scope > span")).toBe(hex(SOLID, n1))
  expect(await style("nest-2", "color", ":scope > p")).toBe(hex(TEXT2, n2))
  expect(await style("nest-3", "backgroundColor")).toBe(hex(BG, n3))
  expect(await style("nest-3", "color", ":scope > p")).toBe(hex(TEXT2, n3))
  expect(await style("nest-3", "backgroundColor", ":scope > span")).toBe(hex(SOLID, n3))
})

test("trang tối (.dark) đổi màu semantic", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/docs/colors")
  await page.evaluate(() => document.documentElement.classList.add("dark"))
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(toHexCss(bg)).toBe(hex(BG, { color: "Dark", brand: "Blue", neutral: "Neutral" }))
})

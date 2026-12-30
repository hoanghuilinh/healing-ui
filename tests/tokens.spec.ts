// Kiểm CSS sinh từ token khớp giá trị Figma, kể cả khi lồng chủ đề 3 cấp (brand, neutral, tối).
import { expect, test } from "@playwright/test"

import { loadTokens, resolveColor, toHex } from "../scripts/lib/tokens.ts"
import { ready } from "./hydrated"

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

test("shadow focus ring đổi theo chủ đề lồng (khe hở lấy bg-primary của khung)", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/docs/colors")
  const ring = (id: string) =>
    page.getByTestId(id).evaluate((el) => {
      const probe = document.createElement("span")
      probe.style.boxShadow = "var(--shadow-focus-ring)"
      el.appendChild(probe)
      const v = getComputedStyle(probe).boxShadow
      probe.remove()
      return v
    })
  const gap = (v: string) => toHexCss(v.match(/rgba?\([^)]*\)/)![0])
  // Lớp trên cùng (đầu danh sách CSS) là khe 2px màu bg-primary.
  expect(gap(await ring("nest-1"))).toBe(hex(BG, { color: "Light", brand: "Orange", neutral: "Neutral" }))
  expect(gap(await ring("nest-3"))).toBe(hex(BG, { color: "Dark", brand: "Orange", neutral: "Stone" }))
})

test("font body là Inter nạp qua next/font", async ({ page }) => {
  await page.goto("/docs")
  const family = await page.evaluate(() => getComputedStyle(document.body).fontFamily)
  expect(family).toMatch(/Inter/)
  expect(family.trim().startsWith("ui-sans-serif")).toBe(false)
  await page.evaluate(() => document.fonts.ready)
  const loaded = await page.evaluate(() =>
    [...document.fonts].some((f) => /Inter/.test(f.family) && f.status === "loaded")
  )
  expect(loaded).toBe(true)
})

test("cỡ display dùng font tiêu đề, chữ khác dùng font thân bài, ở cả trang lẫn một khung con", async ({ page }) => {
  await page.goto("/docs")
  await ready(page)
  const seen = await page.evaluate(() => {
    const html = document.documentElement
    const frame = document.body.appendChild(document.createElement("div"))
    // Tiêu đề, chữ thường, cỡ display nhưng ghi rõ font mã, ô nhập cỡ display.
    frame.innerHTML =
      '<p class="text-display-sm">a</p><p class="text-md">b</p><p class="font-mono text-display-sm">c</p><input class="text-display-sm">'
    const look = () =>
      [...frame.children].map((el) => getComputedStyle(el).fontFamily.split(",")[0].replaceAll('"', "")).join(", ")
    const result: Record<string, string> = { "mặc định": look() }
    frame.dataset.font = "fraunces"
    result["khung con, Fraunces"] = look()
    frame.dataset.font = "onest"
    result["khung con, Onest"] = look()
    delete frame.dataset.font
    html.dataset.font = "bricolage-grotesque"
    result["cả trang, Bricolage Grotesque"] = look()
    delete html.dataset.font
    html.style.setProperty("--font-family-body", "Georgia")
    result["dự án chỉ đặt font thân bài"] = look()
    html.style.setProperty("--font-family-display", "Courier")
    result["dự án đặt cả font tiêu đề"] = look()
    html.removeAttribute("style")
    frame.remove()
    return result
  })
  expect(seen).toEqual({
    "mặc định": "Inter, Inter, Geist Mono, Inter",
    "khung con, Fraunces": "Fraunces, Inter, Geist Mono, Fraunces",
    "khung con, Onest": "Onest, Onest, Geist Mono, Onest",
    "cả trang, Bricolage Grotesque": "Bricolage Grotesque, Inter, Geist Mono, Bricolage Grotesque",
    "dự án chỉ đặt font thân bài": "Georgia, Georgia, Geist Mono, Georgia",
    "dự án đặt cả font tiêu đề": "Courier, Georgia, Geist Mono, Courier",
  })
})
